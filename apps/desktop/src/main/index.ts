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
  webContents,
  shell,
  ShareMenu,
  Tray,
  type Display,
  type IpcMainEvent,
  type IpcMainInvokeEvent,
} from 'electron'
import { copyFile, mkdir, rm, stat, writeFile } from 'node:fs/promises'
import { release, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import type {
  CaptureCommand,
  TrimPreview,
  IpcChannel,
  IpcInvokeContract,
  IpcSendChannel,
  IpcSendContract,
} from '../shared/ipc'
import {
  isBusyPhase,
  isRecordingPhase,
  MIN_ZONE_PX,
  needsScreen,
  type CaptureSource,
  type RecordingMode,
  type RecordingSetup,
  type RecorderState,
  type RecordingZone,
  elapsedMs,
} from '../shared/recorder'
import { recordedToFinal } from '../shared/trim'
import { toVideoPoint, type Click } from '../shared/zoom'
import { ClickStore } from './clicks'
import { captureShortcut, markerShortcut, modeShortcuts, recordShortcut } from '../shared/shortcuts'
import { CHAPTER_MIN_GAP_MS, CHAPTERS_MAX, markerTitle } from '../shared/chapters'
import { captureTitle, cropRect, isZoneRect } from '../shared/capture'
import {
  clampNorm,
  EMPTY_LAYOUT,
  normalizeRect,
  ringFraction,
  type CompositionLayout,
  type Rect,
} from '../shared/composition'
import { CaptureStore } from './captures'
import { DEFAULT_BUBBLE, faceSize, type BubbleSettings } from '../shared/bubble'
import { BubbleImages, IMAGE_EXTENSIONS } from './bubble-images'
import type { ApiOperation } from '../shared/api-ops'
import { parseFormat, type ShareFormat, type ShareResult } from '../shared/share'
import { autoUpdater } from 'electron-updater'
import {
  DEFAULT_BACKDROP,
  DEFAULT_STUDIO_FILL,
  BACKDROP_RATIO,
  fitContent,
  gradientOf,
  imageOf,
  type BackdropFill,
  type BackdropSettings,
} from '../shared/backdrop'
import type { PickableWindow } from '../shared/ipc'
import { DEFAULT_SETTINGS, qualityMaxHeight, type VideoQuality } from '../shared/settings'
import { buildAppInfo } from './app-info'
import { appOperations } from './app-api'
import { ChunkWriter } from './chunk-writer'
import { transcode } from './ffmpeg'
import { newId, recordingBaseName } from './files'
import {
  barBounds,
  bubbleBounds,
  cameraStageBounds,
  sameRect,
  windowMarkBounds,
  bubbleFace,
  bubbleFitBounds,
  centered,
  controlsBounds,
  defaultBarAnchor,
  drawToolsBounds,
  notesBounds,
  SHADOW_PAD,
  type BarAnchor,
} from './layout'
import { Library, LibraryError } from './library'
import { compteOperations, CompteService, lireConfig } from './compte'
import { fileResponse, MEDIA_SCHEME } from './media-protocol'
import {
  extractAudio,
  makeThumbnail,
  probeAudio,
  probeMedia,
  probeShareInput,
  waveform,
} from './media-tools'
import { mediaOperations, srtFor } from './media-api'
import { MontageService } from './montage'
import { TranscriptionService, type ModelProvider } from './transcription'
import { TranscriptStore } from './transcripts'
import { FakeEngine, WorkerEngine } from './whisper/engine'
import { manifestSize, ModelStore, WHISPER_SMALL } from './whisper/model'
import { identitySegments, outputLines, planSegments } from '../shared/transcript'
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
import { isRecordingSetup, NotesStore, RecordingsStore, SettingsStore, SetupStore } from './stores'
import { ClickTracker, type HookLike } from './click-tracker'
import { DesktopIcons, runCommand } from './desktop-icons'
import { normalizePoint } from '../shared/composition'
import { systemCapabilities } from '../shared/system'
import { blurRects, zonesFromWindow, type BlurZone } from '../shared/blur'
import {
  DEFAULT_DRAW,
  parseDrawPatch,
  type DrawState,
  normalizeStrokes,
  parseStrokes,
  type DrawingLayout,
} from '../shared/drawing'
import { renderLogoBitmap } from './tray-icon'
import { UpdateService } from './updates'
import { locale, matchLocale, setLocale, t } from '../shared/i18n'
import { showWhenReady, WindowManager } from './windows'
import {
  capturableWindows,
  listNativeWindows,
  sendToBack,
  type NativeWindow,
} from './native-windows'

app.setName('Sargo Clip')

// Tests : profil et dossier d'enregistrement isolés.
if (process.env['SARGO_USER_DATA']) app.setPath('userData', process.env['SARGO_USER_DATA'])
// Tests sous Xvfb : WebGL logiciel, requis par le détourage de la bulle (fonds).
if (process.env['SARGO_E2E']) app.commandLine.appendSwitch('ignore-gpu-blocklist')
// Son de l'ordinateur sous macOS (13 et plus) : bouclage audio de ScreenCaptureKit.
if (process.platform === 'darwin') {
  app.commandLine.appendSwitch(
    'enable-features',
    'MacLoopbackAudioForScreenShare,MacSckSystemAudioLoopbackOverride',
  )
}

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  void app.whenReady().then(startLocale).then(main)
}

/**
 * Langue de l'interface, avant toute fenêtre : réglage, sinon langue de l'ordinateur.
 * Tests : français (textes attendus par les tests), sauf SARGO_LOCALE.
 */
async function startLocale() {
  const { language } = await new SettingsStore(app.getPath('userData')).get()
  const forced = process.env['SARGO_LOCALE'] ?? (process.env['SARGO_E2E'] ? 'fr' : null)
  const code =
    forced ?? (language !== 'system' ? language : matchLocale(app.getPreferredSystemLanguages()))
  await setLocale(code)
  // Les fenêtres lisent la langue au chargement (preload).
  ipcMain.on('i18n:locale', (event) => {
    event.returnValue = locale()
  })
}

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
  const notesStore = new NotesStore(userData)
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
      void clickStore.remove(id)
    },
    editSegments: async (id, plan) => planSegments(plan, (await transcripts.get(id))?.tracks ?? {}),
    onDuplicated: async (from, to) => {
      await clickStore.copy(from, to)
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
  const clickStore = new ClickStore(join(userData, 'clics'))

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
  const mediaOps = mediaOperations({
    library,
    transcripts,
    transcription,
    montage,
    clicks: clickStore,
    waveform,
  })
  // Mention « Créé par Sargo Digital » incrustée dans les vidéos partagées (scripts/marque.mjs).
  const brandDir = app.isPackaged
    ? join(process.resourcesPath, 'marque')
    : join(app.getAppPath(), 'resources', 'marque')
  const shares = new ShareService(
    join(userData, 'partage'),
    brandedTranscoder({
      watermark: join(brandDir, 'filigrane.png'),
      endCard: join(brandDir, 'carton.png'),
      fontsDir: join(dirname(brandDir), 'polices'),
    }),
  )
  const settings = new SettingsStore(userData)
  // ——— Compte demandé après les deux premières vidéos (décision du 7 déc. 2026) ———
  // Adresse du service et clé publique : fournies à la construction ; en test, par l'environnement.
  const compte = new CompteService({
    path: join(userData, 'compte.json'),
    config: process.env['SARGO_E2E']
      ? lireConfig(process.env['SARGO_E2E_COMPTES_URL'], process.env['SARGO_E2E_COMPTES_CLE'])
      : lireConfig(import.meta.env.MAIN_VITE_COMPTES_URL, import.meta.env.MAIN_VITE_COMPTES_CLE),
    fetch: (url, init) => net.fetch(url, init),
    version: app.getVersion(),
    platform: process.platform,
    langue: () => locale(),
    // Toutes les vidéos comptent, archivées et à la corbeille comprises.
    compterVideos: async () => {
      const lists = await Promise.all(
        (['active', 'archived', 'trashed'] as const).map((state) =>
          library.operations['videos.list']({ state }),
        ),
      )
      return lists.reduce((n, l) => n + l.length, 0)
    },
  })
  const compteOps = compteOperations(compte)
  const comptePret = compte.load().catch((err: unknown) => console.error(err))
  // ——— Captures d'écran (écran 13) ———
  const captures = new CaptureStore({
    dataPath: join(userData, 'captures.json'),
    imagesDir: process.env['SARGO_CAPTURES_DIR'] ?? join(app.getPath('pictures'), 'Sargo Clip'),
    previewsDir: join(userData, 'captures-apercus'),
    reveal: (path) => shell.showItemInFolder(path),
    trash: (path) => shell.trashItem(path),
    onChange: () => windows.broadcast('library:changed'),
  })
  /** Miroir et réglages de la bulle, appliqués aussi à la bulle composée dans la vidéo. */
  let mirrorCamera = false
  let bubbleLook: BubbleSettings = DEFAULT_BUBBLE
  /** Fond derrière la fenêtre ou la zone, et qualité (hauteur maximale de l'image). */
  let backdrop: BackdropSettings = DEFAULT_BACKDROP
  /** Fond de bureau du studio. */
  let studioFill: BackdropFill = DEFAULT_STUDIO_FILL
  let quality: VideoQuality = DEFAULT_SETTINGS.quality
  void settings.get().then((s) => {
    mirrorCamera = s.mirrorCamera
    bubbleLook = s.bubble
    backdrop = s.backdrop
    quality = s.quality
    studioFill = s.studio
    scheduleStudio()
  })
  settings.onChange((next) => {
    windows.broadcast('settings:changed', next)
    const changed =
      next.mirrorCamera !== mirrorCamera ||
      JSON.stringify(next.bubble) !== JSON.stringify(bubbleLook) ||
      JSON.stringify(next.backdrop) !== JSON.stringify(backdrop) ||
      next.quality !== quality
    mirrorCamera = next.mirrorCamera
    bubbleLook = next.bubble
    backdrop = next.backdrop
    quality = next.quality
    if (JSON.stringify(next.studio) !== JSON.stringify(studioFill)) {
      studioFill = next.studio
      scheduleStudio()
    }
    if (changed) sendLayout()
  })
  const bubbleImages = new BubbleImages(join(userData, 'fonds'))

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
    copyText: (text) => clipboard.writeText(text),
    relaunch: () => {
      app.relaunch()
      app.quit()
    },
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
    if (!source || source.thumbnail.isEmpty())
      throw new Error(t('principal.captureEcranImpossible'))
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

  async function listSources(thumbnails = false): Promise<CaptureSource[]> {
    const raw = await desktopCapturer.getSources({
      types: ['screen', 'window'],
      thumbnailSize: thumbnails ? { width: 320, height: 180 } : { width: 0, height: 0 },
      fetchWindowIcons: false,
    })
    const list = toCaptureSources(raw, screen.getAllDisplays(), windows.ownMediaSourceIds())
    if (!thumbnails) return list
    const images = new Map(raw.map((r) => [r.id, r.thumbnail]))
    return list.map((src) => {
      const image = images.get(src.id)
      return image && !image.isEmpty() ? { ...src, thumbnail: image.toDataURL() } : src
    })
  }

  // ——— Fenêtres ———
  /** Position de la barre de lancement (gardée quand on la déplace). */
  let barAnchor: { displayId: number; anchor: BarAnchor } | null = null

  /** Barre de lancement flottante ; `mode` : ouverte par un raccourci de mode. */
  function showLauncher(mode?: RecordingMode) {
    // Après deux vidéos sans compte : l'écran du compte remplace la barre de lancement.
    if (compte.bloque) return showActivation()
    const existing = windows.get('launcher')
    const win =
      existing ??
      windows.create('launcher', {
        width: 760,
        height: 120,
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
    if (!existing) {
      // Le studio (fond de bureau, bulle en direct) accompagne la barre.
      win.on('show', scheduleStudio)
      win.on('hide', scheduleStudio)
      win.setAlwaysOnTop(true, 'screen-saver')
      if (process.platform !== 'win32') {
        win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
      }
    }
    // La barre n'apparaît jamais dans la vidéo.
    win.setContentProtection(true)
    if (!win.isVisible()) {
      const display = screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
      if (barAnchor?.displayId !== display.id) {
        barAnchor = { displayId: display.id, anchor: defaultBarAnchor(display.workArea) }
      }
      positionLauncher(win)
    }
    if (mode) {
      void setupStore.get().then(async (saved) => {
        const next = { ...saved, mode }
        await setupStore.set(next)
        windows.send('launcher', 'setup:changed', next)
      })
    }
    showWhenReady(win)
  }

  function positionLauncher(win: BrowserWindow, size?: { width: number; height: number }) {
    const { width, height } = size ?? win.getBounds()
    const display =
      screen.getAllDisplays().find((d) => d.id === barAnchor?.displayId) ??
      screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
    const anchor = barAnchor?.anchor ?? defaultBarAnchor(display.workArea)
    win.setBounds(barBounds(anchor, width, height, display.workArea))
  }

  // ——— Studio : fond de bureau et bulle en direct dès l'ouverture de la barre ———
  let studioTimer: ReturnType<typeof setTimeout> | null = null
  function scheduleStudio() {
    if (studioTimer) return
    studioTimer = setTimeout(() => {
      studioTimer = null
      void syncStudio().catch((err: unknown) => console.error(err))
    }, 30)
  }

  /** Écran du studio : celui de l'enregistrement, sinon celui de la barre. */
  function studioDisplay(): Display {
    if (isBusyPhase(controller.getState().phase)) return displayById(controller.targetDisplayId)
    const launcher = windows.get('launcher')
    return launcher
      ? screen.getDisplayMatching(launcher.getBounds())
      : screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
  }

  /**
   * Fond affiché tant que la barre est ouverte et pendant le compte à rebours et
   * l'enregistrement ; bulle en direct avant l'enregistrement (pendant, elle est gérée par
   * l'enregistreur : `showBubble`, `hideRecordingUi`).
   */
  async function syncStudio() {
    const phase = controller.getState().phase
    const launcherOpen = windows.get('launcher')?.isVisible() ?? false
    const filming = phase === 'countdown' || isRecordingPhase(phase)
    const display = studioDisplay()
    if (studioFill.kind !== 'none' && (launcherOpen || filming)) showStudioBackdrop(display)
    else windows.close('studio')
    if (isBusyPhase(phase)) return closeWindowMark()
    const setup = await setupStore.get()
    const camera = (setup.camera || setup.mode === 'cam') && getPermissions().camera === 'granted'
    if (isBusyPhase(controller.getState().phase)) return closeWindowMark()
    // Mode Fenêtre : la fenêtre choisie reste repérée tant que la barre est ouverte.
    if (launcherOpen && setup.mode === 'window' && marked && marked.id === setup.sourceId)
      showWindowMark(marked)
    else closeWindowMark()
    // Caméra seule : grand aperçu au centre ; sinon la bulle, à gauche.
    const stage = launcherOpen && camera && setup.mode === 'cam'
    if (!stage) closeCameraStage()
    if (launcherOpen && camera && !stage) {
      if (windows.get('bubble')) return
      const face = faceSize(bubbleLook.shape, bubbleLook.size)
      const win = windows.createFloating('bubble', bubbleBounds(display.workArea, face))
      showWhenReady(win, { focus: false })
    } else windows.close('bubble')
    if (stage && !windows.get('cameraStage')) {
      cameraStageFull = false
      const win = windows.createFloating('cameraStage', cameraStageBounds(display.workArea))
      showWhenReady(win, { focus: false })
      // La barre reste devant l'aperçu, même en plein écran.
      win.once('show', () => windows.get('launcher')?.moveTop())
    }
  }

  // ——— Mode Caméra seule : grand aperçu, plein écran au choix ———
  let cameraStageFull = false
  function closeCameraStage() {
    cameraStageFull = false
    windows.close('cameraStage')
  }
  function setCameraStageFullscreen(full: boolean): boolean {
    const win = windows.get('cameraStage')
    if (!win) return false
    const display = screen.getDisplayMatching(win.getBounds())
    cameraStageFull = full
    win.setBounds(full ? display.bounds : cameraStageBounds(display.workArea))
    windows.get('launcher')?.moveTop()
    return cameraStageFull
  }

  function showStudioBackdrop(display: Display) {
    const existing = windows.get('studio')
    if (existing) {
      const b = existing.getBounds()
      const d = display.bounds
      if (b.x !== d.x || b.y !== d.y || b.width !== d.width || b.height !== d.height)
        existing.setBounds(d)
      return
    }
    const win = windows.create('studio', {
      ...display.bounds,
      frame: false,
      transparent: false,
      // Couleur du fond dès la création : pas d'éclair blanc.
      backgroundColor:
        studioFill.kind === 'gradient'
          ? gradientOf(studioFill.id).from
          : studioFill.kind === 'preset'
            ? imageOf(studioFill.id).tint
            : studioFill.kind === 'color'
              ? studioFill.color
              : '#E7E7E7',
      resizable: false,
      movable: false,
      minimizable: false,
      maximizable: false,
      fullscreenable: false,
      // Linux : une fenêtre non focalisable échappe au gestionnaire de fenêtres et reste au
      // premier plan ; le type « desktop » suffit à la garder dessous.
      focusable: process.platform === 'linux',
      skipTaskbar: true,
      hasShadow: false,
      enableLargerThanScreen: true,
      // Linux : fenêtre de bureau, sous toutes les autres. macOS et Windows : voir plus bas.
      ...(process.platform === 'linux' ? { type: 'desktop' } : {}),
    })
    win.setBounds(display.bounds)
    win.setIgnoreMouseEvents(true)
    if (process.platform === 'darwin') {
      // Juste sous les fenêtres des applications (niveau normal − 1), donc au-dessus des
      // icônes et widgets du bureau, qu'il cache : le type « desktop » les laissait devant.
      win.setAlwaysOnTop(true, 'normal', -1)
      win.setVisibleOnAllWorkspaces(true)
      win.setHiddenInMissionControl(true)
    }
    win.once('ready-to-show', () => {
      if (win.isDestroyed()) return
      if (process.platform !== 'win32') return win.showInactive()
      // Windows : invisible le temps d'être placée sous toutes les fenêtres.
      win.setOpacity(0)
      win.showInactive()
      void sendToBack(win.getNativeWindowHandle()).finally(() => {
        if (!win.isDestroyed()) win.setOpacity(1)
      })
    })
  }

  // ——— Choix de la fenêtre au survol ———
  let pickable: PickableWindow[] = []

  /** Rectangle du système → DIP d'Electron (Windows : pixels réels). */
  const toDipRect = (r: Electron.Rectangle) =>
    process.platform === 'win32' ? screen.screenToDipRect(null, r) : r

  /**
   * Fenêtres du système. Tests de bout en bout sous Linux (aucune liste du système) : sur
   * demande du test, les fenêtres ouvertes par le test, avec leur cadre.
   */
  async function nativeWindows(): Promise<NativeWindow[] | null> {
    const fake =
      process.env['SARGO_E2E'] && (globalThis as { sargoE2eWindows?: boolean }).sargoE2eWindows
    if (!fake) return listNativeWindows()
    const own = windows.ownMediaSourceIds()
    return BrowserWindow.getAllWindows()
      .filter((w) => w.isVisible() && !own.has(w.getMediaSourceId()))
      .map((w) => ({ id: w.getMediaSourceId(), bounds: w.getBounds() }))
  }

  async function startWindowPick(): Promise<boolean> {
    closeWindowMark()
    const native = await nativeWindows()
    if (!native) return false
    if (native.length === 0)
      console.warn('Choix de la fenêtre : aucune fenêtre listée par le système')
    const sources = (await listSources()).filter((src) => src.kind === 'window')
    const labels = new Map(sources.map((src) => [src.id, src.name]))
    pickable = capturableWindows(native, new Set(labels.keys())).map((w) => ({
      id: w.id,
      label: labels.get(w.id) ?? t('principal.fenetreSansNom'),
      bounds: toDipRect(w.bounds),
    }))
    if (pickable.length === 0) return false
    const win = windows.createFloating('windowPick', studioDisplay().bounds)
    showWhenReady(win)
    return true
  }

  async function endWindowPick(id: string | null) {
    windows.close('windowPick')
    const chosen = pickable.find((w) => w.id === id)
    pickable = []
    if (chosen) {
      marked = chosen
      const saved = await setupStore.get()
      const next = { ...saved, mode: 'window' as const, sourceId: chosen.id }
      await setupStore.set(next)
      windows.broadcast('setup:changed', next)
    }
    scheduleStudio()
  }

  // ——— Fenêtre choisie : contour et nom jusqu'à l'enregistrement (non filmés) ———
  let marked: PickableWindow | null = null
  let markTimer: ReturnType<typeof setInterval> | null = null

  function showWindowMark(target: PickableWindow) {
    const existing = windows.get('windowMark')
    if (existing) return existing.setBounds(windowMarkBounds(target.bounds))
    const win = windows.createFloating('windowMark', windowMarkBounds(target.bounds))
    win.setIgnoreMouseEvents(true)
    win.setFocusable(false)
    showWhenReady(win, { focus: false })
    // La fenêtre peut être déplacée ou redimensionnée : le contour la suit.
    markTimer = setInterval(() => void followWindowMark(), 1000)
  }

  async function followWindowMark() {
    const target = marked
    if (!target || !windows.get('windowMark')) return
    const native = await nativeWindows()
    if (!native || marked !== target) return
    const now = native.find((w) => w.id === target.id)
    // Fenêtre fermée ou réduite : plus rien à repérer.
    if (!now) return closeWindowMark()
    const bounds = toDipRect(now.bounds)
    if (sameRect(bounds, target.bounds)) return
    target.bounds = bounds
    windows.get('windowMark')?.setBounds(windowMarkBounds(bounds))
  }

  function closeWindowMark() {
    if (markTimer) clearInterval(markTimer)
    markTimer = null
    windows.close('windowMark')
  }

  // ——— Notes de l'orateur ———
  function showNotes() {
    const existing = windows.get('notes')
    if (existing) {
      existing.show()
      existing.focus()
      return
    }
    const busy = isBusyPhase(controller.getState().phase)
    const launcher = windows.get('launcher')
    const display = busy
      ? displayById(controller.targetDisplayId)
      : launcher
        ? screen.getDisplayMatching(launcher.getBounds())
        : screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
    const win = windows.createFloating('notes', notesBounds(display.workArea), {
      // Fenêtre opaque et redimensionnable (une fenêtre transparente ne l'est pas partout).
      transparent: false,
      backgroundColor: '#FFFFFF',
      hasShadow: true,
      resizable: true,
      minWidth: 280,
      minHeight: 240,
    })
    win.on('closed', () => windows.broadcast('notes:visible', false))
    showWhenReady(win)
    windows.broadcast('notes:visible', true)
  }

  function toggleNotes(open?: boolean): boolean {
    const isOpen = !!windows.get('notes')
    const next = open ?? !isOpen
    if (next) showNotes()
    else if (isOpen) windows.close('notes')
    return next
  }

  /** Écran du compte, dans la fenêtre principale. */
  function showActivation() {
    windows.get('launcher')?.hide()
    showLibrary('/activation')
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
  /** Visage visible de la bulle, en DIP (null : pas de bulle). */
  const bubbleFaceRect = () => {
    const bounds = bubbleRect()
    return bounds ? bubbleFace(bounds, faceSize(bubbleLook.shape, bubbleLook.size)) : null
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
    const setup = controller.getState().setup
    const display = displayById(controller.targetDisplayId)
    // Mode zone : seule la zone est gardée, et la bulle est placée par rapport à elle.
    const zone = setup?.mode === 'zone' ? setup.zone : null
    const crop = zone ? clampNorm(normalizeRect(zone.rect, display.bounds) ?? zone.rect) : null
    const area = zone ? zone.rect : display.bounds
    // Fond 16:9 derrière une fenêtre ou une zone.
    const frame =
      (setup?.mode === 'window' || setup?.mode === 'zone') && backdrop.fill.kind !== 'none'
        ? { ...backdrop, maxHeight: qualityMaxHeight(quality) }
        : null
    // Zones floutées : écran entier ou zone (une fenêtre bouge, ses pixels aussi).
    const blurList =
      setup?.mode === 'screen' || setup?.mode === 'zone'
        ? blurRects(blurZones, display.id, display.bounds)
        : []
    const blurs = {
      ...(blurList.length ? { blurs: blurList } : {}),
      // Dessin à l'écran : ajouté par le compositeur (le calque, lui, n'est pas filmé).
      ...(drawing && (setup?.mode === 'screen' || setup?.mode === 'zone') ? { drawing } : {}),
    }
    const bubble = bubbleRect()
    const { bubbleHidden } = controller.getState()
    if (!bubble || !setup?.camera || bubbleHidden) return { ...EMPTY_LAYOUT, crop, frame, ...blurs }
    const face = bubbleFaceRect() ?? bubbleFace(bubble, faceSize(bubbleLook.shape, bubbleLook.size))
    const rect = normalizeRect(face, area)
    if (!rect) return { ...EMPTY_LAYOUT, crop, frame, ...blurs }
    return {
      crop,
      frame,
      ...blurs,
      bubble: {
        rect,
        mirror: mirrorCamera,
        shape: bubbleLook.shape,
        ring: ringFraction(face.width),
        filter: bubbleLook.filter,
        background: bubbleLook.background,
      },
    }
  }

  // ——— Zone à enregistrer ———
  /** Choix de zone en cours : la barre attend la réponse de la fenêtre de sélection. */
  let zonePick: { display: Display; resolve: (zone: RecordingZone | null) => void } | null = null

  function pickZone(): Promise<RecordingZone | null> {
    zonePick?.resolve(null)
    const launcher = windows.get('launcher')
    const display = launcher
      ? screen.getDisplayMatching(launcher.getBounds())
      : screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
    launcher?.hide()
    windows.close('recordZone')
    const win = windows.createFloating('recordZone', display.bounds)
    showWhenReady(win)
    return new Promise((resolve) => {
      zonePick = { display, resolve }
    })
  }

  function endZonePick(rect: { x: number; y: number; width: number; height: number } | null) {
    const pick = zonePick
    zonePick = null
    windows.close('recordZone')
    if (!pick) return
    const { bounds } = pick.display
    const zone =
      rect && rect.width >= MIN_ZONE_PX && rect.height >= MIN_ZONE_PX
        ? {
            displayId: pick.display.id,
            rect: {
              x: Math.round(bounds.x + rect.x),
              y: Math.round(bounds.y + rect.y),
              width: Math.round(Math.min(rect.width, bounds.width - rect.x)),
              height: Math.round(Math.min(rect.height, bounds.height - rect.y)),
            },
          }
        : null
    pick.resolve(zone)
    showLauncher()
  }

  /** Contour pointillé de la zone pendant le compte à rebours et l'enregistrement. */
  function showZoneFrame() {
    const setup = controller.getState().setup
    if (setup?.mode !== 'zone' || !setup.zone) return
    const { x, y, width, height } = setup.zone.rect
    const pad = 3
    const win = windows.createFloating('zoneFrame', {
      x: x - pad,
      y: y - pad,
      width: width + pad * 2,
      height: height + pad * 2,
    })
    win.setIgnoreMouseEvents(true)
    win.setFocusable(false)
    showWhenReady(win, { focus: false })
  }

  // ——— Zones floutées ———
  let blurZones: BlurZone[] = []
  let blurPick: Display | null = null

  function pickBlur() {
    const launcher = windows.get('launcher')
    const display = launcher
      ? screen.getDisplayMatching(launcher.getBounds())
      : screen.getDisplayNearestPoint(screen.getCursorScreenPoint())
    blurPick = display
    launcher?.hide()
    windows.close('blurPick')
    const win = windows.createFloating('blurPick', display.bounds)
    showWhenReady(win)
  }

  function endBlurPick(rects: { x: number; y: number; width: number; height: number }[] | null) {
    const display = blurPick
    blurPick = null
    windows.close('blurPick')
    if (display && rects) {
      // Les zones des autres écrans sont gardées.
      blurZones = [
        ...blurZones.filter((z) => z.displayId !== display.id),
        ...zonesFromWindow(rects, display.id, display.bounds),
      ]
      windows.broadcast('blur:changed', blurZones)
    }
    showLauncher()
  }

  /** Contour des zones floutées de l'écran enregistré (écran ou zone), pendant la prise. */
  function showBlurFrame() {
    const setup = controller.getState().setup
    if (setup?.mode !== 'screen' && setup?.mode !== 'zone') return
    const display = displayById(controller.targetDisplayId)
    if (!blurZones.some((z) => z.displayId === display.id) || windows.get('blurFrame')) return
    const win = windows.createFloating('blurFrame', display.bounds)
    win.setIgnoreMouseEvents(true)
    win.setFocusable(false)
    showWhenReady(win, { focus: false })
  }

  // ——— Dessiner à l'écran ———
  let drawState: DrawState = DEFAULT_DRAW
  /** Tracés du calque, en fractions de l'écran enregistré. */
  let drawing: DrawingLayout | null = null

  function setDrawState(next: DrawState) {
    drawState = next
    windows.broadcast('draw:state', drawState)
  }

  /** Calque de dessin (filmé) et outils (protégés), en modes Écran et Zone. */
  function toggleDraw(open?: boolean): boolean {
    const state = controller.getState()
    const mode = state.setup?.mode
    const allowed = isRecordingPhase(state.phase) && (mode === 'screen' || mode === 'zone')
    const on = allowed && (open ?? !drawState.on)
    if (!on) {
      windows.close('drawTools', 'draw')
      if (drawing) {
        drawing = null
        scheduleLayout()
      }
      if (drawState.on) setDrawState({ ...drawState, on: false })
      return false
    }
    if (drawState.on && windows.get('draw')) return true
    const display = displayById(controller.targetDisplayId)
    // Calque protégé de la capture comme les autres outils : ses tracés sont transmis au
    // compositeur, qui les dessine dans la vidéo.
    const layer = windows.createFloating('draw', display.bounds)
    showWhenReady(layer)
    const tools = windows.createFloating(
      'drawTools',
      drawToolsBounds(display.workArea, 360 + SHADOW_PAD * 2, 48 + SHADOW_PAD * 2),
    )
    const raise = () => {
      for (const kind of ['bubble', 'controls', 'notes', 'drawTools'] as const)
        windows.get(kind)?.moveTop()
    }
    layer.once('show', raise)
    tools.once('show', raise)
    showWhenReady(tools, { focus: false })
    setDrawState({ ...drawState, on: true })
    return true
  }

  // ——— Rogner la fin ———
  let previewWaiter: ((preview: TrimPreview) => void) | null = null

  function trimPreview(): Promise<TrimPreview> {
    const empty: TrimPreview = { frame: null, levels: [], binMs: 100 }
    if (!windows.get('capture') || !isRecordingPhase(controller.getState().phase))
      return Promise.resolve(empty)
    previewWaiter?.(empty)
    return new Promise((resolve) => {
      const timer = setTimeout(() => done(empty), 3000)
      const done = (p: TrimPreview) => {
        clearTimeout(timer)
        if (previewWaiter === done) previewWaiter = null
        resolve(p)
      }
      previewWaiter = done
      sendToCapture({ type: 'preview' })
    })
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

  /** Source capturée et écran des contrôles, selon le mode. */
  async function resolveTarget(
    setup: RecordingSetup,
  ): Promise<{ sourceId: string | null; displayId: number | null }> {
    if (!needsScreen(setup)) return { sourceId: null, displayId: displayById(null).id }
    const sources = await listSources()
    const screens = sources.filter((s) => s.kind === 'screen')
    const screenOf = (displayId: number) => screens.find((s) => s.displayId === displayId)
    if (setup.mode === 'zone') {
      if (!setup.zone) throw new Error(t('principal.choisirZone'))
      const src = screenOf(setup.zone.displayId) ?? screenOf(screen.getPrimaryDisplay().id)
      if (!src) throw new Error(t('principal.aucunEcran'))
      return { sourceId: src.id, displayId: src.displayId ?? setup.zone.displayId }
    }
    if (setup.mode === 'window') {
      const win = sources.find((s) => s.kind === 'window' && s.id === setup.sourceId)
      if (!win) throw new Error(t('principal.choisirFenetre'))
      const launcher = windows.get('launcher')
      const display = launcher ? screen.getDisplayMatching(launcher.getBounds()) : displayById(null)
      return { sourceId: win.id, displayId: display.id }
    }
    const chosen =
      screens.find((s) => s.id === setup.sourceId) ??
      screenOf(screen.getPrimaryDisplay().id) ??
      screens[0]
    if (!chosen) throw new Error(t('principal.aucunEcran'))
    return { sourceId: chosen.id, displayId: chosen.displayId ?? displayById(null).id }
  }

  // ——— Son de l'ordinateur, clics, icônes du bureau (selon le système) ———
  const capabilities = systemCapabilities(process.platform, release())
  // Son de l'ordinateur : la fenêtre de capture le demande par getDisplayMedia ; l'image
  // (premier écran) est ignorée, seul le bouclage audio est gardé.
  session.defaultSession.setDisplayMediaRequestHandler((request, callback) => {
    const contents = request.frame ? webContents.fromFrame(request.frame) : undefined
    if (!capabilities.systemAudio || !contents || windows.kindOf(contents) !== 'capture') {
      return callback({})
    }
    void desktopCapturer
      .getSources({ types: ['screen'], thumbnailSize: { width: 1, height: 1 } })
      .then((sources) => callback(sources[0] ? { video: sources[0], audio: 'loopback' } : {}))
      .catch(() => callback({}))
  })

  const desktopIcons = new DesktopIcons(
    process.platform,
    runCommand,
    join(userData, 'icones-masquees.json'),
  )
  // Icônes masquées lors d'un enregistrement interrompu par un plantage : rétablies.
  void desktopIcons.restore()
  let iconsHidden = false

  const clicks = new ClickTracker(
    // Module natif chargé à la demande : sans lui, l'application démarre quand même.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    () => (require('uiohook-napi') as { uIOhook: HookLike }).uIOhook,
    (point) => onSystemClick(toDip(point)),
  )

  /** Position d'un clic (pixels du système) → DIP d'Electron. */
  function toDip(point: { x: number; y: number }) {
    if (process.platform === 'win32') return screen.screenToDipPoint(point)
    // macOS : déjà en points. Linux (X11) : pixels, à l'échelle de l'écran principal.
    if (process.platform === 'darwin') return point
    const scale = screen.getPrimaryDisplay().scaleFactor || 1
    return { x: point.x / scale, y: point.y / scale }
  }

  /** Repères posés pendant l'enregistrement (lot 8), en temps enregistré. */
  let markerLog: number[] = []
  const markerKey = markerShortcut(process.platform).accelerator

  /** « Ajouter un repère » (barre ou raccourci) : numéro du repère, null hors enregistrement. */
  function addMarker(): number | null {
    const state = controller.getState()
    if (!isRecordingPhase(state.phase) || markerLog.length >= CHAPTERS_MAX) return null
    const t = elapsedMs(state, Date.now())
    // Double appui : un seul repère.
    if (markerLog.length && t - markerLog.at(-1)! < CHAPTER_MIN_GAP_MS) return markerLog.length
    markerLog.push(t)
    windows.broadcast('recorder:markerAdded', markerLog.length)
    return markerLog.length
  }

  /** Clics notés pour les zooms du montage (lot 7), en temps enregistré, fractions de l'image. */
  let clickLog: Click[] = []
  let clickFlags = { highlight: false, zoom: false }
  /** Place de l'écran filmé dans l'image de la vidéo (fond 16:9 derrière une zone). */
  let clickContent: Rect | null = null

  /** Zone devant un fond 16:9 : sa place dans l'image, en fractions ; sans fond : null. */
  function zoneContent(rect: Rect): Rect | null {
    if (backdrop.fill.kind === 'none') return null
    const c = fitContent(BACKDROP_RATIO, 1, rect.width, rect.height, backdrop.padding)
    return { x: c.x / BACKDROP_RATIO, y: c.y, width: c.width / BACKDROP_RATIO, height: c.height }
  }

  /** Clic pendant l'enregistrement : surligné et/ou noté s'il tombe dans l'écran ou la zone filmés. */
  function onSystemClick(point: { x: number; y: number }) {
    const state = controller.getState()
    if (state.phase !== 'recording') return
    const setup = state.setup
    const area =
      setup?.mode === 'zone' && setup.zone
        ? setup.zone.rect
        : setup?.mode === 'screen'
          ? displayById(controller.targetDisplayId).bounds
          : null
    const at = area ? normalizePoint(point, area) : null
    if (!at) return
    if (clickFlags.highlight) sendToCapture({ type: 'click', ...at })
    if (clickFlags.zoom && clickLog.length < 10_000)
      clickLog.push({ t: elapsedMs(state, Date.now()), ...toVideoPoint(at, clickContent) })
  }
  // Tests : clic simulé (les tests ne peuvent pas cliquer hors de l'application).
  if (process.env['SARGO_E2E']) {
    ;(globalThis as { __sargoClick?: (x: number, y: number) => void }).__sargoClick = (x, y) =>
      onSystemClick({ x, y })
  }

  let systemBusy = false
  /** Début et fin d'un enregistrement : clics écoutés, icônes masquées puis rétablies. */
  function systemDuringRecording(state: RecorderState) {
    const busy = isBusyPhase(state.phase)
    if (busy === systemBusy) return
    systemBusy = busy
    if (!busy) {
      globalShortcut.unregister(markerKey)
      clicks.stop()
      if (iconsHidden) {
        iconsHidden = false
        void desktopIcons.restore()
      }
      return
    }
    clickLog = []
    markerLog = []
    windows.broadcast('recorder:markerAdded', 0)
    // Raccourci des repères : pris seulement pendant l'enregistrement.
    if (!globalShortcut.register(markerKey, () => void addMarker()))
      console.warn(`Raccourci ${markerKey} indisponible.`)
    void settings.get().then(async (s) => {
      const mode = state.setup?.mode
      const filmed = capabilities.clicks && (mode === 'screen' || mode === 'zone')
      clickFlags = { highlight: filmed && s.highlightClicks, zoom: filmed && s.zoomClicks }
      clickContent =
        mode === 'zone' && state.setup?.zone ? zoneContent(state.setup.zone.rect) : null
      if (clickFlags.highlight || clickFlags.zoom) {
        // Tests : pas d'écoute réelle de la souris (clics simulés).
        if (!process.env['SARGO_E2E']) clicks.start()
      }
      if (s.hideDesktopIcons && capabilities.desktopIcons) {
        iconsHidden = await desktopIcons.hide()
        // Enregistrement déjà fini pendant que les icônes se masquaient.
        if (iconsHidden && !systemBusy) {
          iconsHidden = false
          await desktopIcons.restore()
        }
      }
    })
  }

  // ——— Enregistrement ———
  const controller: RecorderController = new RecorderController({
    now: () => Date.now(),
    broadcast: (state) => {
      windows.broadcast('recorder:state', state)
      systemDuringRecording(state)
      scheduleStudio()
    },
    saveSetup: (setup) => setupStore.set(setup),
    async resolveTarget(setup) {
      return resolveTarget(setup)
    },
    async options(setup) {
      const s = await settings.get()
      return {
        countdown: s.countdown,
        maxHeight: qualityMaxHeight(s.quality),
        systemAudio: s.systemAudio && capabilities.systemAudio,
        // Clics : repérés sur l'écran ou dans la zone (une fenêtre bouge, son cadre est inconnu).
        clicks:
          s.highlightClicks &&
          capabilities.clicks &&
          (setup.mode === 'screen' || setup.mode === 'zone'),
        // Dessin à l'écran : les tracés sont ajoutés par le compositeur.
        drawing: setup.mode === 'screen' || setup.mode === 'zone',
      }
    },
    capture: sendToCapture,
    ui: {
      showLauncher,
      hideLauncher: () => windows.get('launcher')?.hide(),
      showCountdown(displayId) {
        closeCameraStage()
        closeWindowMark()
        const display = displayById(displayId)
        showWhenReady(windows.createFloating('countdown', display.bounds))
        showZoneFrame()
        showBlurFrame()
      },
      hideCountdown: () => windows.close('countdown'),
      showBubble(displayId) {
        const display = displayById(displayId)
        // Mode zone : la bulle commence dans la zone, à gauche.
        const setup = controller.getState().setup
        const area = setup?.mode === 'zone' && setup.zone ? setup.zone.rect : display.workArea
        const face = faceSize(bubbleLook.shape, bubbleLook.size)
        // Bulle en direct déjà placée par la personne (dans la zone, en mode Zone) : elle
        // reste où elle est.
        const live = windows.get('bubble')
        const placed = live && bubbleFace(live.getBounds(), face)
        if (
          live &&
          placed &&
          screen.getDisplayMatching(live.getBounds()).id === display.id &&
          placed.x >= area.x &&
          placed.y >= area.y &&
          placed.x + placed.width <= area.x + area.width &&
          placed.y + placed.height <= area.y + area.height
        ) {
          sendLayout()
          return
        }
        windows.close('bubble')
        const win = windows.createFloating('bubble', bubbleBounds(area, face))
        showWhenReady(win, { focus: false })
        sendLayout()
      },
      bubbleChanged: () => sendLayout(),
      showControls() {
        if (!windows.get('zoneFrame')) showZoneFrame()
        showBlurFrame()
        const display = displayById(controller.targetDisplayId)
        const win = windows.createFloating(
          'controls',
          controlsBounds(display.workArea, 232, bubbleFaceRect()),
        )
        showWhenReady(win, { focus: false })
      },
      showTrim() {
        const display = displayById(controller.targetDisplayId)
        showWhenReady(windows.createFloating('trim', display.bounds))
      },
      hideTrim: () => windows.close('trim'),
      hideRecordingUi() {
        toggleDraw(false)
        closeCameraStage()
        windows.close('countdown', 'controls', 'bubble', 'zoneFrame', 'blurFrame', 'trim')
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
        tray?.setToolTip(recording ? t('principal.infoBulleEnregistrement') : 'Sargo Clip')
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
    transcode: (input, output, durationMs, onProgress, keep, denoise) =>
      transcode({ input, output, durationMs, onProgress, keep, denoise }),
    removeFile: (path) => rm(path, { force: true }),
    async saveRecording(rec, cuts) {
      // Repères : ramenés au temps de la vidéo finale, comme les clics.
      const marks = markerLog.flatMap((t) => {
        const at = recordedToFinal(cuts, t)
        return at === null || at > rec.durationMs ? [] : [at]
      })
      markerLog = []
      await library.addRecording(
        rec,
        marks.map((t, i) => ({ id: `m${i + 1}`, t, title: markerTitle(i + 1) })),
      )
      await compte.noterEnregistrement().catch((err: unknown) => console.error(err))
      // Clics notés : ramenés au temps de la vidéo finale (passages rognés retirés).
      const logged = clickLog
      clickLog = []
      const kept = logged.flatMap((c) => {
        const t = recordedToFinal(cuts, c.t)
        return t === null || t > rec.durationMs ? [] : [{ ...c, t }]
      })
      await clickStore.save(rec.id, kept).catch((err: unknown) => console.error(err))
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
      if (!windows.isOwn(event.sender)) throw new Error(t('principal.expediteurInconnu'))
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
  handle('app:capabilities', () => capabilities)
  handle('recorder:getState', () => controller.getState())
  handle('recorder:start', async (_e, setup) => {
    // Garde-fou : la barre ne s'ouvre déjà plus quand le compte est demandé.
    if (compte.bloque) return showActivation()
    try {
      await controller.start(setup)
    } catch (err) {
      controller.onCaptureFailed(err instanceof Error ? err.message : String(err))
    }
  })
  handle('recorder:command', (_e, command) => controller.command(command))
  handle('recorder:marker', () => addMarker())
  handle('recorder:setBubbleHidden', (event, hidden) => {
    if (windows.kindOf(event.sender) !== 'bubble') return
    controller.setBubbleHidden(hidden === true)
  })
  handle('recorder:setCamera', async (event, cameraId) => {
    if (windows.kindOf(event.sender) !== 'bubble') return
    if (cameraId !== null && typeof cameraId !== 'string') return
    controller.setCamera(cameraId)
    // La caméra choisie reste celle de la barre au prochain enregistrement.
    const saved = await setupStore.get()
    if (saved.cameraId !== cameraId) {
      const next = { ...saved, cameraId }
      await setupStore.set(next)
      windows.broadcast('setup:changed', next)
    }
  })
  handle('trim:open', () => controller.openTrim())
  handle('trim:close', () => controller.closeTrim())
  handle('trim:apply', (event, ms) => {
    if (windows.kindOf(event.sender) !== 'trim' || typeof ms !== 'number') return
    controller.trim(ms)
  })
  handle('trim:undo', (event) => {
    if (windows.kindOf(event.sender) !== 'trim') return
    controller.untrim()
  })
  handle('trim:preview', () => trimPreview())
  handle('draw:toggle', (_e, open) => toggleDraw(typeof open === 'boolean' ? open : undefined))
  handle('draw:get', () => drawState)
  handle('draw:set', (_e, patch) => {
    const valid = parseDrawPatch(patch)
    if (Object.keys(valid).length) setDrawState({ ...drawState, ...valid })
  })
  handle('draw:strokes', (event, strokes) => {
    const layer = windows.get('draw')
    if (!layer || windows.kindOf(event.sender) !== 'draw') return
    const { width, height } = layer.getContentBounds()
    drawing = normalizeStrokes(parseStrokes(strokes), width, height)
    scheduleLayout()
  })
  handle('blur:get', () => blurZones)
  handle('blur:pick', (event) => {
    if (windows.kindOf(event.sender) !== 'launcher') return
    pickBlur()
  })
  handle('blur:select', (event, rects) => {
    if (windows.kindOf(event.sender) !== 'blurPick') return
    endBlurPick(Array.isArray(rects) ? rects.filter(isZoneRect) : null)
  })
  handle('blur:clear', () => {
    blurZones = []
    windows.broadcast('blur:changed', blurZones)
  })
  handle('bubble:pickImage', async (event) => {
    if (windows.kindOf(event.sender) !== 'bubble') return null
    const options: Electron.OpenDialogOptions = {
      title: t('principal.choisirImageFond'),
      properties: ['openFile'],
      filters: [{ name: t('principal.filtreImages'), extensions: IMAGE_EXTENSIONS }],
    }
    const e2ePath = process.env['SARGO_E2E'] ? process.env['SARGO_E2E_BUBBLE_IMAGE'] : undefined
    const picked = e2ePath ?? (await dialog.showOpenDialog(options)).filePaths[0]
    if (!picked) return null
    const file = await bubbleImages.import(picked)
    if (!file) return null
    const current = await settings.get()
    const background = { kind: 'image', file } as const
    await settings.update({ bubble: { ...current.bubble, background } })
    return background
  })
  handle('cameraStage:fullscreen', (event, full) => {
    if (windows.kindOf(event.sender) !== 'cameraStage') return false
    return setCameraStageFullscreen(full === true)
  })
  handle('windowPick:start', (event) => {
    if (windows.kindOf(event.sender) !== 'launcher') return false
    return startWindowPick()
  })
  handle('windowPick:list', (event) =>
    windows.kindOf(event.sender) === 'windowPick' ? pickable : [],
  )
  handle('windowPick:select', (event, id) => {
    if (windows.kindOf(event.sender) !== 'windowPick') return
    return endWindowPick(typeof id === 'string' ? id : null)
  })
  handle('windowPick:marked', (event) =>
    windows.kindOf(event.sender) === 'windowMark' ? marked : null,
  )
  handle('bubble:image', (_e, file) => (typeof file === 'string' ? bubbleImages.read(file) : null))
  handle('backdrop:pickImage', async (event) => {
    if (windows.kindOf(event.sender) !== 'launcher') return null
    const options: Electron.OpenDialogOptions = {
      title: t('principal.choisirImageFond'),
      properties: ['openFile'],
      filters: [{ name: t('principal.filtreImages'), extensions: IMAGE_EXTENSIONS }],
    }
    const e2ePath = process.env['SARGO_E2E'] ? process.env['SARGO_E2E_BUBBLE_IMAGE'] : undefined
    const picked = e2ePath ?? (await dialog.showOpenDialog(options)).filePaths[0]
    if (!picked) return null
    const file = await bubbleImages.import(picked, 'fond')
    if (!file) return null
    const current = await settings.get()
    const fill = { kind: 'image', file } as const
    await settings.update({ backdrop: { ...current.backdrop, fill } })
    return fill
  })
  handle('notes:get', () => notesStore.get())
  handle('notes:set', (event, notes) => {
    if (windows.kindOf(event.sender) !== 'notes') return
    return notesStore.set(notes)
  })
  handle('notes:toggle', (_e, open) => toggleNotes(typeof open === 'boolean' ? open : undefined))
  handle('notes:isOpen', () => !!windows.get('notes'))
  handle('sources:list', (_e, thumbnails) => listSources(thumbnails === true))
  handle('permissions:get', () => getPermissions())
  handle('permissions:request', (_e, kind) => requestPermission(kind))
  handle('permissions:openSettings', (_e, kind) => openPermissionSettings(kind))
  handle('setup:get', () => setupStore.get())
  handle('setup:set', async (event, setup) => {
    if (windows.kindOf(event.sender) !== 'launcher' || !isRecordingSetup(setup)) return
    await setupStore.set(setup)
    windows.broadcast('setup:changed', setup)
    scheduleStudio()
  })
  handle('zone:pick', (event) => {
    if (windows.kindOf(event.sender) !== 'launcher') return null
    return pickZone()
  })
  handle('zone:select', (event, rect) => {
    if (windows.kindOf(event.sender) !== 'recordZone') return
    endZonePick(rect)
  })
  handle('launcher:hide', () => {
    windows.get('launcher')?.hide()
  })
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
      const fileName = `${title.replace(/[\\/:*?"<>|]/g, '-').slice(0, 150) || t('principal.nomCaptureDefaut')}.png`
      let target: string | undefined
      if (e2eSaveDir) target = await uniqueTarget(e2eSaveDir, fileName)
      else {
        const owner = BrowserWindow.fromWebContents(event.sender)
        const options: Electron.SaveDialogOptions = {
          title: t('principal.telechargerCapture'),
          defaultPath: join(app.getPath('downloads'), fileName),
          filters: [{ name: t('principal.filtreImagePng'), extensions: ['png'] }],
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
  /**
   * Import : chaque fichier accepté compte comme une vidéo pour le seuil du compte
   * (même règle que l'enregistrement). Si le compte est déjà demandé, on ouvre l'écran
   * d'activation au lieu d'importer.
   */
  async function importerAvecCompte(paths: string[]) {
    if (compte.bloque) {
      showActivation()
      throw new LibraryError(403, 'compte_requis', t('compte.titre'))
    }
    const resultat = await library.importFiles(paths)
    if (resultat.imported > 0) {
      await compte
        .noterEnregistrement(resultat.imported)
        .catch((err: unknown) => console.error(err))
    }
    return resultat
  }

  handle('api:call', async (_e, op, args) => {
    const ops = {
      ...library.operations,
      'library.import': (paths: string[]) => importerAvecCompte(paths),
      ...mediaOps,
      ...appOps,
      ...captures.operations,
      ...compteOps,
    }
    const fn = ops[op as ApiOperation] as ((...a: unknown[]) => Promise<unknown>) | undefined
    if (!fn) {
      return {
        ok: false,
        error: { status: 400, code: 'unknown_op', message: t('principal.operationInconnue') },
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
          message: t('principal.erreurInterne'),
        },
      }
    }
  })
  /** « Importer une vidéo » : sélecteur de fichiers du système. */
  handle('library:pick', async (event) => {
    if (compte.bloque) {
      showActivation()
      return { imported: 0, rejected: [] }
    }
    const owner = BrowserWindow.fromWebContents(event.sender)
    const options: Electron.OpenDialogOptions = {
      title: t('principal.importerVideo'),
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: t('principal.filtreVideos'), extensions: ['mp4', 'm4v', 'mov', 'webm'] }],
    }
    const res = owner
      ? await dialog.showOpenDialog(owner, options)
      : await dialog.showOpenDialog(options)
    if (res.canceled) return { imported: 0, rejected: [] }
    try {
      return await importerAvecCompte(res.filePaths)
    } catch (err) {
      if (err instanceof LibraryError && err.code === 'compte_requis') {
        return { imported: 0, rejected: [] }
      }
      throw err
    }
  })
  // ——— Partage local (étape 3) ———
  /** Dialogues natifs remplacés par des chemins fixes pendant les tests de bout en bout. */
  const e2eSaveDir = process.env['SARGO_E2E'] ? process.env['SARGO_E2E_SAVE_DIR'] : undefined
  const e2eShareFolder = process.env['SARGO_E2E']
    ? process.env['SARGO_E2E_SHARE_FOLDER']
    : undefined

  /** Vidéo à partager ; avec sous-titres pour les formats « +cc » (lot 9). */
  async function shareSourceFor(id: string, format: ShareFormat) {
    const src = await library.shareSource(id)
    if (!format.endsWith('+cc')) return src
    const info = await library.editInfo(id)
    const doc = await transcripts.get(id)
    const segments = info.edit
      ? planSegments(info.edit, doc?.tracks ?? {})
      : identitySegments(info.durationMs)
    const lines = doc ? outputLines(doc.tracks, segments) : []
    return { ...src, captions: doc && lines.length ? { lines, style: doc.style } : null }
  }

  async function shareFile(
    event: IpcMainInvokeEvent | IpcMainEvent,
    id: string,
    quality: ShareFormat,
  ) {
    if (!parseFormat(quality)) throw new Error(t('principal.formatInconnu'))
    const src = await shareSourceFor(id, quality)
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
    const [original, optimized, prefs, source, probe] = await Promise.all([
      shares.peek(src, 'original'),
      shares.peek(src, 'optimized'),
      settings.get(),
      stat(src.filePath),
      probeShareInput(src.filePath).catch(() => ({ hasAudio: true })),
    ])
    return {
      original,
      optimized,
      sourceBytes: source.size,
      hasAudio: probe.hasAudio,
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
        const ext = file.fileName.split('.').pop() ?? 'mp4'
        const [title, kind] =
          ext === 'gif'
            ? [t('principal.exporterGif'), t('principal.filtreImageAnimee')]
            : ext === 'm4a'
              ? [t('principal.exporterAudio'), t('principal.filtreAudio')]
              : [t('principal.exporterVideo'), t('principal.filtreVideo')]
        const options: Electron.SaveDialogOptions = {
          title,
          defaultPath: join(app.getPath('downloads'), file.fileName),
          filters: [{ name: kind, extensions: [ext] }],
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
        title: t('principal.choisirDossierPartage'),
        message: t('principal.choisirDossierPartageMessage'),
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
      const fileName = `${title.replace(/[\\/:*?"<>|]/g, '-').slice(0, 150) || t('principal.nomSousTitresDefaut')}.srt`
      let target: string | undefined
      if (e2eSaveDir) target = await uniqueTarget(e2eSaveDir, fileName)
      else {
        const owner = BrowserWindow.fromWebContents(event.sender)
        const options: Electron.SaveDialogOptions = {
          title: t('principal.exporterSousTitres'),
          defaultPath: join(app.getPath('downloads'), fileName),
          filters: [{ name: t('principal.filtreSousTitres'), extensions: ['srt'] }],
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
    const q: ShareFormat = parseFormat(quality) ? (quality as string) : 'original'
    void (async () => {
      const src = await shareSourceFor(id, q)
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
    if (kind === 'launcher') {
      positionLauncher(win, { width: Math.ceil(size.width ?? win.getBounds().width), height })
    } else if (kind === 'controls' && size.width) {
      const display = displayById(controller.targetDisplayId)
      const content = Math.ceil(size.width) - SHADOW_PAD * 2
      win.setBounds(controlsBounds(display.workArea, content, bubbleFaceRect()))
    } else if (kind === 'drawTools' && size.width) {
      const display = displayById(controller.targetDisplayId)
      win.setBounds(drawToolsBounds(display.workArea, Math.ceil(size.width), height))
    } else if (kind === 'ready') {
      const display = displayById(controller.targetDisplayId)
      win.setBounds(centered(display.workArea, win.getBounds().width, height))
    } else if (kind === 'bubble' && size.width) {
      // Le visage reste en place : la fenêtre grandit vers le bas, de part et d'autre.
      const area = screen.getDisplayMatching(win.getBounds()).workArea
      win.setBounds(
        bubbleFitBounds(win.getBounds(), { width: Math.ceil(size.width), height }, area),
      )
      scheduleLayout()
    }
  })

  handle('window:moveBy', (event, dx, dy) => {
    const kind = windows.kindOf(event.sender)
    if (kind !== 'bubble' && kind !== 'launcher') return
    const win = windows.get(kind)
    if (!win || !Number.isFinite(dx) || !Number.isFinite(dy)) return
    const [x, y] = win.getPosition()
    win.setPosition(Math.round(x! + dx), Math.round(y! + dy))
    if (kind === 'bubble') return scheduleLayout()
    // La barre garde sa nouvelle place (et l'écran où elle a été posée).
    const b = win.getBounds()
    const display = screen.getDisplayMatching(b)
    barAnchor = {
      displayId: display.id,
      anchor: { centerX: Math.round(b.x + b.width / 2), bottom: b.y + b.height },
    }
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
  onCapture('capture:micLevel', (level) => {
    if (typeof level === 'number' && Number.isFinite(level))
      windows.send('controls', 'recorder:micLevel', Math.min(1, Math.max(0, level)))
  })
  onCapture('capture:preview', (frame, levels, binMs) => {
    const frameUrl =
      frame instanceof ArrayBuffer || ArrayBuffer.isView(frame)
        ? `data:image/jpeg;base64,${Buffer.from(frame as ArrayBuffer).toString('base64')}`
        : null
    previewWaiter?.({
      frame: frameUrl,
      levels: Array.isArray(levels) ? levels.filter((n) => typeof n === 'number') : [],
      binMs: typeof binMs === 'number' && binMs > 0 ? binMs : 100,
    })
  })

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
    { label: t('principal.menuNouvelEnregistrement'), click: () => showLauncher() },
    { label: t('principal.menuCapture'), click: startShot },
    { label: t('principal.menuBibliotheque'), click: () => showLibrary('/bibliotheque') },
    { type: 'separator' },
    { label: t('principal.menuQuitter'), role: 'quit' },
  ])
  tray.on('click', () => {
    const launcher = windows.get('launcher')
    if (launcher?.isVisible()) launcher.hide()
    else if (!isRecordingPhase(controller.getState().phase)) showLauncher()
  })
  tray.on('right-click', () => tray?.popUpContextMenu(trayMenu))

  // ——— Raccourcis globaux ———
  // ⌥⇧R : ouvrir la barre ; barre ouverte : démarrer ; pendant l'enregistrement : arrêter.
  const registered = globalShortcut.register(shortcut.accelerator, () => {
    const { phase } = controller.getState()
    const launcherOpen = windows.get('launcher')?.isVisible() ?? false
    if (!isBusyPhase(phase) && !launcherOpen) return showLauncher()
    if (!isBusyPhase(phase) && compte.bloque) return showActivation()
    void controller
      .toggle(() => setupStore.get())
      .catch((err: unknown) => {
        controller.onCaptureFailed(err instanceof Error ? err.message : String(err))
      })
  })
  if (!registered) console.warn(`Raccourci ${shortcut.accelerator} indisponible.`)
  // ⌥⇧1–4 : ouvrir la barre sur un mode (sans effet pendant un enregistrement).
  for (const key of modeShortcuts(process.platform)) {
    const ok = globalShortcut.register(key.accelerator, () => {
      if (!isBusyPhase(controller.getState().phase)) showLauncher(key.mode)
    })
    if (!ok) console.warn(`Raccourci ${key.accelerator} indisponible.`)
  }
  const shotKey = captureShortcut(process.platform).accelerator
  if (!globalShortcut.register(shotKey, startShot))
    console.warn(`Raccourci ${shotKey} indisponible.`)

  app.on('second-instance', () => showLauncher())
  app.on('activate', () => showLauncher())
  app.on('will-quit', () => globalShortcut.unregisterAll())
  // Quitter : plus aucune fenêtre ne s'ouvre ; pendant un enregistrement, les icônes du bureau
  // sont rétablies d'abord.
  app.on('before-quit', (event) => {
    windows.startQuitting()
    clicks.stop()
    if (!iconsHidden) return
    event.preventDefault()
    iconsHidden = false
    void desktopIcons.restore().finally(() => app.quit())
  })
  // Application de la barre des menus : fermer les fenêtres ne quitte pas.
  app.on('window-all-closed', () => undefined)

  // Le compte est lu avant la première ouverture : elle peut mener à l'écran du compte.
  void comptePret.then(() => showLauncher())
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
