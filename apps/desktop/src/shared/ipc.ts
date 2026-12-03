/**
 * Contrat IPC typé entre `main` et `renderer` (exposé par `preload` via contextBridge).
 * Chaque canal est déclaré ici une seule fois.
 */
export interface AppInfo {
  name: string
  version: string
  platform: 'win32' | 'darwin' | 'linux' | string
}

export interface IpcContract {
  'app:info': { args: []; result: AppInfo }
}

export type IpcChannel = keyof IpcContract

/** API exposée au renderer sous `window.sargo`. */
export interface SargoApi {
  getAppInfo(): Promise<AppInfo>
}
