import {
  app,
  BrowserWindow,
  desktopCapturer,
  dialog,
  globalShortcut,
  ipcMain,
  Menu,
  nativeImage,
  screen,
  session,
  shell,
  Tray,
  type Display,
  type IpcMainEvent,
  type IpcMainInvokeEvent,
} from 'electron'
import { rm, stat } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import type { IpcChannel, IpcInvokeContract, IpcSendChannel, IpcSendContract } from '../shared/ipc'
import { BUBBLE_PX, needsScreen, type CaptureSource } from '../shared/recorder'
import { recordShortcut } from '../shared/shortcuts'
import type { ApiOperation, UploadState } from '../shared/api-ops'
import { ApiClient, ApiRequestError } from './api-client'
import { buildAppInfo } from './app-info'
import { ChunkWriter } from './chunk-writer'
import { transcode } from './ffmpeg'
import { newId, recordingBaseName } from './files'
import { bubbleBounds, centered, controlsBounds, launcherBounds, SHADOW_PAD } from './layout'
import { makeThumbnail, probeDimensions, probeMedia } from './media-tools'
import { getPermissions, openPermissionSettings, requestPermission } from './permissions'
import { RecorderController } from './recorder-controller'
import { toCaptureSources } from './sources'
import { RecordingsStore, SetupStore } from './stores'
import { TokenStore } from './token-store'
import { renderLogoBitmap } from './tray-icon'
import { UploadQueue } from './upload-queue'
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

function main() {
  const userData = app.getPath('userData')
  const recordingsDir =
    process.env['SARGO_RECORDINGS_DIR'] ?? join(app.getPath('videos'), 'Sargo Clip')
  const windows = new WindowManager(join(__dirname, '../preload/index.cjs'))
  const setupStore = new SetupStore(userData)
  const recordings = new RecordingsStore(userData)
  const shortcut = recordShortcut(process.platform)
  let tray: Tray | null = null

  // ——— Serveur Sargo Clip (auto-hébergé) ———
  const apiUrl =
    process.env['SARGO_API_URL'] ?? import.meta.env['MAIN_VITE_API_URL'] ?? 'http://localhost:3000'
  const api = new ApiClient(apiUrl, new TokenStore(userData))
  api.onSessionChange = (me) => {
    windows.broadcast('auth:changed', me)
    if (me) uploads.kick()
  }
  const uploads = new UploadQueue({
    api,
    async workspaceId() {
      const me = await api.operations['me.get']().catch(() => null)
      return me?.workspaces[0]?.id ?? null
    },
    fileSize: async (path) => (await stat(path)).size,
    probe: probeDimensions,
    thumbnail: makeThumbnail,
    onVideoCreated: (recordingId, videoId) => recordings.setVideoId(recordingId, videoId),
    broadcast: (states: UploadState[]) => windows.broadcast('uploads:state', states),
    tmpDir: app.getPath('temp'),
    storePath: join(userData, 'envois.json'),
  })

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
      await recordings.add(rec)
      await uploads.enqueue(rec)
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
  handle('recordings:list', () => recordings.list())
  handle('recordings:open', async (_e, id) => {
    const rec = await recordings.get(id)
    if (rec) await shell.openPath(rec.filePath)
  })
  handle('recordings:reveal', async (_e, id) => {
    const rec = await recordings.get(id)
    if (rec) shell.showItemInFolder(rec.filePath)
  })
  handle('window:openLibrary', () => {
    windows.get('launcher')?.hide()
    showLibrary('/bibliotheque')
  })
  handle('window:openRoute', (_e, route) => {
    if (!/^\/[\w\-/]*$/.test(route)) return
    windows.get('launcher')?.hide()
    showLibrary(route)
  })
  handle('window:openLauncher', () => showLauncher())
  handle('api:call', async (_e, op, args) => {
    const fn = api.operations[op as ApiOperation] as
      ((...a: unknown[]) => Promise<unknown>) | undefined
    if (!fn)
      return {
        ok: false,
        error: { status: 400, code: 'unknown_op', message: 'Opération inconnue.' },
      }
    try {
      return { ok: true, data: await fn(...args) }
    } catch (err) {
      const e =
        err instanceof ApiRequestError
          ? err
          : new ApiRequestError(
              -1,
              'internal',
              'Une erreur est survenue. Réessayez dans un instant.',
            )
      return { ok: false, error: { status: e.status, code: e.code, message: e.message } }
    }
  })
  /** Import de fichiers vidéo : .mp4, .mov, .webm ; durée et dimensions lues par ffmpeg. */
  async function importPaths(paths: string[], spaceId: string | null) {
    const types: Record<string, 'video/mp4' | 'video/quicktime' | 'video/webm'> = {
      '.mp4': 'video/mp4',
      '.m4v': 'video/mp4',
      '.mov': 'video/quicktime',
      '.webm': 'video/webm',
    }
    const rejected: string[] = []
    let queued = 0
    for (const path of paths) {
      const mimeType = types[extname(path).toLowerCase()]
      const info = mimeType ? await probeMedia(path).catch(() => null) : null
      if (!mimeType || !info?.durationMs) {
        rejected.push(basename(path))
        continue
      }
      await uploads.enqueueImport({
        id: newId(),
        filePath: path,
        title: basename(path, extname(path)),
        durationMs: info.durationMs,
        mimeType,
        spaceId,
      })
      queued++
    }
    return { queued, rejected }
  }
  handle('uploads:import', (_e, paths, spaceId) => importPaths(paths.slice(0, 20), spaceId))
  handle('uploads:pick', async (event, spaceId) => {
    const owner = BrowserWindow.fromWebContents(event.sender)
    const options: Electron.OpenDialogOptions = {
      title: 'Importer une vidéo',
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'Vidéos', extensions: ['mp4', 'm4v', 'mov', 'webm'] }],
    }
    const res = owner
      ? await dialog.showOpenDialog(owner, options)
      : await dialog.showOpenDialog(options)
    return res.canceled ? { queued: 0, rejected: [] } : importPaths(res.filePaths, spaceId)
  })
  handle('uploads:list', () => uploads.states())
  handle('uploads:retry', (_e, id) => uploads.retry(id))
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
  uploads.kick()
}
