/**
 * Opérations de l'API accessibles aux fenêtres. Le processus principal détient le jeton
 * de session et appelle le serveur ; les fenêtres n'ont jamais accès au jeton.
 */
import type {
  CreateFolderBody,
  CreateSpaceBody,
  FolderDto,
  HistoryEntryDto,
  LoginBody,
  MeDto,
  PlaybackDto,
  RegisterBody,
  SpaceDetailDto,
  SpaceDto,
  UpdateVideoBody,
  VideoDto,
  VideoListQuery,
  WatchLaterEntryDto,
} from '@sargo/api'

export type VideoAction = 'archive' | 'unarchive' | 'trash' | 'restore'

export interface ApiOperations {
  'auth.register': { args: [body: RegisterBody]; result: MeDto }
  'auth.login': { args: [body: LoginBody]; result: MeDto }
  'auth.logout': { args: []; result: void }
  /** Compte connecté, ou null. */
  'me.get': { args: []; result: MeDto | null }
  'videos.list': { args: [workspaceId: string, query: VideoListQuery]; result: VideoDto[] }
  'videos.get': { args: [id: string]; result: VideoDto }
  /** Accueil : vidéos récentes visibles dans l'espace de travail. */
  'videos.feed': { args: [workspaceId: string]; result: VideoDto[] }
  'videos.update': { args: [id: string, body: UpdateVideoBody]; result: VideoDto }
  'videos.action': { args: [id: string, action: VideoAction]; result: VideoDto }
  'videos.delete': { args: [id: string]; result: void }
  'videos.duplicate': { args: [id: string]; result: VideoDto }
  'videos.playback': { args: [id: string]; result: PlaybackDto }
  'videos.progress': { args: [id: string, positionMs: number]; result: void }
  'folders.list': { args: [workspaceId: string]; result: FolderDto[] }
  'folders.create': { args: [workspaceId: string, body: CreateFolderBody]; result: FolderDto }
  'folders.rename': { args: [id: string, name: string]; result: FolderDto }
  'folders.delete': { args: [id: string]; result: void }
  'spaces.list': { args: [workspaceId: string]; result: SpaceDto[] }
  'spaces.get': { args: [id: string]; result: SpaceDetailDto }
  'spaces.create': { args: [workspaceId: string, body: CreateSpaceBody]; result: SpaceDto }
  'spaces.join': { args: [id: string]; result: SpaceDto }
  'spaces.leave': { args: [id: string]; result: SpaceDto }
  'spaces.shareVideo': { args: [spaceId: string, videoId: string]; result: SpaceDto }
  'spaces.unshareVideo': { args: [spaceId: string, videoId: string]; result: void }
  'history.list': { args: []; result: HistoryEntryDto[] }
  'history.remove': { args: [videoId: string]; result: void }
  'history.clear': { args: []; result: void }
  'watchLater.list': { args: []; result: WatchLaterEntryDto[] }
  'watchLater.add': { args: [videoId: string]; result: void }
  'watchLater.remove': { args: [videoId: string]; result: void }
}

export type ApiOperation = keyof ApiOperations

/** Erreur transmise aux fenêtres (message prêt à afficher). */
export interface ApiFailure {
  status: number
  code: string
  message: string
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiFailure }

/** État d'un envoi de vidéo vers le serveur. */
export interface UploadState {
  recordingId: string
  videoId: string | null
  title: string
  totalBytes: number
  sentBytes: number
  status: 'queued' | 'uploading' | 'waiting' | 'done' | 'error'
  error: string | null
}
