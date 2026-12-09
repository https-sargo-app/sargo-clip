/**
 * Opérations sur la bibliothèque locale, exécutées par le processus principal
 * (seul à accéder aux fichiers). Les fenêtres les appellent par un seul canal IPC.
 */
import type {
  FolderDto,
  HistoryEntryDto,
  ImportResult,
  TagDto,
  UpdateVideoBody,
  VideoDto,
  VideoListQuery,
  WatchLaterEntryDto,
} from './library'
import type { CaptureDto, CaptureSaveBody } from './capture'
import type { CompteEtat, CompteInscription } from './compte'
import type { Click } from './zoom'
import type { AboutInfo, AppSettings, StorageInfo, UpdateState } from './settings'
import type { CaptionStyle, ClipSource, EditPlan, Track, TranscriptionStatus } from './transcript'

export type VideoAction = 'archive' | 'unarchive' | 'trash' | 'restore'

export interface LibraryOperations {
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
  /** Lot 8 : tags des vidéos actives, les plus utilisés d'abord. */
  'tags.list': { args: []; result: TagDto[] }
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

/** Sous-titres d'une vidéo (écrans 3, 4 et 5). */
export interface CaptionsDto {
  videoId: string
  title: string
  language: string
  autoLanguage: boolean
  style: CaptionStyle
  /** Pistes (`self` et clips ajoutés) ; vide tant que la vidéo n'est pas transcrite. */
  tracks: Record<string, Track>
  transcribed: boolean
  /** Montage appliqué (null : vidéo d'origine). */
  plan: EditPlan | null
  sourceDurationMs: number
  durationMs: number
  /** Fichiers sources lisibles par piste (`self` et clips ajoutés), pour l'aperçu du montage. */
  sourceUrls: Record<string, string>
}

/** Résultats de la recherche globale (écran 10). */
export interface SearchResults {
  videos: VideoHit[]
  folders: FolderDto[]
}

export interface VideoHit {
  video: VideoDto
  /** Le titre correspond. */
  inTitle: boolean
  /** Passages de la transcription (au plus 3), avec le moment où ils sont prononcés. */
  lines: { start: number; text: string; highlight: [number, number] }[]
  /** Tags qui correspondent (lot 8). */
  tags: string[]
  /** Premier chapitre dont le titre correspond, placé dans la vidéo finale (lot 8). */
  chapter: { start: number; text: string; highlight: [number, number] } | null
}

export interface MediaOperations {
  'captions.get': { args: [videoId: string]; result: CaptionsDto }
  /** Sauvegarde automatique de l'écran 4 (texte des lignes et style). */
  'captions.save': {
    args: [videoId: string, body: { tracks: Record<string, Track>; style: CaptionStyle }]
    result: void
  }
  'transcription.status': { args: []; result: TranscriptionStatus }
  /** Démarre le téléchargement du modèle (≈ 250 Mo), suivi par « transcription:status ». */
  'transcription.downloadModel': { args: []; result: void }
  'transcription.cancelDownload': { args: []; result: void }
  /** Supprime le modèle téléchargé (les sous-titres existants restent). */
  'transcription.removeModel': { args: []; result: void }
  /** Transcrit la vidéo ; `language` null : langue détectée automatiquement. */
  'transcription.start': { args: [videoId: string, language: string | null]; result: void }
  'transcription.cancel': { args: [videoId: string]; result: void }
  /** Volume crête de la vidéo en `buckets` tranches (piste audio des frises). */
  'media.waveform': { args: [videoId: string, buckets: number]; result: number[] }
  'montage.addClip': {
    args: [videoId: string, otherId: string]
    result: { track: string; source: ClipSource; data: Track; url: string }
  }
  /** Applique le montage (rendu ffmpeg, avec événements « montage:progress »). */
  'montage.apply': { args: [videoId: string, plan: EditPlan]; result: VideoDto }
  'montage.revert': { args: [videoId: string]; result: VideoDto }
  /** Clics notés à l'enregistrement (lot 7), pour proposer les zooms. */
  'montage.clicks': { args: [videoId: string]; result: { clicks: Click[]; reviewed: boolean } }
  /** Recherche dans les titres, les dossiers et les transcriptions. */
  'search.query': { args: [query: string]; result: SearchResults }
}

/** Réglages, À propos et mises à jour (écran 9). */
export interface AppOperations {
  'settings.get': { args: []; result: AppSettings }
  /** Enregistre les champs fournis ; les valeurs invalides sont ignorées. */
  'settings.update': { args: [patch: Partial<AppSettings>]; result: AppSettings }
  'app.about': { args: []; result: AboutInfo }
  'app.storage': { args: []; result: StorageInfo }
  'app.openVideosFolder': { args: []; result: void }
  'app.openLicenses': { args: []; result: void }
  /** Ouvre le dépôt du code source dans le navigateur. */
  'app.openSource': { args: []; result: void }
  /** Copie un texte dans le presse-papiers (fiable même si la fenêtre n'a pas le focus). */
  'app.copyText': { args: [text: string]; result: void }
  /** Redémarre l'application (nouvelle langue de l'interface). */
  'app.relaunch': { args: []; result: void }
  'updates.status': { args: []; result: UpdateState }
  'updates.check': { args: []; result: UpdateState }
  /** Redémarre l'application pour installer la mise à jour téléchargée. */
  'updates.install': { args: []; result: void }
}

/** Captures d'écran annotées (écran 13). */
export interface CaptureOperations {
  'captures.list': { args: []; result: CaptureDto[] }
  'captures.get': { args: [id: string]; result: CaptureDto }
  /** Titre, annotations et aperçu annoté (miniature). */
  'captures.save': { args: [id: string, body: CaptureSaveBody]; result: CaptureDto }
  /** Envoie l'image à la corbeille du système. */
  'captures.delete': { args: [id: string]; result: void }
  'captures.reveal': { args: [id: string]; result: void }
  /** Image d'origine (PNG), pour composer l'image annotée dans la fenêtre. */
  'captures.image': { args: [id: string]; result: ArrayBuffer }
}

/** Compte demandé après les deux premières vidéos (décision du 7 déc. 2026). */
export interface CompteOperations {
  'compte.etat': { args: []; result: CompteEtat }
  /** Envoie la demande de compte : un code part à l'adresse donnée. */
  'compte.inscrire': { args: [demande: CompteInscription]; result: CompteEtat }
  /** Renvoie le code à l'adresse déjà demandée (y compris après une relance de l'application). */
  'compte.renvoyer': { args: []; result: CompteEtat }
  /** Envoie le code reçu par e-mail ; le compte est activé s'il est bon. */
  'compte.verifier': { args: [code: string]; result: CompteEtat }
  /** « Modifier l'adresse » : oublie la demande en cours. */
  'compte.annulerDemande': { args: []; result: CompteEtat }
}

export type ApiOperations = LibraryOperations &
  MediaOperations &
  AppOperations &
  CaptureOperations &
  CompteOperations

export type ApiOperation = keyof ApiOperations

/** Erreur transmise aux fenêtres (message prêt à afficher). */
export interface ApiFailure {
  status: number
  code: string
  message: string
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiFailure }
