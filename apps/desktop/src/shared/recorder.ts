/**
 * Enregistrement : types partagés et machine à états pure (sans effet de bord).
 * Le processus principal détient l'état ; les fenêtres le reçoivent par IPC.
 */

import { cutMs, cutsOf, type Trim } from './trim'

/**
 * Modes de la barre de lancement : écran entier, une fenêtre, une zone de l'écran,
 * ou la caméra seule (plein cadre).
 */
export type RecordingMode = 'screen' | 'window' | 'zone' | 'cam'
export const RECORDING_MODES: readonly RecordingMode[] = ['screen', 'window', 'zone', 'cam']

export const COUNTDOWN_SECONDS = 3

/** Zone de l'écran à enregistrer, en pixels d'écran (DIP, coordonnées globales). */
export interface RecordingZone {
  displayId: number
  rect: { x: number; y: number; width: number; height: number }
}

/** Plus petite zone enregistrable (côté, en pixels d'écran). */
export const MIN_ZONE_PX = 64

export interface RecordingSetup {
  mode: RecordingMode
  /** Bulle caméra incrustée (modes écran, fenêtre, zone). */
  camera: boolean
  /** Écran (mode écran) ou fenêtre (mode fenêtre) choisis ; null = écran principal. */
  sourceId: string | null
  /** Caméra (`deviceId`) ; null = caméra par défaut. */
  cameraId: string | null
  /** Micro (`deviceId`) ; null = micro par défaut ; 'none' = sans micro. */
  micId: string | null
  noiseSuppression: boolean
  /** Zone choisie (mode zone). */
  zone: RecordingZone | null
}

export const DEFAULT_SETUP: RecordingSetup = {
  mode: 'screen',
  camera: true,
  sourceId: null,
  cameraId: null,
  micId: null,
  noiseSuppression: true,
  zone: null,
}

type ModeOf = Pick<RecordingSetup, 'mode'>
type CameraOf = Pick<RecordingSetup, 'mode' | 'camera'>

export const needsScreen = (setup: ModeOf) => setup.mode !== 'cam'
export const needsCamera = (setup: CameraOf) => setup.mode === 'cam' || setup.camera
/** L'image est composée (bulle incrustée ou zone recadrée) plutôt qu'enregistrée brute. */
export const needsComposition = (setup: CameraOf) =>
  setup.mode !== 'cam' && (setup.camera || setup.mode === 'zone')

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null
const nullableString = (x: unknown): x is string | null => x === null || typeof x === 'string'
const finite = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x)

function parseZone(v: unknown): RecordingZone | null {
  if (!isObj(v) || !finite(v['displayId']) || !isObj(v['rect'])) return null
  const r = v['rect']
  if (![r['x'], r['y'], r['width'], r['height']].every(finite)) return null
  const rect = {
    x: r['x'] as number,
    y: r['y'] as number,
    width: r['width'] as number,
    height: r['height'] as number,
  }
  if (rect.width < MIN_ZONE_PX || rect.height < MIN_ZONE_PX) return null
  return { displayId: v['displayId'], rect }
}

/**
 * Réglages du lanceur relus depuis le disque, avec reprise du format d'avant la barre
 * flottante (`both` = écran + caméra, `screen` = écran sans caméra, `cam` = caméra seule).
 * Null si les données sont inutilisables.
 */
export function parseRecordingSetup(v: unknown): RecordingSetup | null {
  if (!isObj(v)) return null
  if (!nullableString(v['sourceId']) || !nullableString(v['cameraId'])) return null
  if (!nullableString(v['micId']) || typeof v['noiseSuppression'] !== 'boolean') return null
  const raw = v['mode']
  let mode: RecordingMode
  let camera: boolean
  if (raw === 'both') [mode, camera] = ['screen', true]
  else if (raw === 'screen' && typeof v['camera'] !== 'boolean') [mode, camera] = ['screen', false]
  else if (RECORDING_MODES.includes(raw as RecordingMode)) {
    mode = raw as RecordingMode
    camera = typeof v['camera'] === 'boolean' ? v['camera'] : true
  } else return null
  const zone = parseZone(v['zone'])
  return {
    mode: mode === 'zone' && !zone ? 'screen' : mode,
    camera,
    sourceId: v['sourceId'],
    cameraId: v['cameraId'],
    micId: v['micId'],
    noiseSuppression: v['noiseSuppression'],
    zone,
  }
}

export type RecorderPhase =
  'idle' | 'countdown' | 'recording' | 'paused' | 'finishing' | 'processing' | 'done' | 'error'

export interface RecordingResult {
  id: string
  filePath: string
  fileName: string
  durationMs: number
  createdAt?: string
}

export interface RecorderState {
  phase: RecorderPhase
  setup: RecordingSetup | null
  /** Secondes restantes et pause du compte à rebours. */
  countdown: { remaining: number; paused: boolean }
  /** Flux de capture prêts (acquis pendant le compte à rebours). */
  captureReady: boolean
  /** Durée enregistrée avant la dernière reprise, et instant de cette reprise. */
  timing: { accumulatedMs: number; resumedAt: number | null }
  /** « Masquer la caméra » : la bulle est réduite et absente de la vidéo. */
  bubbleHidden: boolean
  /** Fins de prise rognées (récupérables jusqu'à l'arrêt), dans l'ordre. */
  trims: Trim[]
  /** Avancement de la conversion MP4, de 0 à 1. */
  progress: number
  result: RecordingResult | null
  error: string | null
}

export const initialRecorderState: RecorderState = {
  phase: 'idle',
  setup: null,
  countdown: { remaining: COUNTDOWN_SECONDS, paused: false },
  captureReady: false,
  timing: { accumulatedMs: 0, resumedAt: null },
  bubbleHidden: false,
  trims: [],
  progress: 0,
  result: null,
  error: null,
}

export type RecorderAction =
  | { type: 'start'; setup: RecordingSetup }
  | { type: 'captureReady'; now: number }
  | { type: 'tick'; now: number }
  | { type: 'skipCountdown'; now: number }
  | { type: 'toggleCountdownPause' }
  | { type: 'pause'; now: number }
  | { type: 'resume'; now: number }
  | { type: 'stop'; now: number }
  | { type: 'captureStopped' }
  | { type: 'progress'; value: number }
  | { type: 'done'; result: RecordingResult }
  | { type: 'fail'; error: string }
  | { type: 'reset' }
  | { type: 'setBubbleHidden'; hidden: boolean }
  | { type: 'setCamera'; cameraId: string | null }
  /** Rogne les `ms` dernières millisecondes gardées (enregistrement en pause). */
  | { type: 'trim'; ms: number }
  /** Rétablit le dernier passage rogné. */
  | { type: 'untrim' }

export const isRecordingPhase = (p: RecorderPhase) => p === 'recording' || p === 'paused'
export const isBusyPhase = (p: RecorderPhase) =>
  p === 'countdown' ||
  p === 'recording' ||
  p === 'paused' ||
  p === 'finishing' ||
  p === 'processing'

/** Démarre l'enregistrement quand le compte à rebours est fini et la capture prête. */
function maybeBegin(state: RecorderState, now: number): RecorderState {
  if (state.phase !== 'countdown' || state.countdown.remaining > 0 || !state.captureReady)
    return state
  return { ...state, phase: 'recording', timing: { accumulatedMs: 0, resumedAt: now } }
}

export function recorderReducer(state: RecorderState, action: RecorderAction): RecorderState {
  switch (action.type) {
    case 'start':
      if (isBusyPhase(state.phase)) return state
      return {
        ...initialRecorderState,
        phase: 'countdown',
        setup: action.setup,
      }
    case 'captureReady':
      if (state.phase !== 'countdown') return state
      return maybeBegin({ ...state, captureReady: true }, action.now)
    case 'tick': {
      if (state.phase !== 'countdown' || state.countdown.paused) return state
      const remaining = Math.max(0, state.countdown.remaining - 1)
      return maybeBegin({ ...state, countdown: { ...state.countdown, remaining } }, action.now)
    }
    case 'skipCountdown':
      if (state.phase !== 'countdown') return state
      return maybeBegin({ ...state, countdown: { remaining: 0, paused: false } }, action.now)
    case 'toggleCountdownPause':
      if (state.phase !== 'countdown' || state.countdown.remaining === 0) return state
      return { ...state, countdown: { ...state.countdown, paused: !state.countdown.paused } }
    case 'pause':
      if (state.phase !== 'recording') return state
      return { ...state, phase: 'paused', timing: settle(state.timing, action.now) }
    case 'resume':
      if (state.phase !== 'paused') return state
      return { ...state, phase: 'recording', timing: { ...state.timing, resumedAt: action.now } }
    case 'stop':
      if (!isRecordingPhase(state.phase)) return state
      return { ...state, phase: 'finishing', timing: settle(state.timing, action.now) }
    case 'captureStopped':
      if (state.phase !== 'finishing') return state
      return { ...state, phase: 'processing', progress: 0 }
    case 'progress':
      if (state.phase !== 'processing') return state
      return { ...state, progress: Math.min(1, Math.max(state.progress, action.value)) }
    case 'done':
      if (state.phase !== 'processing') return state
      return { ...state, phase: 'done', progress: 1, result: action.result }
    case 'fail':
      return { ...state, phase: 'error', error: action.error, captureReady: false }
    case 'reset':
      return initialRecorderState
    case 'setBubbleHidden':
      return { ...state, bubbleHidden: action.hidden }
    case 'trim': {
      if (state.phase !== 'paused') return state
      const ms = Math.min(Math.round(action.ms), recordedMs(state, 0))
      if (!(ms > 0)) return state
      return { ...state, trims: [...state.trims, { atMs: state.timing.accumulatedMs, ms }] }
    }
    case 'untrim':
      if (!isRecordingPhase(state.phase) || state.trims.length === 0) return state
      return { ...state, trims: state.trims.slice(0, -1) }
    case 'setCamera':
      return state.setup
        ? { ...state, setup: { ...state.setup, cameraId: action.cameraId } }
        : state
  }
}

function settle(timing: RecorderState['timing'], now: number): RecorderState['timing'] {
  if (timing.resumedAt === null) return timing
  return {
    accumulatedMs: timing.accumulatedMs + Math.max(0, now - timing.resumedAt),
    resumedAt: null,
  }
}

/** Durée enregistrée à l'instant `now` (hors pauses). */
export function elapsedMs(state: Pick<RecorderState, 'timing'>, now: number): number {
  const { accumulatedMs, resumedAt } = state.timing
  return accumulatedMs + (resumedAt === null ? 0 : Math.max(0, now - resumedAt))
}

/** Durée de la vidéo à l'instant `now` : enregistrée, moins les passages rognés. */
export function recordedMs(state: Pick<RecorderState, 'timing' | 'trims'>, now: number): number {
  return Math.max(0, elapsedMs(state, now) - cutMs(cutsOf(state.trims)))
}

/** « 0:05 », « 12:34 », « 1:02:03 » (barre de contrôle, écran 2). */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

/** Écran ou fenêtre proposés par la barre de lancement. */
export interface CaptureSource {
  id: string
  kind: 'screen' | 'window'
  /** Libellé affiché : « Plein écran · Écran intégré », « Fenêtre · Notes ». */
  label: string
  /** Nom seul, sans le préfixe du libellé : « Écran intégré », « Notes ». */
  name: string
  /** Écran sur lequel afficher les contrôles. */
  displayId: number | null
  /** Vignette (data URL PNG), seulement si elle a été demandée. */
  thumbnail?: string
}

/** Enregistrement local listé dans « Récentes ». */
export interface LocalRecording {
  id: string
  filePath: string
  fileName: string
  createdAt: string
  durationMs: number
  /** Vidéo correspondante sur le serveur, une fois l'envoi commencé. */
  videoId?: string | null
}
