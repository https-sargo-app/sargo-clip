import type { Chapter } from './chapters'

/**
 * Bibliothèque locale (décision du 2 déc. 2026 : application 100 % locale, sans serveur).
 * Les vidéos restent sur l'ordinateur ; ces types décrivent ce que voient les fenêtres.
 */

/** Onglets de la bibliothèque et de l'écran 15. */
export type VideoState = 'active' | 'archived' | 'trashed'

export interface VideoDto {
  id: string
  title: string
  fileName: string
  durationMs: number
  sizeBytes: number
  width: number | null
  height: number | null
  folderId: string | null
  createdAt: string
  updatedAt: string
  archivedAt: string | null
  trashedAt: string | null
  /** Lecture via le protocole interne `sargo-media://` (requêtes partielles prises en charge). */
  videoUrl: string
  thumbnailUrl: string | null
  /** Sous-titres disponibles (badge CC). */
  hasCaptions: boolean
  /** Vidéo montée (écran 5) : « Revenir à l'original » est possible. */
  edited: boolean
  /** Chapitres (lot 8), en temps de la vidéo d'origine (voir `shared/chapters.ts`). */
  chapters: Chapter[]
  /** Tags (lot 8), sans « # ». */
  tags: string[]
}

export interface VideoListQuery {
  state?: VideoState
  folderId?: string
  q?: string
  /** Vidéos portant ce tag. */
  tag?: string
}

export interface UpdateVideoBody {
  title?: string
  folderId?: string | null
  chapters?: Chapter[]
  tags?: string[]
}

export interface TagDto {
  tag: string
  videoCount: number
}

export interface FolderDto {
  id: string
  name: string
  videoCount: number
  createdAt: string
}

export interface HistoryEntryDto {
  video: VideoDto
  positionMs: number
  watchedAt: string
}

export interface WatchLaterEntryDto {
  video: VideoDto
  addedAt: string
}

export interface ImportResult {
  imported: number
  /** Fichiers refusés (format non pris en charge ou illisible). */
  rejected: string[]
}

/** Formats acceptés à l'import (lisibles par Chromium). */
export const IMPORT_TYPES: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.m4v': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
}
