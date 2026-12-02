/**
 * Contrat IPC typé entre `main` et les fenêtres (exposé par `preload` via contextBridge).
 * Chaque canal est déclaré ici une seule fois.
 */
import type { MeDto } from '@sargo/api'
import type { ApiOperation, ApiOperations, ApiResult, UploadState } from './api-ops'
import type { PermissionKind, PermissionMap, PermissionStatus } from './permissions'
import type {
  BubbleSize,
  CaptureSource,
  LocalRecording,
  RecorderState,
  RecordingSetup,
} from './recorder'
import type { Shortcut } from './shortcuts'

export interface AppInfo {
  name: string
  version: string
  platform: 'win32' | 'darwin' | 'linux' | string
}

/** Commandes de l'utilisateur pendant un enregistrement. */
export type RecorderCommand =
  | 'skipCountdown'
  | 'toggleCountdownPause'
  | 'pause'
  | 'resume'
  | 'stop'
  /** Écran 2 : « Recommencer » — supprime la prise et rouvre le lanceur. */
  | 'restart'
  /** Écran 2 : « Annuler et supprimer ». */
  | 'cancel'
  /** Ferme la fenêtre « Vidéo prête » ou le message d'erreur. */
  | 'dismiss'

/** Ordres envoyés à la fenêtre de capture (cachée), qui détient les flux et le MediaRecorder. */
export type CaptureCommand =
  | { type: 'prepare'; setup: RecordingSetup; sourceId: string | null }
  | { type: 'start' }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'stop' }
  | { type: 'discard' }

/** Canaux requête/réponse (`ipcRenderer.invoke` → `ipcMain.handle`). */
export interface IpcInvokeContract {
  'app:info': { args: []; result: AppInfo }
  'recorder:getState': { args: []; result: RecorderState }
  'recorder:start': { args: [setup: RecordingSetup]; result: void }
  'recorder:command': { args: [command: RecorderCommand]; result: void }
  'recorder:setBubbleSize': { args: [size: BubbleSize]; result: void }
  'sources:list': { args: []; result: CaptureSource[] }
  'permissions:get': { args: []; result: PermissionMap }
  'permissions:request': { args: [kind: PermissionKind]; result: PermissionStatus }
  'permissions:openSettings': { args: [kind: PermissionKind]; result: void }
  'setup:get': { args: []; result: RecordingSetup }
  'recordings:list': { args: []; result: LocalRecording[] }
  'recordings:open': { args: [id: string]; result: void }
  'recordings:reveal': { args: [id: string]; result: void }
  'window:openLibrary': { args: []; result: void }
  /** Ajuste la taille de la fenêtre appelante à son contenu. */
  'window:fit': { args: [size: ContentSize]; result: void }
  /** Appel de l'API par le processus principal (qui détient la session). */
  'api:call': { args: [op: ApiOperation, args: unknown[]]; result: ApiResult<unknown> }
  'uploads:list': { args: []; result: UploadState[] }
  'uploads:retry': { args: [recordingId: string]; result: void }
  /** Importe des fichiers vidéo (chemins absolus), éventuellement dans un espace. */
  'uploads:import': { args: [paths: string[], spaceId: string | null]; result: ImportResult }
  /** Ouvre le sélecteur de fichiers du système puis importe. */
  'uploads:pick': { args: [spaceId: string | null]; result: ImportResult }
  /** Ouvre la fenêtre principale sur une route (`/video/…`, `/bibliotheque`…). */
  'window:openRoute': { args: [route: string]; result: void }
  /** Ouvre le lanceur (bouton « Enregistrer une vidéo »). */
  'window:openLauncher': { args: []; result: void }
  /** Déplace la fenêtre appelante (glisser la bulle caméra). */
  'window:moveBy': { args: [dx: number, dy: number]; result: void }
}

/** Messages sans réponse des fenêtres vers `main` (`ipcRenderer.send`). */
export interface IpcSendContract {
  'capture:ready': []
  'capture:chunk': [data: ArrayBuffer]
  'capture:stopped': []
  'capture:failed': [message: string]
}

/** Événements de `main` vers les fenêtres (`webContents.send`). */
export interface IpcEventContract {
  'recorder:state': [state: RecorderState]
  'capture:command': [command: CaptureCommand]
  'auth:changed': [me: MeDto | null]
  'uploads:state': [states: UploadState[]]
  'app:navigate': [route: string]
}

export type IpcChannel = keyof IpcInvokeContract
export type IpcSendChannel = keyof IpcSendContract
export type IpcEventChannel = keyof IpcEventContract

export interface ImportResult {
  queued: number
  /** Fichiers refusés (format non pris en charge). */
  rejected: string[]
}

export interface ContentSize {
  width?: number
  height: number
}

type Unsubscribe = () => void

/** API exposée aux fenêtres sous `window.sargo`. */
export interface SargoApi {
  platform: string
  shortcuts: { record: Shortcut }
  getAppInfo(): Promise<AppInfo>
  recorder: {
    getState(): Promise<RecorderState>
    onState(listener: (state: RecorderState) => void): Unsubscribe
    start(setup: RecordingSetup): Promise<void>
    command(command: RecorderCommand): Promise<void>
    setBubbleSize(size: BubbleSize): Promise<void>
  }
  sources: { list(): Promise<CaptureSource[]> }
  permissions: {
    get(): Promise<PermissionMap>
    request(kind: PermissionKind): Promise<PermissionStatus>
    openSettings(kind: PermissionKind): Promise<void>
  }
  setup: { get(): Promise<RecordingSetup> }
  recordings: {
    list(): Promise<LocalRecording[]>
    open(id: string): Promise<void>
    reveal(id: string): Promise<void>
  }
  /** Appel brut de l'API (voir renderer/src/api.ts pour la version qui lève une erreur). */
  call<K extends ApiOperation>(
    op: K,
    ...args: ApiOperations[K]['args']
  ): Promise<ApiResult<ApiOperations[K]['result']>>
  auth: { onChange(listener: (me: MeDto | null) => void): Unsubscribe }
  uploads: {
    list(): Promise<UploadState[]>
    retry(recordingId: string): Promise<void>
    /** Fichiers déposés sur la page (glisser-déposer). */
    importFiles(files: File[], spaceId: string | null): Promise<ImportResult>
    pick(spaceId: string | null): Promise<ImportResult>
    onChange(listener: (states: UploadState[]) => void): Unsubscribe
  }
  onNavigate(listener: (route: string) => void): Unsubscribe
  window: {
    openRoute(route: string): Promise<void>
    openLauncher(): Promise<void>
    openLibrary(): Promise<void>
    fit(size: ContentSize): Promise<void>
    moveBy(dx: number, dy: number): Promise<void>
  }
  /** Réservé à la fenêtre de capture (le processus principal vérifie l'expéditeur). */
  capture: {
    onCommand(listener: (command: CaptureCommand) => void): Unsubscribe
    ready(): void
    chunk(data: ArrayBuffer): void
    stopped(): void
    failed(message: string): void
  }
}
