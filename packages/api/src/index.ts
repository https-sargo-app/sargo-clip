/**
 * Contrat de l'API REST (`/api/v1`). Types uniquement : aucun code à l'exécution.
 * Dates en ISO 8601, durées en millisecondes, tailles en octets.
 */

export type Role = 'owner' | 'admin' | 'member'
export type SpaceKind = 'open' | 'closed'
export type VideoStatus = 'uploading' | 'ready'
/** Onglets de la bibliothèque et des écrans 15. */
export type VideoState = 'active' | 'archived' | 'trashed'

export interface UserDto {
  id: string
  email: string
  firstName: string
  lastName: string
  name: string
  initials: string
}

export interface WorkspaceDto {
  id: string
  name: string
  role: Role
  memberCount: number
}

export interface MeDto {
  user: UserDto
  workspaces: WorkspaceDto[]
}

export interface RegisterBody {
  firstName: string
  lastName: string
  email: string
  password: string
}

export interface LoginBody {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  me: MeDto
}

export interface PersonDto {
  id: string
  name: string
  initials: string
}

export interface SpaceRefDto {
  id: string
  name: string
}

export interface VideoDto {
  id: string
  workspaceId: string
  title: string
  status: VideoStatus
  durationMs: number
  sizeBytes: number
  /** Octets déjà reçus par le serveur (envoi en cours). */
  receivedBytes: number
  width: number | null
  height: number | null
  owner: PersonDto
  folderId: string | null
  spaces: SpaceRefDto[]
  /** Miniature (lien signé, valable quelques heures) ou null. */
  thumbnailUrl: string | null
  createdAt: string
  updatedAt: string
  archivedAt: string | null
  trashedAt: string | null
  /** Le compte connecté peut modifier, archiver ou supprimer la vidéo. */
  canEdit: boolean
}

export interface VideoListQuery {
  state?: VideoState
  folderId?: string
  q?: string
}

export interface CreateVideoBody {
  title: string
  durationMs: number
  sizeBytes: number
  mimeType: string
  width?: number
  height?: number
  folderId?: string | null
}

export interface UploadSessionDto {
  video: VideoDto
  /** Taille des parties à envoyer (la dernière peut être plus petite). */
  partSize: number
  /** Parties déjà reçues (reprise après interruption). */
  receivedParts: number[]
}

export interface UpdateVideoBody {
  title?: string
  folderId?: string | null
}

export interface PlaybackDto {
  videoUrl: string
  thumbnailUrl: string | null
  expiresAt: string
}

export interface FolderDto {
  id: string
  name: string
  spaceId: string | null
  parentId: string | null
  videoCount: number
  createdAt: string
}

export interface CreateFolderBody {
  name: string
  spaceId?: string | null
  parentId?: string | null
}

export type SpaceMembership = 'manager' | 'member' | 'requested' | null

export interface SpaceDto {
  id: string
  name: string
  description: string
  kind: SpaceKind
  isDefault: boolean
  memberCount: number
  videoCount: number
  membership: SpaceMembership
  createdAt: string
}

export interface SpaceDetailDto {
  space: SpaceDto
  members: PersonDto[]
  folders: FolderDto[]
  videos: VideoDto[]
}

export interface CreateSpaceBody {
  name: string
  description?: string
  kind: SpaceKind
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

export interface ProgressBody {
  positionMs: number
}

/** Corps des réponses d'erreur ; `message` est prêt à afficher (français). */
export interface ApiErrorDto {
  error: string
  message: string
}
