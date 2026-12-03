import { app, BrowserWindow, ipcMain, shell } from 'electron'
import { join } from 'node:path'
import type { IpcChannel, IpcContract } from '../shared/ipc'
import { buildAppInfo } from './app-info'
import { secureWebPreferences } from './window-options'

app.setName('Sargo Clip')

function handle<C extends IpcChannel>(
  channel: C,
  fn: (
    ...args: IpcContract[C]['args']
  ) => IpcContract[C]['result'] | Promise<IpcContract[C]['result']>,
) {
  ipcMain.handle(channel, (_event, ...args) => fn(...(args as IpcContract[C]['args'])))
}

function createMainWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 640,
    show: false,
    title: 'Sargo Clip',
    backgroundColor: '#FFFFFF',
    webPreferences: secureWebPreferences(join(__dirname, '../preload/index.cjs')),
  })

  win.once('ready-to-show', () => win.show())

  // Les liens externes s'ouvrent dans le navigateur, jamais dans l'application.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) void shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (event, url) => {
    if (url !== win.webContents.getURL()) event.preventDefault()
  })

  const devUrl = process.env['ELECTRON_RENDERER_URL']
  if (!app.isPackaged && devUrl) void win.loadURL(devUrl)
  else void win.loadFile(join(__dirname, '../renderer/index.html'))

  return win
}

app.whenReady().then(() => {
  handle('app:info', () => buildAppInfo(app.getName(), app.getVersion(), process.platform))
  createMainWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
