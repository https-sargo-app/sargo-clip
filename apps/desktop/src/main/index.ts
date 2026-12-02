import {
  app,
  BrowserWindow,
  desktopCapturer,
  dialog,
  globalShortcut,
  ipcMain,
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
import { copyFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { IpcChannel, IpcInvokeContract, IpcSendChannel, IpcSendContract } from '../shared/ipc'
import { BUBBLE_PX, needsScreen, type CaptureSource } from '../shared/recorder'
import { recordShortcut } from '../shared/shortcuts'
import type { ApiOperation } from '../shared/api-ops'
import type { ShareQuality, ShareResult } from '../shared/share'
import { buildAppInfo } from './app-info'
import { ChunkWriter } from './chunk-writer'
import { transcode } from './ffmpeg'
import { newId, recordingBaseName } from './files'
import { bubbleBounds, centered, controlsBounds, launcherBounds, SHADOW_PAD } from './layout'
import { Library, LibraryError } from './library'
import { fileResponse, MEDIA_SCHEME } from './media-protocol'
import { makeThumbnail, probeMedia } from './media-tools'
import { getPermissions, openPermissionSettings, requestPermission } from './permissions'
import { RecorderController } from './recorder-controller'
import { toCaptureSources } from './sources'
import { clipboardFileFormat, osClipboardType, ShareService, uniqueTarget } from './share'
import { RecordingsStore, SettingsStore, SetupStore } from './stores'
import { renderLogoBitmap } from './tray-icon'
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
    probe: probeMedia,
    thumbnail: makeThumbnail,
    reveal: (path) => shell.showItemInFolder(path),
    onChange: () => windows.broadcast('library:changed'),
    onErased: (id) => void shares.remove(id),
  })
  const shares = new ShareService(join(userData, 'partage'))
  const settings = new SettingsStore(userData)
  protocol.handle(MEDIA_SCHEME, async (req) => {
    const url = new URL(req.url)
    const path = await library.resolveMedia(url.hostname, url.pathname.slice(1))
    if (!path) return new Response('Introuvable', { status: 404 })
    return fileResponse(path, req.headers.get('range')).catch(
      () => new Response('Introuvable', { status: 404 }),
    )
  })
  // Enregistrements de l'étape 1 repris dans la bibliothèque, puis corbeille vidée (30 jours).
  void recordings
    .list()
    .then((legacy) => library.migrate(legacy))
    .then(() => library.purgeTrash())
    .then(async () => shares.prune(await library.ids()))
    .catch((err: unknown) => console.error(err))
  setInterval(() => void library.purgeTrash().catch(() => undefined), 3_600_000).unref()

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

  function ensureCaptureWindow() {
    windows.create('capture', { width: 320, height: 240, show: false, backgroundThrottling: false })
  }

  const bubbleRect = () => {
    const win = windows.get('bubble')
    return win ? win.getBounds() : null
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
    capture(command) {
      if (command.type === 'prepare') ensureCaptureWindow()
      const win = windows.get('capture')
      if (!win) return
      if (win.webContents.isLoading()) {
        win.webContents.once('did-finish-load', () =>
          windows.send('capture', 'capture:command', command),
        )
      } else windows.send('capture', 'capture:command', command)
    },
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
          {
            captureVisible: true,
          },
        )
        showWhenReady(win, { focus: false })
      },
      resizeBubble(size) {
        const win = windows.get('bubble')
        if (!win) return
        const { x, y, height } = win.getBounds()
        const px = BUBBLE_PX[size]
        const next = bubbleBounds({ x: 0, y: 0, width: 0, height: 0 }, px)
        // Garde le coin inférieur gauche en place (la bulle a pu être déplacée).
        win.setBounds({ x, y: y + height - next.height, width: next.width, height: next.height })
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
      hideRecordingUi: () => windows.close('countdown', 'controls', 'bubble'),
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
  handle('api:call', async (_e, op, args) => {
    const fn = library.operations[op as ApiOperation] as
      ((...a: unknown[]) => Promise<unknown>) | undefined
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
    const [original, optimized, prefs] = await Promise.all([
      shares.prepare(src, 'original'),
      shares.peek(src, 'optimized'),
      settings.get(),
    ])
    return {
      original,
      optimized,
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
      const file = (await shares.peek(src, q)) ?? (await shares.prepare(src, 'original'))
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

  app.on('second-instance', showLauncher)
  app.on('activate', showLauncher)
  app.on('will-quit', () => globalShortcut.unregisterAll())
  // Application de la barre des menus : fermer les fenêtres ne quitte pas.
  app.on('window-all-closed', () => undefined)

  showLauncher()
}
