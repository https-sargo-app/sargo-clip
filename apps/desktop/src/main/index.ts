import {
  app,
  desktopCapturer,
  globalShortcut,
  ipcMain,
  Menu,
  nativeImage,
  screen,
  session,
  shell,
  Tray,
  type BrowserWindow,
  type Display,
  type IpcMainEvent,
  type IpcMainInvokeEvent,
} from 'electron'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { IpcChannel, IpcInvokeContract, IpcSendChannel, IpcSendContract } from '../shared/ipc'
import { BUBBLE_PX, needsScreen, type CaptureSource } from '../shared/recorder'
import { recordShortcut } from '../shared/shortcuts'
import { buildAppInfo } from './app-info'
import { ChunkWriter } from './chunk-writer'
import { transcode } from './ffmpeg'
import { newId, recordingBaseName } from './files'
import { bubbleBounds, centered, controlsBounds, launcherBounds, SHADOW_PAD } from './layout'
import { getPermissions, openPermissionSettings, requestPermission } from './permissions'
import { RecorderController } from './recorder-controller'
import { toCaptureSources } from './sources'
import { RecordingsStore, SetupStore } from './stores'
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

function main() {
  const userData = app.getPath('userData')
  const recordingsDir =
    process.env['SARGO_RECORDINGS_DIR'] ?? join(app.getPath('videos'), 'Sargo Clip')
  const windows = new WindowManager(join(__dirname, '../preload/index.cjs'))
  const setupStore = new SetupStore(userData)
  const recordings = new RecordingsStore(userData)
  const shortcut = recordShortcut(process.platform)
  let tray: Tray | null = null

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

  function showLibrary() {
    const win = windows.create('main', {
      width: 1440,
      height: 900,
      minWidth: 960,
      minHeight: 640,
      backgroundColor: '#FFFFFF',
    })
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
    saveRecording: (rec) => recordings.add(rec),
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
    showLibrary()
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
    { label: 'Bibliothèque', click: showLibrary },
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
