/**
 * Opérations sur la bibliothèque locale, exécutées par le processus principal
 * (seul à accéder aux fichiers). Les fenêtres les appellent par un seul canal IPC.
 */
import type {
  FolderDto,
  HistoryEntryDto,
  ImportResult,
  UpdateVideoBody,
  VideoDto,
  VideoListQuery,
  WatchLaterEntryDto,
} from './library'

export type VideoAction = 'archive' | 'unarchive' | 'trash' | 'restore'

export interface ApiOperations {
  'videos.list': { args: [query: VideoListQuery]; result: VideoDto[] }
  /** Accueil : dernières vidéos (actives). */
  'videos.recent': { args: [limit: number]; result: VideoDto[] }
  'videos.get': { args: [id: string]; result: VideoDto }
  'videos.update': { args: [id: string, body: UpdateVideoBody]; result: VideoDto }
  'videos.action': { args: [id: string, action: VideoAction]; result: VideoDto }
  /** Suppression définitive (depuis la corbeille) : le fichier est effacé. */
  'videos.delete': { args: [id: string]; result: void }
  'videos.duplicate': { args: [id: string]; result: VideoDto }
  'videos.progress': { args: [id: string, positionMs: number]; result: void }
  /** Affiche le fichier dans l'explorateur (Finder, Explorateur Windows). */
  'videos.reveal': { args: [id: string]; result: void }
  'folders.list': { args: []; result: FolderDto[] }
  'folders.create': { args: [name: string]; result: FolderDto }
  'folders.rename': { args: [id: string, name: string]; result: FolderDto }
  'folders.delete': { args: [id: string]; result: void }
  'history.list': { args: []; result: HistoryEntryDto[] }
  'history.remove': { args: [videoId: string]; result: void }
  'history.clear': { args: []; result: void }
  'watchLater.list': { args: []; result: WatchLaterEntryDto[] }
  'watchLater.add': { args: [videoId: string]; result: void }
  'watchLater.remove': { args: [videoId: string]; result: void }
  /** Importe des fichiers vidéo (chemins absolus) : copiés dans le dossier des vidéos. */
  'library.import': { args: [paths: string[]]; result: ImportResult }
}

export type ApiOperation = keyof ApiOperations

/** Erreur transmise aux fenêtres (message prêt à afficher). */
export interface ApiFailure {
  status: number
  code: string
  message: string
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiFailure }
