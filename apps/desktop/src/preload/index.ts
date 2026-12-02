import { contextBridge, ipcRenderer } from 'electron'
import type { IpcChannel, IpcContract, SargoApi } from '../shared/ipc'

function invoke<C extends IpcChannel>(
  channel: C,
  ...args: IpcContract[C]['args']
): Promise<IpcContract[C]['result']> {
  return ipcRenderer.invoke(channel, ...args)
}

const api: SargoApi = {
  getAppInfo: () => invoke('app:info'),
}

contextBridge.exposeInMainWorld('sargo', api)
