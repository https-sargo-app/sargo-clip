import {
  app,
  BrowserWindow,
  desktopCapturer,
  dialog,
  globalShortcut,
  ipcMain,
  net,
  clipboard,
  ClipboardItem,
  Menu,
  nativeImage,
  protocol,
  screen,
  session,
  shell,
  ShareMenu,
  Tray,
  type Display,
  type IpcMainEvent,
  type IpcMainInvokeEvent,
} from 'electron'
import { copyFile, mkdir, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type {
  CaptureCommand,
  IpcChannel,
  IpcInvokeContract,
  IpcSendChannel,
  IpcSendContract,
} from '../shared/ipc'
import { BUBBLE_PX, needsScreen, type CaptureSource } from '../shared/recorder'
import { captureShortcut, recordShortcut } from '../shared/shortcuts'
import { captureTitle, cropRect } from '../shared/capture'
import {
  EMPTY_LAYOUT,
  normalizeRect,
  ringFraction,
  type CompositionLayout,
} from '../shared/composition'
import { CaptureStore } from './captures'
import type { ApiOperation } from '../shared/api-ops'
import type { ShareQuality, ShareResult } from '../shared/share'
import { autoUpdater } from 'electron-updater'
import { qualityMaxHeight } from '../shared/settings'
import { buildAppInfo } from './app-info'
import { appOperations } from './app-api'
import { ChunkWriter } from './chunk-writer'
import { transcode } from './ffmpeg'
import { newId, recordingBaseName } from './files'
import {
  bubbleBounds,
  bubbleFace,
  centered,
  controlsBounds,
  launcherBounds,
  SHADOW_PAD,
} from './layout'
import { Library, LibraryError } from './library'
import { fileResponse, MEDIA_SCHEME } from './media-protocol'
import { extractAudio, makeThumbnail, probeAudio, probeMedia, waveform } from './media-tools'
import { mediaOperations, srtFor } from './media-api'
import { MontageService } from './montage'
import { TranscriptionService, type ModelProvider } from './transcription'
import { TranscriptStore } from './transcripts'
import { FakeEngine, WorkerEngine } from './whisper/engine'
import { manifestSize, ModelStore, WHISPER_SMALL } from './whisper/model'
import { planSegments } from '../shared/transcript'
import { getPermissions, openPermissionSettings, requestPermission } from './permissions'
import { RecorderController } from './recorder-controller'
import { toCaptureSources } from './sources'
import {
  brandedTranscoder,
  clipboardFileFormat,
  osClipboardType,
  ShareService,
  uniqueTarget,
} from './share'
import { RecordingsStore, SettingsStore, SetupStore } from './stores'
import { renderLogoBitmap } from './tray-icon'
import { UpdateService } from './updates'
import { showWhenReady, WindowManager } from './windows'

app.setName('Sargo Clip')

// Tests : profil et dossier d'enregistrement isolés.
if (process.env['SARGO_USER_DATA']) app.setPath('userData', process.env['SARGO_USER_DATA'])

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  void app.whenReady().then(main)
}

const LAUNCHER_WIDTH = 360

// Protocole interne de lecture des vidéos locales (avant que l'application soit prête).
protocol.registerSchemesAsPrivileged([
  {
    scheme: MEDIA_SCHEME,
    privileges: { standard: true, secure: true, stream: true, supportFetchAPI: true },
  },
])

function main() {
  const userData = app.getPath('userData')
  const recordingsDir =
    process.env['SARGO_RECORDINGS_DIR'] ?? join(app.getPath('videos'), 'Sargo Clip')
  const windows = new WindowManager(join(__dirname, '../preload/index.cjs'))
  const setupStore = new SetupStore(userData)
  const recordings = new RecordingsStore(userData)
  const shortcut = recordShortcut(process.platform)
  let tray: Tray | null = null

  // ——— Bibliothèque locale (aucun serveur : tout reste sur l'ordinateur) ———
  const library = new Library({
    dataPath: join(userData, 'bibliotheque.json'),
    videosDir: recordingsDir,
    thumbsDir: join(userData, 'miniatures'),
    originalsDir: join(userData, 'originaux'),
    probe: probeMedia,
    thumbnail: makeThumbnail,
    reveal: (path) => shell.showItemInFolder(path),
    onChange: () => windows.broadcast('library:changed'),
    onErased: (id) => {
      void shares.remove(id)
      void transcripts.remove(id)
    },
    onDuplicated: async (from, to) => {
      const info = await library.editInfo(from)
      const doc = await transcripts.get(from)
      await transcripts.copy(
        from,
        to,
        info.edit ? planSegments(info.edit, doc?.tracks ?? {}) : null,
      )
    },
  })
  const transcripts = new TranscriptStore(join(userData, 'transcriptions'))

  // ——— Transcription locale (Whisper, modèle téléchargé une seule fois) ———
  const e2eTranscript = process.env['SARGO_E2E'] ? process.env['SARGO_E2E_TRANSCRIPT'] : undefined
  const modelStore = new ModelStore(join(userData, 'modeles'), (url, init) =>
    net.fetch(url, { ...init, bypassCustomProtocolHandlers: true }),
  )
  const model: ModelProvider = e2eTranscript
    ? fakeModel(process.env['SARGO_E2E_MODEL_READY'] === '1')
    : {
        total: manifestSize(WHISPER_SMALL),
        modelName: WHISPER_SMALL.id,
        isReady: () => modelStore.isReady(),
        download: (onProgress, signal) => modelStore.download(onProgress, signal),
        remove: () => modelStore.remove(),
      }
  const engine = e2eTranscript
    ? new FakeEngine(e2eTranscript)
    : new WorkerEngine(join(__dirname, 'whisper-worker.js'), () => modelStore.dir)
  const transcription = new TranscriptionService({
    model,
    engine,
    transcripts,
    source: async (id) => ({ path: (await library.editInfo(id)).sourcePath }),
    extractAudio,
    setCaptions: (id, has) => library.setCaptions(id, has),
    tmpDir: join(tmpdir(), 'sargo-clip'),
    broadcast: (status) => windows.broadcast('transcription:status', status),
  })
  const montage = new MontageService({
    library,
    transcripts,
    probe: probeAudio,
    onProgress: (id, ratio) => windows.broadcast('montage:progress', id, ratio),
  })
  const mediaOps = mediaOperations({ library, transcripts, transcription, montage, waveform })
  // Mention « Créé par Sargo Digital » incrustée dans les vidéos partagées (scripts/marque.mjs).
  const brandDir = app.isPackaged
    ? join(process.resourcesPath, 'marque')
    : join(app.getAppPath(), 'resources', 'marque')
  const shares = new ShareService(
    join(userData, 'partage'),
    brandedTranscoder({
      watermark: join(brandDir, 'filigrane.png'),
      endCard: join(brandDir, 'carton.png'),
    }),
  )
  const settings = new SettingsStore(userData)
  // ——— Captures d'écran (écran 13) ———
  const captures = new CaptureStore({
    dataPath: join(userData, 'captures.json'),
    imagesDir: process.env['SARGO_CAPTURES_DIR'] ?? join(app.getPath('pictures'), 'Sargo Clip'),
    previewsDir: join(userData, 'captures-apercus'),
    reveal: (path) => shell.showItemInFolder(path),
    trash: (path) => shell.trashItem(path),
    onChange: () => windows.broadcast('library:changed'),
  })
  /** Effet miroir de la bulle, appliqué aussi à la bulle composée dans la vidéo. */
  let mirrorCamera = false
  void settings.get().then((s) => (mirrorCamera = s.mirrorCamera))
  settings.onChange((next) => {
    windows.broadcast('settings:changed', next)
    if (next.mirrorCamera !== mirrorCamera) {
      mirrorCamera = next.mirrorCamera
      sendLayout()
    }
  })

  // ——— Mises à jour (GitHub Releases) : application installée seulement ———
  const updatable =
    app.isPackaged &&
    !process.env['SARGO_E2E'] &&
    (process.platform !== 'linux' || !!process.env['APPIMAGE'])
  const updates = new UpdateService(updatable ? autoUpdater : null, (state) =>
    windows.broadcast('updates:status', state),
  )
  const appOps = appOperations({
    settings,
    library,
    updates,
    version: app.getVersion(),
    platform: process.platform,
    // Licences jointes à l'installateur (electron-builder.yml, extraResources).
    licensesDir: app.isPackaged
      ? join(process.resourcesPath, 'licences')
      : join(app.getAppPath(), '..', '..'),
    openPath: (path) => shell.openPath(path),
    openExternal: (url) => shell.openExternal(url),
  })
  protocol.handle(MEDIA_SCHEME, async (req) => {
    const url = new URL(req.url)
    const rest = url.pathname.slice(1)
    const [id = '', track = ''] = rest.split('/').map(decodeURIComponent)
    const host = url.hostname
    const path =
      host === 'source'
        ? await library.resolveSource(id, track)
        : host === 'capture' || host === 'capture-preview'
          ? await captures.resolve(host, id)
          : host === 'shot'
            ? (pendingShot?.file ?? null)
            : await library.resolveMedia(host, rest)
    if (!path) return new Response('Introuvable', { status: 404 })
    return fileResponse(path, req.headers.get('range')).catch(
      () => new Response('Introuvable', { status: 404 }),
    )
  })
  /** Archives anciennes à la corbeille (Réglages → Données), corbeille vidée après 30 jours. */
  async function housekeeping() {
    const { archiveRetention } = await settings.get()
    if (archiveRetention !== 'never') await library.expireArchives(Number(archiveRetention))
    await library.purgeTrash()
  }
  // Enregistrements de l'étape 1 repris dans la bibliothèque, puis rangement.
  void recordings
    .list()
    .then((legacy) => library.migrate(legacy))
    .then(() => housekeeping())
    .then(async () => shares.prune(await library.ids()))
    .catch((err: unknown) => console.error(err))
  setInterval(() => void housekeeping().catch(() => undefined), 3_600_000).unref()
  // Recherche de mise à jour peu après le démarrage, si l'utilisateur ne l'a pas désactivée.
  setTimeout(() => {
    void settings
      .get()
      .then((s) => (s.checkUpdates ? updates.check() : undefined))
      .catch(() => undefined)
  }, 10_000).unref()

  // ——— Capture d'écran : écran figé, choix de la zone, puis éditeur ———
  let pendingShot: { image: Electron.NativeImage; display: Display; file: string } | null = null
  async function clearPendingShot() {
    const file = pendingShot?.file
    pendingShot = null
    if (file) await rm(file, { force: true })
  }
  async function takeShot() {
    windows.get('launcher')?.hide()
    windows.close('zone')
    await clearPendingShot()
    // Laisse le lanceur disparaître de l'écran avant la prise de vue.
    await new Promise((r) => setTimeout(r, 250))
    const display = screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: {
        width: Math.round(display.bounds.width * display.scaleFactor),
        height: Math.round(display.bounds.height * display.scaleFactor),
      },
    })
    const source = sources.find((src) => src.display_id === String(display.id)) ?? sources[0]
    if (!source || source.thumbnail.isEmpty()) throw new Error('Capture de l’écran impossible.')
    const dir = join(tmpdir(), 'sargo-clip')
    await mkdir(dir, { recursive: true })
    const file = join(dir, `ecran-${newId()}.jpg`)
    await writeFile(file, source.thumbnail.toJPEG(92))
    pendingShot = { image: source.thumbnail, display, file }
    const win = windows.createFloating('zone', display.bounds)
    showWhenReady(win)
  }
  function startShot() {
    void takeShot().catch((err: unknown) => {
      console.error(err)
      windows.close('zone')
    })
  }

  // ——— Autorisations Chromium : caméra, micro et capture réservés à nos fenêtres ———
  const trusted = (contents: Electron.WebContents | null) => !!contents && windows.isOwn(contents)
  session.defaultSession.setPermissionRequestHandler((contents, permission, callback) => {
    callback(trusted(contents) && (permission === 'media' || permission === 'display-capture'))
  })
  session.defaultSession.setPermissionCheckHandler((contents, permission) => {
    return trusted(contents) && permission === 'media'
  })

  // ——— Écrans et sources ———
  const displayById = (id: number | null): Display =>
    screen.getAllDisplays().find((d) => d.id === id) ??
    screen.getDisplayNearestPoint(screen.getCursorScreenPoint())

  async function listSources(): Promise<CaptureSource[]> {
    const raw = await desktopCapturer.getSources({
      types: ['screen', 'window'],
      thumbnailSize: { width: 0, height: 0 },
      fetchWindowIcons: false,
    })
    return toCaptureSources(raw, screen.getAllDisplays(), windows.ownMediaSourceIds())
  }

  // ——— Fenêtres ———
  function showLauncher() {
    const win = windows.create('launcher', {
      width: LAUNCHER_WIDTH + SHADOW_PAD * 2,
      height: 600,
      frame: false,
      transparent: true,
      backgroundColor: '#00000000',
      resizable: false,
      maximizable: false,
      minimizable: false,
      fullscreenable: false,
      skipTaskbar: true,
      alwaysOnTop: true,
      hasShadow: false,
    })
    if (!win.listenerCount('blur')) {
      win.on('blur', () => {
        if (!win.webContents.isDevToolsOpened() && !process.env['SARGO_E2E']) win.hide()
      })
    }
    win.setContentProtection(true)
    positionLauncher(win)
    showWhenReady(win)
  }

  function positionLauncher(win: BrowserWindow, height = win.getBounds().height) {
    const icon = tray?.getBounds() ?? null
    const anchor = icon && icon.width > 0 ? icon : screen.getCursorScreenPoint()
    const display = screen.getDisplayNearestPoint({ x: anchor.x, y: anchor.y })
    win.setBounds(launcherBounds(display.workArea, LAUNCHER_WIDTH + SHADOW_PAD * 2, height, icon))
  }

  function showLibrary(route?: string) {
    const existing = windows.get('main')
    if (existing && route) existing.webContents.send('app:navigate', route)
    const win = windows.create(
      'main',
      {
        width: 1440,
        height: 900,
        minWidth: 960,
        minHeight: 640,
        backgroundColor: '#FFFFFF',
      },
      route,
    )
    showWhenReady(win)
    win.focus()
  }

  /**
   * Ordres en attente tant que la fenêtre de capture n'écoute pas encore (son script peut
   * s'abonner après la fin du chargement de la page).
   */
  let captureQueue: CaptureCommand[] | null = []
  function ensureCaptureWindow() {
    if (windows.get('capture')) return
    captureQueue = []
    const win = windows.create('capture', {
      width: 320,
      height: 240,
      show: false,
      backgroundThrottling: false,
    })
    win.on('closed', () => {
      captureQueue = []
    })
  }

  const bubbleRect = () => {
    const win = windows.get('bubble')
    return win ? win.getBounds() : null
  }

  /** Ordre à la fenêtre de capture (mis en file tant qu'elle n'écoute pas encore). */
  function sendToCapture(command: CaptureCommand) {
    if (command.type === 'prepare') {
      ensureCaptureWindow()
      command = { ...command, layout: compositionLayout() }
    }
    if (!windows.get('capture')) return
    if (captureQueue) captureQueue.push(command)
    else windows.send('capture', 'capture:command', command)
  }

  /**
   * Bulle caméra dans l'image : position du rond de la bulle (fenêtre protégée de la
   * capture), en fractions de l'écran enregistré.
   */
  function compositionLayout(): CompositionLayout {
    const bubble = bubbleRect()
    if (!bubble) return EMPTY_LAYOUT
    const face = bubbleFace(bubble)
    const rect = normalizeRect(face, displayById(controller.targetDisplayId).bounds)
    if (!rect) return EMPTY_LAYOUT
    return {
      bubble: { rect, mirror: mirrorCamera, shape: 'circle', ring: ringFraction(face.width) },
    }
  }

  function sendLayout() {
    if (windows.get('capture')) sendToCapture({ type: 'layout', layout: compositionLayout() })
  }

  /** Déplacement de la bulle : au plus une mise à jour par image (30 i/s). */
  let layoutTimer: ReturnType<typeof setTimeout> | null = null
  function scheduleLayout() {
    if (layoutTimer) return
    layoutTimer = setTimeout(() => {
      layoutTimer = null
      sendLayout()
    }, 33)
  }

  // ——— Enregistrement ———
  const controller: RecorderController = new RecorderController({
    now: () => Date.now(),
    broadcast: (state) => windows.broadcast('recorder:state', state),
    saveSetup: (setup) => setupStore.set(setup),
    async resolveTarget(setup) {
      if (!needsScreen(setup.mode)) {
        return { sourceId: null, displayId: displayById(null).id }
      }
      const sources = await listSources()
      const chosen =
        sources.find((s) => s.id === setup.sourceId) ??
        sources.find((s) => s.kind === 'screen' && s.displayId === screen.getPrimaryDisplay().id) ??
        sources.find((s) => s.kind === 'screen')
      if (!chosen) throw new Error('Aucun écran à enregistrer.')
      return { sourceId: chosen.id, displayId: chosen.displayId ?? displayById(null).id }
    },
    async options() {
      const s = await settings.get()
      return { countdown: s.countdown, maxHeight: qualityMaxHeight(s.quality) }
    },
    capture: sendToCapture,
    ui: {
      showLauncher,
      hideLauncher: () => windows.get('launcher')?.hide(),
      showCountdown(displayId) {
        const display = displayById(displayId)
        showWhenReady(windows.createFloating('countdown', display.bounds))
      },
      hideCountdown: () => windows.close('countdown'),
      showBubble(displayId, size) {
        const display = displayById(displayId)
        const win = windows.createFloating(
          'bubble',
          bubbleBounds(display.workArea, BUBBLE_PX[size]),
        )
        showWhenReady(win, { focus: false })
        sendLayout()
      },
      resizeBubble(size) {
        const win = windows.get('bubble')
        if (!win) return
        const { x, y, height } = win.getBounds()
        const px = BUBBLE_PX[size]
        const next = bubbleBounds({ x: 0, y: 0, width: 0, height: 0 }, px)
        // Garde le coin inférieur gauche en place (la bulle a pu être déplacée).
        win.setBounds({ x, y: y + height - next.height, width: next.width, height: next.height })
        sendLayout()
        const controls = windows.get('controls')
        if (controls) {
          const display = displayById(controller.targetDisplayId)
          controls.setBounds(
            controlsBounds(
              display.workArea,
              controls.getBounds().width - SHADOW_PAD * 2,
              bubbleRect(),
            ),
          )
        }
      },
      showControls() {
        const display = displayById(controller.targetDisplayId)
        const win = windows.createFloating(
          'controls',
          controlsBounds(display.workArea, 232, bubbleRect()),
        )
        showWhenReady(win, { focus: false })
      },
      hideRecordingUi() {
        windows.close('countdown', 'controls', 'bubble')
        sendLayout()
      },
      showReady() {
        const display = displayById(controller.targetDisplayId)
        const win = windows.create('ready', {
          ...centered(display.workArea, 448 + SHADOW_PAD * 2, 480),
          frame: false,
          transparent: true,
          backgroundColor: '#00000000',
          resizable: false,
          maximizable: false,
          fullscreenable: false,
          hasShadow: false,
        })
        win.setContentProtection(true)
        showWhenReady(win)
      },
      hideReady: () => windows.close('ready'),
      setTrayRecording(recording) {
        tray?.setImage(trayImage(recording))
        tray?.setToolTip(recording ? 'Sargo Clip — enregistrement en cours' : 'Sargo Clip')
      },
    },
    newSession(createdAt) {
      const id = newId()
      const base = recordingBaseName(createdAt)
      return {
        id,
        sink: new ChunkWriter(join(recordingsDir, '.en-cours', `${id}.webm`)),
        mp4Path: join(recordingsDir, `${base}.mp4`),
        fileName: `${base}.mp4`,
      }
    },
    transcode: (input, output, durationMs, onProgress) =>
      transcode({ input, output, durationMs, onProgress }),
    removeFile: (path) => rm(path, { force: true }),
    async saveRecording(rec) {
      await library.addRecording(rec)
      // Sous-titres automatiques dès que le modèle est installé (désactivables dans les Réglages).
      const prefs = await settings.get()
      if (prefs.autoTranscribe && (await transcription.modelReady()))
        void transcription
          .start(rec.id, prefs.transcriptionLanguage)
          .catch((err: unknown) => console.error(err))
    },
  })

  // ——— IPC ———
  function handle<C extends IpcChannel>(
    channel: C,
    fn: (
      event: IpcMainInvokeEvent,
      ...args: IpcInvokeContract[C]['args']
    ) => IpcInvokeContract[C]['result'] | Promise<IpcInvokeContract[C]['result']>,
  ) {
    ipcMain.handle(channel, (event, ...args) => {
      if (!windows.isOwn(event.sender)) throw new Error('Expéditeur inconnu.')
      return fn(event, ...(args as IpcInvokeContract[C]['args']))
    })
  }

  function onCapture<C extends IpcSendChannel>(
    channel: C,
    fn: (...args: IpcSendContract[C]) => void,
  ) {
    ipcMain.on(channel, (event: IpcMainEvent, ...args) => {
      // Seule la fenêtre de capture peut fournir des images.
      if (windows.kindOf(event.sender) !== 'capture') return
      fn(...(args as IpcSendContract[C]))
    })
  }

  handle('app:info', () => buildAppInfo(app.getName(), app.getVersion(), process.platform))
  handle('recorder:getState', () => controller.getState())
  handle('recorder:start', async (_e, setup) => {
    try {
      await controller.start(setup)
    } catch (err) {
      controller.onCaptureFailed(err instanceof Error ? err.message : String(err))
    }
  })
  handle('recorder:command', (_e, command) => controller.command(command))
  handle('recorder:setBubbleSize', (_e, size) => controller.setBubbleSize(size))
  handle('sources:list', () => listSources())
  handle('permissions:get', () => getPermissions())
  handle('permissions:request', (_e, kind) => requestPermission(kind))
  handle('permissions:openSettings', (_e, kind) => openPermissionSettings(kind))
  handle('setup:get', () => setupStore.get())
  handle('recordings:list', () => library.recentRecordings(3))
  handle('recordings:open', (_e, id) => {
    windows.get('launcher')?.hide()
    showLibrary(`/video/${id}`)
  })
  handle('recordings:reveal', (_e, id) => library.operations['videos.reveal'](id))
  handle('window:openLibrary', () => {
    windows.get('launcher')?.hide()
    showLibrary('/bibliotheque')
  })
  handle('window:openRoute', (_e, route) => {
    if (!/^\/[\w\-/]*(\?[\w=&-]*)?$/.test(route)) return
    windows.get('launcher')?.hide()
    showLibrary(route)
  })
  handle('window:openLauncher', () => showLauncher())
  handle('window:setFullScreen', (event, on) => {
    if (windows.kindOf(event.sender) !== 'main') return
    windows.get('main')?.setFullScreen(!!on)
  })
  handle('shot:take', () => startShot())
  handle('shot:pending', () => {
    if (!pendingShot) return null
    const { width, height } = pendingShot.image.getSize()
    return { url: `${MEDIA_SCHEME}://shot/${newId()}`, width, height }
  })
  handle('shot:select', async (_e, zone) => {
    const shot = pendingShot
    if (!shot) return
    const size = shot.image.getSize()
    const rect = cropRect(zone, size.width / shot.display.bounds.width, size.width, size.height)
    const image = rect ? shot.image.crop(rect) : shot.image
    const { width, height } = image.getSize()
    windows.close('zone')
    await clearPendingShot()
    const dto = await captures.add(image.toPNG(), width, height, captureTitle(new Date()))
    showLibrary(`/capture/${dto.id}`)
  })
  handle('shot:cancel', async () => {
    windows.close('zone')
    await clearPendingShot()
  })
  handle('shot:copyImage', async (_e, png) => {
    await clipboard.write([
      new ClipboardItem({ 'image/png': new Blob([new Uint8Array(png)], { type: 'image/png' }) }),
    ])
  })
  handle('shot:exportPng', async (event, id, png) => {
    try {
      const { title } = await captures.operations['captures.get'](id)
      const fileName = `${title.replace(/[\\/:*?"<>|]/g, '-').slice(0, 150) || 'Capture'}.png`
      let target: string | undefined
      if (e2eSaveDir) target = await uniqueTarget(e2eSaveDir, fileName)
      else {
        const owner = BrowserWindow.fromWebContents(event.sender)
        const options: Electron.SaveDialogOptions = {
          title: 'Télécharger la capture',
          defaultPath: join(app.getPath('downloads'), fileName),
          filters: [{ name: 'Image PNG', extensions: ['png'] }],
        }
        const res = owner
          ? await dialog.showSaveDialog(owner, options)
          : await dialog.showSaveDialog(options)
        target = res.canceled ? undefined : res.filePath
      }
      if (!target) return { ok: false, reason: 'cancelled' }
      await writeFile(target, Buffer.from(png))
      return { ok: true, path: target }
    } catch (err) {
      return fail(err)
    }
  })
  handle('api:call', async (_e, op, args) => {
    const ops = { ...library.operations, ...mediaOps, ...appOps, ...captures.operations }
    const fn = ops[op as ApiOperation] as ((...a: unknown[]) => Promise<unknown>) | undefined
    if (!fn) {
      return {
        ok: false,
        error: { status: 400, code: 'unknown_op', message: 'Opération inconnue.' },
      }
    }
    try {
      return { ok: true, data: await fn(...args) }
    } catch (err) {
      if (err instanceof LibraryError) {
        return { ok: false, error: { status: err.status, code: err.code, message: err.message } }
      }
      console.error(err)
      return {
        ok: false,
        error: {
          status: 500,
          code: 'internal',
          message: 'Une erreur est survenue. Réessayez dans un instant.',
        },
      }
    }
  })
  /** « Importer une vidéo » : sélecteur de fichiers du système. */
  handle('library:pick', async (event) => {
    const owner = BrowserWindow.fromWebContents(event.sender)
    const options: Electron.OpenDialogOptions = {
      title: 'Importer une vidéo',
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'Vidéos', extensions: ['mp4', 'm4v', 'mov', 'webm'] }],
    }
    const res = owner
      ? await dialog.showOpenDialog(owner, options)
      : await dialog.showOpenDialog(options)
    return res.canceled ? { imported: 0, rejected: [] } : library.importFiles(res.filePaths)
  })
  // ——— Partage local (étape 3) ———
  /** Dialogues natifs remplacés par des chemins fixes pendant les tests de bout en bout. */
  const e2eSaveDir = process.env['SARGO_E2E'] ? process.env['SARGO_E2E_SAVE_DIR'] : undefined
  const e2eShareFolder = process.env['SARGO_E2E']
    ? process.env['SARGO_E2E_SHARE_FOLDER']
    : undefined

  async function shareFile(
    event: IpcMainInvokeEvent | IpcMainEvent,
    id: string,
    quality: ShareQuality,
  ) {
    const src = await library.shareSource(id)
    return shares.prepare(src, quality, (ratio) => {
      if (!event.sender.isDestroyed()) event.sender.send('share:progress', id, quality, ratio)
    })
  }
  const fail = (err: unknown): ShareResult => ({
    ok: false,
    reason: 'failed',
    message: err instanceof Error ? err.message : String(err),
  })

  handle('share:info', async (_e, id) => {
    const src = await library.shareSource(id)
    const [original, optimized, prefs, source] = await Promise.all([
      shares.peek(src, 'original'),
      shares.peek(src, 'optimized'),
      settings.get(),
      stat(src.filePath),
    ])
    return {
      original,
      optimized,
      sourceBytes: source.size,
      shareFolder: prefs.shareFolder,
      systemShare: process.platform === 'darwin',
    }
  })
  handle('share:prepare', (event, id, quality) => shareFile(event, id, quality))
  handle('share:copy', async (event, id, quality) => {
    try {
      const file = await shareFile(event, id, quality)
      const { format, data } = clipboardFileFormat(process.platform, file.filePath)
      // Format natif du système (URL de fichier, liste d'URI…), comme un copier du Finder.
      await clipboard.write([
        new ClipboardItem({ [osClipboardType(format)]: new Blob([new Uint8Array(data)]) }),
      ])
      return { ok: true, path: file.filePath }
    } catch (err) {
      return fail(err)
    }
  })
  handle('share:system', async (event, id, quality) => {
    try {
      const file = await shareFile(event, id, quality)
      const win = BrowserWindow.fromWebContents(event.sender)
      if (process.platform === 'darwin' && win) {
        new ShareMenu({ filePaths: [file.filePath] }).popup({ window: win })
      } else {
        shell.showItemInFolder(file.filePath)
      }
      return { ok: true, path: file.filePath }
    } catch (err) {
      return fail(err)
    }
  })
  handle('share:export', async (event, id, quality) => {
    try {
      const file = await shareFile(event, id, quality)
      let target: string | undefined
      if (e2eSaveDir) target = await uniqueTarget(e2eSaveDir, file.fileName)
      else {
        const owner = BrowserWindow.fromWebContents(event.sender)
        const options: Electron.SaveDialogOptions = {
          title: 'Exporter la vidéo',
          defaultPath: join(app.getPath('downloads'), file.fileName),
          filters: [{ name: 'Vidéo', extensions: [file.fileName.split('.').pop() ?? 'mp4'] }],
        }
        const res = owner
          ? await dialog.showSaveDialog(owner, options)
          : await dialog.showSaveDialog(options)
        target = res.canceled ? undefined : res.filePath
      }
      if (!target) return { ok: false, reason: 'cancelled' }
      await copyFile(file.filePath, target)
      return { ok: true, path: target }
    } catch (err) {
      return fail(err)
    }
  })
  async function chooseShareFolder(event: IpcMainInvokeEvent) {
    let folder: string | null = e2eShareFolder ?? null
    if (!e2eShareFolder) {
      const owner = BrowserWindow.fromWebContents(event.sender)
      const options: Electron.OpenDialogOptions = {
        title: 'Choisir un dossier de partage',
        message: 'Choisissez un dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud…).',
        properties: ['openDirectory', 'createDirectory'],
      }
      const res = owner
        ? await dialog.showOpenDialog(owner, options)
        : await dialog.showOpenDialog(options)
      folder = res.canceled ? null : (res.filePaths[0] ?? null)
    }
    if (folder) await settings.update({ shareFolder: folder })
    return folder
  }
  handle('share:chooseFolder', (event) => chooseShareFolder(event))
  handle('captions:exportSrt', async (event, id) => {
    try {
      const { title, srt } = await srtFor(library, transcripts, id)
      const fileName = `${title.replace(/[\\/:*?"<>|]/g, '-').slice(0, 150) || 'Sous-titres'}.srt`
      let target: string | undefined
      if (e2eSaveDir) target = await uniqueTarget(e2eSaveDir, fileName)
      else {
        const owner = BrowserWindow.fromWebContents(event.sender)
        const options: Electron.SaveDialogOptions = {
          title: 'Exporter les sous-titres',
          defaultPath: join(app.getPath('downloads'), fileName),
          filters: [{ name: 'Sous-titres SubRip', extensions: ['srt'] }],
        }
        const res = owner
          ? await dialog.showSaveDialog(owner, options)
          : await dialog.showSaveDialog(options)
        target = res.canceled ? undefined : res.filePath
      }
      if (!target) return { ok: false, reason: 'cancelled' }
      // BOM UTF-8 : accents corrects dans les lecteurs et logiciels de montage sous Windows.
      await writeFile(target, '\uFEFF' + srt.replace(/\n/g, '\r\n'), 'utf8')
      return { ok: true, path: target }
    } catch (err) {
      return fail(err)
    }
  })
  handle('share:toFolder', async (event, id, quality) => {
    try {
      const { shareFolder } = await settings.get()
      if (!shareFolder) return { ok: false, reason: 'no-folder' }
      const file = await shareFile(event, id, quality)
      const target = await uniqueTarget(shareFolder, file.fileName)
      await copyFile(file.filePath, target)
      return { ok: true, path: target }
    } catch (err) {
      return fail(err)
    }
  })
  ipcMain.on('share:drag', (event: IpcMainEvent, id: unknown, quality: unknown) => {
    if (!windows.isOwn(event.sender) || typeof id !== 'string') return
    const q: ShareQuality = quality === 'optimized' ? 'optimized' : 'original'
    void (async () => {
      const src = await library.shareSource(id)
      // Le glisser-déposer doit démarrer tout de suite : uniquement un fichier déjà prêt.
      const file = await shares.peek(src, q)
      if (!file) return
      const thumb = src.thumbPath ? nativeImage.createFromPath(src.thumbPath) : null
      const icon =
        thumb && !thumb.isEmpty()
          ? thumb.resize({ width: 128 })
          : nativeImage.createFromBitmap(renderLogoBitmap({ size: 64, template: false }), {
              width: 64,
              height: 64,
            })
      event.sender.startDrag({ file: file.filePath, icon })
    })().catch((err: unknown) => console.error(err))
  })

  handle('window:fit', (event, size) => {
    const kind = windows.kindOf(event.sender)
    const win = kind && windows.get(kind)
    if (!win) return
    // La taille mesurée inclut déjà la marge transparente des ombres (SHADOW_PAD).
    const height = Math.ceil(size.height)
    if (kind === 'launcher') positionLauncher(win, height)
    else if (kind === 'controls' && size.width) {
      const display = displayById(controller.targetDisplayId)
      const content = Math.ceil(size.width) - SHADOW_PAD * 2
      win.setBounds(controlsBounds(display.workArea, content, bubbleRect()))
    } else if (kind === 'ready') {
      const display = displayById(controller.targetDisplayId)
      win.setBounds(centered(display.workArea, win.getBounds().width, height))
    }
  })

  handle('window:moveBy', (event, dx, dy) => {
    if (windows.kindOf(event.sender) !== 'bubble') return
    const win = windows.get('bubble')
    if (!win || !Number.isFinite(dx) || !Number.isFinite(dy)) return
    const [x, y] = win.getPosition()
    win.setPosition(Math.round(x! + dx), Math.round(y! + dy))
    scheduleLayout()
  })

  onCapture('capture:listening', () => {
    const pending = captureQueue ?? []
    captureQueue = null
    for (const command of pending) windows.send('capture', 'capture:command', command)
  })
  onCapture('capture:ready', () => controller.onCaptureReady())
  onCapture('capture:chunk', (data) => controller.onChunk(data))
  onCapture('capture:stopped', () => void controller.onCaptureStopped())
  onCapture('capture:failed', (message) => controller.onCaptureFailed(message))

  // ——— Barre des menus / zone de notification ———
  function trayImage(recording: boolean) {
    const template = process.platform === 'darwin' && !recording
    const bitmap = renderLogoBitmap({
      size: 32,
      template,
      dot: recording ? [220, 38, 38] : [255, 255, 255],
    })
    const image = nativeImage.createFromBitmap(bitmap, { width: 32, height: 32, scaleFactor: 2 })
    image.setTemplateImage(template)
    return image
  }

  tray = new Tray(trayImage(false))
  tray.setToolTip('Sargo Clip')
  const trayMenu = Menu.buildFromTemplate([
    { label: 'Nouvel enregistrement', click: showLauncher },
    { label: 'Capture d’écran', click: startShot },
    { label: 'Bibliothèque', click: () => showLibrary('/bibliotheque') },
    { type: 'separator' },
    { label: 'Quitter Sargo Clip', role: 'quit' },
  ])
  tray.on('click', () => {
    const launcher = windows.get('launcher')
    if (launcher?.isVisible()) launcher.hide()
    else showLauncher()
  })
  tray.on('right-click', () => tray?.popUpContextMenu(trayMenu))

  // ——— Raccourci global ———
  const registered = globalShortcut.register(shortcut.accelerator, () => {
    void controller
      .toggle(() => setupStore.get())
      .catch((err: unknown) => {
        controller.onCaptureFailed(err instanceof Error ? err.message : String(err))
      })
  })
  if (!registered) console.warn(`Raccourci ${shortcut.accelerator} indisponible.`)
  const shotKey = captureShortcut(process.platform).accelerator
  if (!globalShortcut.register(shotKey, startShot))
    console.warn(`Raccourci ${shotKey} indisponible.`)

  app.on('second-instance', showLauncher)
  app.on('activate', showLauncher)
  app.on('will-quit', () => globalShortcut.unregisterAll())
  // Application de la barre des menus : fermer les fenêtres ne quitte pas.
  app.on('window-all-closed', () => undefined)

  showLauncher()
}

/** Modèle factice des tests de bout en bout : « téléchargement » d'une seconde. */
function fakeModel(ready: boolean): ModelProvider {
  let ok = ready
  return {
    total: manifestSize(WHISPER_SMALL),
    modelName: 'test',
    isReady: async () => ok,
    async download(onProgress, signal) {
      const total = manifestSize(WHISPER_SMALL)
      for (let i = 1; i <= 4; i++) {
        await new Promise((r) => setTimeout(r, 250))
        if (signal.aborted) throw new Error('annulé')
        onProgress((total * i) / 4, total)
      }
      ok = true
    },
    async remove() {
      ok = false
    },
  }
}
