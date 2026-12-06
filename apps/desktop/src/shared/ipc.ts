/**
 * Contrat IPC typé entre `main` et les fenêtres (exposé par `preload` via contextBridge).
 * Chaque canal est déclaré ici une seule fois.
 */
import type { CompositionLayout } from './composition'
import type { ApiOperation, ApiOperations, ApiResult } from './api-ops'
import type { ImportResult } from './library'
import type { TranscriptionStatus } from './transcript'
import type { ShareFile, ShareFormat, ShareInfo, ShareResult } from './share'
import type { PermissionKind, PermissionMap, PermissionStatus } from './permissions'
import type { BackdropFill } from './backdrop'
import type { BubbleBackground } from './bubble'
import type { SpeakerNotes } from './notes'
import type { SystemCapabilities } from './system'
import type {
  CaptureSource,
  LocalRecording,
  RecorderState,
  RecordingMode,
  RecordingSetup,
  RecordingZone,
} from './recorder'
import type { Shortcut } from './shortcuts'
import type { AppSettings, UpdateState } from './settings'
import type { ZoneRect } from './capture'
import type { BlurZone } from './blur'
import type { DrawState, Stroke } from './drawing'

/** Aperçu du dialogue « Rogner » : image en cours et niveaux du son de la prise. */
/** Fenêtre que l'on peut choisir en la survolant : cadre en coordonnées de l'écran (DIP). */
export interface PickableWindow {
  id: string
  label: string
  bounds: { x: number; y: number; width: number; height: number }
}

export interface TrimPreview {
  /** Image JPEG (data URL) ; null si indisponible. */
  frame: string | null
  /** Niveaux (0–1), un par `binMs` de temps enregistré. */
  levels: number[]
  binMs: number
}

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
  | {
      type: 'prepare'
      setup: RecordingSetup
      sourceId: string | null
      /** Hauteur maximale de l'image (qualité choisie dans les Réglages). */
      maxHeight?: number
      /** Mise en page initiale de la composition (bulle caméra). */
      layout?: CompositionLayout
      /** Enregistrer aussi le son de l'ordinateur (mélangé au micro). */
      systemAudio?: boolean
      /** Surligner les clics : l'image est alors composée. */
      clicks?: boolean
      /** Dessin à l'écran possible : l'image est composée pour y ajouter les tracés. */
      drawing?: boolean
    }
  | { type: 'layout'; layout: CompositionLayout }
  /** Clic de souris, en fractions de la zone filmée. */
  | { type: 'click'; x: number; y: number }
  /** Autre caméra pour la bulle, en cours d'enregistrement. */
  | { type: 'camera'; cameraId: string | null }
  | { type: 'start' }
  /** Aperçu du dialogue « Rogner » (réponse : `capture:preview`). */
  | { type: 'preview' }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'stop' }
  | { type: 'discard' }

/** Canaux requête/réponse (`ipcRenderer.invoke` → `ipcMain.handle`). */
export interface IpcInvokeContract {
  'app:info': { args: []; result: AppInfo }
  /** Fonctions proposées sur ce système (son de l'ordinateur, clics, icônes du bureau). */
  'app:capabilities': { args: []; result: SystemCapabilities }
  'recorder:getState': { args: []; result: RecorderState }
  'recorder:start': { args: [setup: RecordingSetup]; result: void }
  'recorder:command': { args: [command: RecorderCommand]; result: void }
  /** Lot 8 : repère à l'instant présent ; numéro du repère, null hors enregistrement. */
  'recorder:marker': { args: []; result: number | null }
  /** « Masquer la caméra » : la bulle n'est plus dans la vidéo. */
  'recorder:setBubbleHidden': { args: [hidden: boolean]; result: void }
  /** Autre caméra pour la bulle (aussi pendant l'enregistrement). */
  'recorder:setCamera': { args: [cameraId: string | null]; result: void }
  /** Réglages de la bulle : importer une image de fond (null : annulé). */
  'trim:open': { args: []; result: void }
  'trim:close': { args: []; result: void }
  'trim:apply': { args: [ms: number]; result: void }
  'trim:undo': { args: []; result: void }
  'trim:preview': { args: []; result: TrimPreview }
  'draw:toggle': { args: [on?: boolean]; result: boolean }
  'draw:get': { args: []; result: DrawState }
  'draw:set': { args: [patch: Partial<Pick<DrawState, 'tool' | 'color'>>]; result: void }
  'draw:strokes': { args: [strokes: Stroke[]]; result: void }
  'blur:get': { args: []; result: BlurZone[] }
  'blur:pick': { args: []; result: void }
  'blur:select': { args: [rects: ZoneRect[] | null]; result: void }
  'blur:clear': { args: []; result: void }
  'bubble:pickImage': { args: []; result: BubbleBackground | null }
  /** Aperçu du mode Caméra seule : plein écran ou non (renvoie l'état obtenu). */
  'cameraStage:fullscreen': { args: [full: boolean]; result: boolean }
  'windowPick:start': { args: []; result: boolean }
  'windowPick:list': { args: []; result: PickableWindow[] }
  'windowPick:select': { args: [id: string | null]; result: void }
  /** Fenêtre choisie, pour son repère à l'écran (null : aucune). */
  'windowPick:marked': { args: []; result: PickableWindow | null }
  /** Contenu d'une image de fond, de la bulle ou du cadre (null : introuvable). */
  'bubble:image': { args: [file: string]; result: ArrayBuffer | null }
  /** Fond derrière la fenêtre ou la zone : importer une image (null : annulé). */
  'backdrop:pickImage': { args: []; result: BackdropFill | null }
  'notes:get': { args: []; result: SpeakerNotes }
  'notes:set': { args: [notes: SpeakerNotes]; result: void }
  /** Ouvre ou ferme la fenêtre des notes (sans argument : bascule) ; renvoie son état. */
  'notes:toggle': { args: [open?: boolean]; result: boolean }
  'notes:isOpen': { args: []; result: boolean }
  /** Écrans et fenêtres ; vignettes (320×180) seulement si demandées (plus lent). */
  'sources:list': { args: [thumbnails?: boolean]; result: CaptureSource[] }
  'permissions:get': { args: []; result: PermissionMap }
  'permissions:request': { args: [kind: PermissionKind]; result: PermissionStatus }
  'permissions:openSettings': { args: [kind: PermissionKind]; result: void }
  'setup:get': { args: []; result: RecordingSetup }
  /** Mémorise les réglages de la barre (raccourcis et prochaine ouverture). */
  'setup:set': { args: [setup: RecordingSetup]; result: void }
  /** Barre de lancement : choisir une zone de l'écran (null : annulé). */
  'zone:pick': { args: []; result: RecordingZone | null }
  /** Fenêtre de choix de zone : zone retenue, en pixels de la fenêtre (null : annulé). */
  'zone:select': { args: [rect: ZoneRect | null]; result: void }
  /** Ferme la barre de lancement. */
  'launcher:hide': { args: []; result: void }
  'recordings:list': { args: []; result: LocalRecording[] }
  'recordings:open': { args: [id: string]; result: void }
  'recordings:reveal': { args: [id: string]; result: void }
  'window:openLibrary': { args: []; result: void }
  /** Ajuste la taille de la fenêtre appelante à son contenu. */
  'window:fit': { args: [size: ContentSize]; result: void }
  /** Appel de l'API par le processus principal (qui détient la session). */
  'api:call': { args: [op: ApiOperation, args: unknown[]]; result: ApiResult<unknown> }
  /** « Importer une vidéo » : sélecteur de fichiers du système. */
  'library:pick': { args: []; result: ImportResult }
  /** Partage local (étape 3). */
  'share:info': { args: [videoId: string]; result: ShareInfo }
  /** Prépare le fichier (720p : conversion, avec événements « share:progress »). */
  'share:prepare': { args: [videoId: string, format: ShareFormat]; result: ShareFile }
  'share:copy': { args: [videoId: string, format: ShareFormat]; result: ShareResult }
  /** Feuille de partage de macOS (AirDrop, Mail…) ; ailleurs, affiche le fichier dans l'explorateur. */
  'share:system': { args: [videoId: string, format: ShareFormat]; result: ShareResult }
  'share:export': { args: [videoId: string, format: ShareFormat]; result: ShareResult }
  'share:toFolder': { args: [videoId: string, format: ShareFormat]; result: ShareResult }
  'share:chooseFolder': { args: []; result: string | null }
  /** Écran 4 : « Exporter .srt » (boîte d'enregistrement du système). */
  'captions:exportSrt': { args: [videoId: string]; result: ShareResult }
  /** Ouvre la fenêtre principale sur une route (`/video/…`, `/bibliotheque`…). */
  'window:openRoute': { args: [route: string]; result: void }
  /** Ouvre le lanceur (bouton « Enregistrer une vidéo »). */
  'window:openLauncher': { args: []; result: void }
  /** Déplace la fenêtre appelante (glisser la bulle caméra). */
  'window:moveBy': { args: [dx: number, dy: number]; result: void }
  /** Plein écran de la fenêtre principale (« Commenter en vidéo » d'une capture). */
  'window:setFullScreen': { args: [on: boolean]; result: void }
  /** Nouvelle capture d'écran : image figée de l'écran puis choix de la zone. */
  'shot:take': { args: []; result: void }
  /** Image figée affichée par la fenêtre de sélection de zone. */
  'shot:pending': { args: []; result: { url: string; width: number; height: number } | null }
  /** Zone choisie (null : tout l'écran) ; la capture s'ouvre dans l'éditeur. */
  'shot:select': { args: [zone: ZoneRect | null]; result: void }
  'shot:cancel': { args: []; result: void }
  /** Image annotée (PNG) copiée dans le presse-papiers. */
  'shot:copyImage': { args: [png: ArrayBuffer]; result: void }
  /** « Télécharger .png » : boîte d'enregistrement du système. */
  'shot:exportPng': { args: [captureId: string, png: ArrayBuffer]; result: ShareResult }
}

/** Messages sans réponse des fenêtres vers `main` (`ipcRenderer.send`). */
export interface IpcSendContract {
  /** Début d'un glisser-déposer de la vidéo hors de l'application. */
  'share:drag': [videoId: string, format: ShareFormat]
  /** La fenêtre de capture écoute les ordres (ceux envoyés avant lui sont mis en attente). */
  'capture:listening': []
  'capture:ready': []
  'capture:chunk': [data: ArrayBuffer]
  'capture:stopped': []
  'capture:failed': [message: string]
  'capture:preview': [frame: ArrayBuffer | null, levels: number[], binMs: number]
  /** Niveau du micro (lot 10), relayé à la barre de contrôle. */
  'capture:micLevel': [level: number]
}

/** Événements de `main` vers les fenêtres (`webContents.send`). */
export interface IpcEventContract {
  'recorder:state': [state: RecorderState]
  /** Repère ajouté (numéro) : confirmation dans la barre. */
  'recorder:markerAdded': [count: number]
  /** Niveau du micro (0–1) toutes les 200 ms pendant l'enregistrement : vu-mètre de la barre. */
  'recorder:micLevel': [level: number]
  /** Réglages de la barre changés hors de la barre (raccourci de mode). */
  'setup:changed': [setup: RecordingSetup]
  'capture:command': [command: CaptureCommand]
  /** La bibliothèque a changé (ajout, renommage, corbeille…) : les listes se rechargent. */
  'library:changed': []
  'share:progress': [videoId: string, format: ShareFormat, ratio: number]
  'app:navigate': [route: string]
  'transcription:status': [status: TranscriptionStatus]
  /** Avancement du rendu d'un montage (null : terminé). */
  'montage:progress': [videoId: string, ratio: number | null]
  'settings:changed': [settings: AppSettings]
  /** Fenêtre des notes ouverte ou fermée. */
  'notes:visible': [open: boolean]
  'draw:state': [state: DrawState]
  'blur:changed': [zones: BlurZone[]]
  'updates:status': [state: UpdateState]
}

export type IpcChannel = keyof IpcInvokeContract
export type IpcSendChannel = keyof IpcSendContract
export type IpcEventChannel = keyof IpcEventContract

export interface ContentSize {
  width?: number
  height: number
}

type Unsubscribe = () => void

/** API exposée aux fenêtres sous `window.sargo`. */
export interface SargoApi {
  platform: string
  /** Langue de l'interface choisie par le processus principal (« fr », « pt-BR »…). */
  locale: string
  shortcuts: {
    record: Shortcut
    capture: Shortcut
    marker: Shortcut
    modes: ReadonlyArray<Shortcut & { mode: RecordingMode }>
  }
  getAppInfo(): Promise<AppInfo>
  getCapabilities(): Promise<SystemCapabilities>
  recorder: {
    getState(): Promise<RecorderState>
    onState(listener: (state: RecorderState) => void): Unsubscribe
    start(setup: RecordingSetup): Promise<void>
    command(command: RecorderCommand): Promise<void>
    /** « Ajouter un repère » (lot 8). */
    marker(): Promise<number | null>
    onMarker(listener: (count: number) => void): Unsubscribe
    /** Lot 10 : niveau du micro pendant l'enregistrement (barre de contrôle). */
    onMicLevel(listener: (level: number) => void): Unsubscribe
    setBubbleHidden(hidden: boolean): Promise<void>
    setCamera(cameraId: string | null): Promise<void>
  }
  /** « Revenir en arrière et rogner » (écran 2). */
  trim: {
    open(): Promise<void>
    close(): Promise<void>
    apply(ms: number): Promise<void>
    undo(): Promise<void>
    preview(): Promise<TrimPreview>
  }
  /** « Dessiner à l'écran » (écran 2). */
  draw: {
    toggle(on?: boolean): Promise<boolean>
    get(): Promise<DrawState>
    set(patch: Partial<Pick<DrawState, 'tool' | 'color'>>): Promise<void>
    /** Tracés du calque (pixels de la fenêtre), transmis au compositeur. */
    strokes(strokes: Stroke[]): Promise<void>
    onState(listener: (state: DrawState) => void): Unsubscribe
  }
  /** Zones floutées (écran 2, « Flou »). */
  blur: {
    get(): Promise<BlurZone[]>
    pick(): Promise<void>
    select(rects: ZoneRect[] | null): Promise<void>
    clear(): Promise<void>
    onChange(listener: (zones: BlurZone[]) => void): Unsubscribe
  }
  bubble: {
    pickImage(): Promise<BubbleBackground | null>
    image(file: string): Promise<ArrayBuffer | null>
  }
  backdrop: { pickImage(): Promise<BackdropFill | null> }
  /** Grand aperçu du mode Caméra seule. */
  cameraStage: { setFullscreen(full: boolean): Promise<boolean> }
  /** Choix de la fenêtre à enregistrer en la survolant (lot Studio). */
  windowPick: {
    /** Ouvre le calque de choix ; false : liste des fenêtres indisponible (vignettes). */
    start(): Promise<boolean>
    list(): Promise<PickableWindow[]>
    select(id: string | null): Promise<void>
    marked(): Promise<PickableWindow | null>
  }
  notes: {
    get(): Promise<SpeakerNotes>
    set(notes: SpeakerNotes): Promise<void>
    toggle(open?: boolean): Promise<boolean>
    isOpen(): Promise<boolean>
    onVisible(listener: (open: boolean) => void): Unsubscribe
  }
  sources: { list(thumbnails?: boolean): Promise<CaptureSource[]> }
  permissions: {
    get(): Promise<PermissionMap>
    request(kind: PermissionKind): Promise<PermissionStatus>
    openSettings(kind: PermissionKind): Promise<void>
  }
  setup: {
    get(): Promise<RecordingSetup>
    set(setup: RecordingSetup): Promise<void>
    onChange(listener: (setup: RecordingSetup) => void): Unsubscribe
  }
  zone: {
    pick(): Promise<RecordingZone | null>
    select(rect: ZoneRect | null): Promise<void>
  }
  launcher: { hide(): Promise<void> }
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
  library: {
    onChange(listener: () => void): Unsubscribe
    /** Fichiers déposés sur la page (glisser-déposer). */
    importFiles(files: File[]): Promise<ImportResult>
    pick(): Promise<ImportResult>
  }
  share: {
    info(videoId: string): Promise<ShareInfo>
    prepare(videoId: string, format: ShareFormat): Promise<ShareFile>
    onProgress(listener: (videoId: string, format: ShareFormat, ratio: number) => void): Unsubscribe
    copy(videoId: string, format: ShareFormat): Promise<ShareResult>
    system(videoId: string, format: ShareFormat): Promise<ShareResult>
    exportFile(videoId: string, format: ShareFormat): Promise<ShareResult>
    toFolder(videoId: string, format: ShareFormat): Promise<ShareResult>
    chooseFolder(): Promise<string | null>
    startDrag(videoId: string, format: ShareFormat): void
  }
  media: {
    onTranscription(listener: (status: TranscriptionStatus) => void): Unsubscribe
    onMontageProgress(listener: (videoId: string, ratio: number | null) => void): Unsubscribe
    exportSrt(videoId: string): Promise<ShareResult>
  }
  onNavigate(listener: (route: string) => void): Unsubscribe
  app: {
    onSettings(listener: (settings: AppSettings) => void): Unsubscribe
    onUpdate(listener: (state: UpdateState) => void): Unsubscribe
  }
  shot: {
    take(): Promise<void>
    pending(): Promise<{ url: string; width: number; height: number } | null>
    select(zone: ZoneRect | null): Promise<void>
    cancel(): Promise<void>
    copyImage(png: ArrayBuffer): Promise<void>
    exportPng(captureId: string, png: ArrayBuffer): Promise<ShareResult>
  }
  window: {
    openRoute(route: string): Promise<void>
    openLauncher(): Promise<void>
    openLibrary(): Promise<void>
    fit(size: ContentSize): Promise<void>
    moveBy(dx: number, dy: number): Promise<void>
    setFullScreen(on: boolean): Promise<void>
  }
  /** Réservé à la fenêtre de capture (le processus principal vérifie l'expéditeur). */
  capture: {
    onCommand(listener: (command: CaptureCommand) => void): Unsubscribe
    listening(): void
    ready(): void
    chunk(data: ArrayBuffer): void
    stopped(): void
    failed(message: string): void
    preview(frame: ArrayBuffer | null, levels: number[], binMs: number): void
    micLevel(level: number): void
  }
}
