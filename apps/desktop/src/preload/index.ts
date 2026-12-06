import { contextBridge, ipcRenderer, webUtils, type IpcRendererEvent } from 'electron'
import type {
  IpcChannel,
  IpcEventChannel,
  IpcEventContract,
  IpcInvokeContract,
  IpcSendChannel,
  IpcSendContract,
  SargoApi,
} from '../shared/ipc'
import type { ImportResult } from '../shared/library'
import { captureShortcut, markerShortcut, modeShortcuts, recordShortcut } from '../shared/shortcuts'

function invoke<C extends IpcChannel>(
  channel: C,
  ...args: IpcInvokeContract[C]['args']
): Promise<IpcInvokeContract[C]['result']> {
  return ipcRenderer.invoke(channel, ...args)
}

function send<C extends IpcSendChannel>(channel: C, ...args: IpcSendContract[C]) {
  ipcRenderer.send(channel, ...args)
}

function on<C extends IpcEventChannel>(
  channel: C,
  listener: (...args: IpcEventContract[C]) => void,
): () => void {
  const wrapped = (_e: IpcRendererEvent, ...args: unknown[]) =>
    listener(...(args as IpcEventContract[C]))
  ipcRenderer.on(channel, wrapped)
  return () => {
    ipcRenderer.removeListener(channel, wrapped)
  }
}

const api: SargoApi = {
  platform: process.platform,
  locale: String(ipcRenderer.sendSync('i18n:locale') ?? 'fr'),
  shortcuts: {
    record: recordShortcut(process.platform),
    capture: captureShortcut(process.platform),
    marker: markerShortcut(process.platform),
    modes: modeShortcuts(process.platform),
  },
  getAppInfo: () => invoke('app:info'),
  getCapabilities: () => invoke('app:capabilities'),
  recorder: {
    getState: () => invoke('recorder:getState'),
    onState: (listener) => on('recorder:state', listener),
    start: (setup) => invoke('recorder:start', setup),
    command: (command) => invoke('recorder:command', command),
    marker: () => invoke('recorder:marker'),
    onMarker: (listener) => on('recorder:markerAdded', listener),
    onMicLevel: (listener) => on('recorder:micLevel', listener),
    setBubbleHidden: (hidden) => invoke('recorder:setBubbleHidden', hidden),
    setCamera: (cameraId) => invoke('recorder:setCamera', cameraId),
  },
  trim: {
    open: () => invoke('trim:open'),
    close: () => invoke('trim:close'),
    apply: (ms) => invoke('trim:apply', ms),
    undo: () => invoke('trim:undo'),
    preview: () => invoke('trim:preview'),
  },
  draw: {
    toggle: (on) => invoke('draw:toggle', on),
    get: () => invoke('draw:get'),
    set: (patch) => invoke('draw:set', patch),
    strokes: (strokes) => invoke('draw:strokes', strokes),
    onState: (listener) => on('draw:state', listener),
  },
  blur: {
    get: () => invoke('blur:get'),
    pick: () => invoke('blur:pick'),
    select: (rects) => invoke('blur:select', rects),
    clear: () => invoke('blur:clear'),
    onChange: (listener) => on('blur:changed', listener),
  },
  bubble: {
    pickImage: () => invoke('bubble:pickImage'),
    image: (file) => invoke('bubble:image', file),
  },
  backdrop: { pickImage: () => invoke('backdrop:pickImage') },
  cameraStage: { setFullscreen: (full) => invoke('cameraStage:fullscreen', full) },
  windowPick: {
    start: () => invoke('windowPick:start'),
    list: () => invoke('windowPick:list'),
    select: (id) => invoke('windowPick:select', id),
    marked: () => invoke('windowPick:marked'),
  },
  notes: {
    get: () => invoke('notes:get'),
    set: (notes) => invoke('notes:set', notes),
    toggle: (open) => invoke('notes:toggle', open),
    isOpen: () => invoke('notes:isOpen'),
    onVisible: (listener) => on('notes:visible', listener),
  },
  sources: { list: (thumbnails) => invoke('sources:list', thumbnails) },
  permissions: {
    get: () => invoke('permissions:get'),
    request: (kind) => invoke('permissions:request', kind),
    openSettings: (kind) => invoke('permissions:openSettings', kind),
  },
  setup: {
    get: () => invoke('setup:get'),
    set: (setup) => invoke('setup:set', setup),
    onChange: (listener) => on('setup:changed', listener),
  },
  zone: {
    pick: () => invoke('zone:pick'),
    select: (rect) => invoke('zone:select', rect),
  },
  launcher: { hide: () => invoke('launcher:hide') },
  recordings: {
    list: () => invoke('recordings:list'),
    open: (id) => invoke('recordings:open', id),
    reveal: (id) => invoke('recordings:reveal', id),
  },
  call: (op, ...args) => invoke('api:call', op, args) as never,
  library: {
    onChange: (listener) => on('library:changed', listener),
    importFiles: async (files) => {
      const paths = files.map((f) => webUtils.getPathForFile(f)).filter(Boolean)
      const res = await invoke('api:call', 'library.import', [paths])
      if (!res.ok) throw new Error(res.error.message)
      return res.data as ImportResult
    },
    pick: () => invoke('library:pick'),
  },
  share: {
    info: (id) => invoke('share:info', id),
    prepare: (id, q) => invoke('share:prepare', id, q),
    onProgress: (listener) => on('share:progress', listener),
    copy: (id, q) => invoke('share:copy', id, q),
    system: (id, q) => invoke('share:system', id, q),
    exportFile: (id, q) => invoke('share:export', id, q),
    toFolder: (id, q) => invoke('share:toFolder', id, q),
    chooseFolder: () => invoke('share:chooseFolder'),
    startDrag: (id, q) => send('share:drag', id, q),
  },
  media: {
    onTranscription: (listener) => on('transcription:status', listener),
    onMontageProgress: (listener) => on('montage:progress', listener),
    exportSrt: (id) => invoke('captions:exportSrt', id),
  },
  onNavigate: (listener) => on('app:navigate', listener),
  app: {
    onSettings: (listener) => on('settings:changed', listener),
    onUpdate: (listener) => on('updates:status', listener),
  },
  shot: {
    take: () => invoke('shot:take'),
    pending: () => invoke('shot:pending'),
    select: (zone) => invoke('shot:select', zone),
    cancel: () => invoke('shot:cancel'),
    copyImage: (png) => invoke('shot:copyImage', png),
    exportPng: (id, png) => invoke('shot:exportPng', id, png),
  },
  window: {
    openRoute: (route) => invoke('window:openRoute', route),
    openLauncher: () => invoke('window:openLauncher'),
    openLibrary: () => invoke('window:openLibrary'),
    fit: (size) => invoke('window:fit', size),
    moveBy: (dx, dy) => invoke('window:moveBy', dx, dy),
    setFullScreen: (on) => invoke('window:setFullScreen', on),
  },
  capture: {
    onCommand: (listener) => on('capture:command', listener),
    listening: () => send('capture:listening'),
    ready: () => send('capture:ready'),
    chunk: (data) => send('capture:chunk', data),
    stopped: () => send('capture:stopped'),
    failed: (message) => send('capture:failed', message),
    preview: (frame, levels, binMs) => send('capture:preview', frame, levels, binMs),
    micLevel: (level) => send('capture:micLevel', level),
  },
}

contextBridge.exposeInMainWorld('sargo', api)
