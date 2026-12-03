/**
 * Enregistrement : types partagés et machine à états pure (sans effet de bord).
 * Le processus principal détient l'état ; les fenêtres le reçoivent par IPC.
 */

/** Modes du lanceur (écran 18). */
export type RecordingMode = 'both' | 'screen' | 'cam'
/** Tailles de la bulle caméra (écran 2) : 128, 184, 240 px. */
export type BubbleSize = 'S' | 'M' | 'L'

export const BUBBLE_PX: Record<BubbleSize, number> = { S: 128, M: 184, L: 240 }
export const COUNTDOWN_SECONDS = 3

export interface RecordingSetup {
  mode: RecordingMode
  /** Source d'écran ou de fenêtre (`desktopCapturer`) ; null = écran principal. */
  sourceId: string | null
  /** Caméra (`deviceId`) ; null = caméra par défaut. */
  cameraId: string | null
  /** Micro (`deviceId`) ; null = micro par défaut ; 'none' = sans micro. */
  micId: string | null
  noiseSuppression: boolean
}

export const DEFAULT_SETUP: RecordingSetup = {
  mode: 'both',
  sourceId: null,
  cameraId: null,
  micId: null,
  noiseSuppression: true,
}

export const needsScreen = (mode: RecordingMode) => mode !== 'cam'
export const needsCamera = (mode: RecordingMode) => mode !== 'screen'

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
  bubbleSize: BubbleSize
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
  bubbleSize: 'M',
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
  | { type: 'setBubbleSize'; size: BubbleSize }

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
        bubbleSize: state.bubbleSize,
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
      return { ...initialRecorderState, bubbleSize: state.bubbleSize }
    case 'setBubbleSize':
      return { ...state, bubbleSize: action.size }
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

/** « 0:05 », « 12:34 », « 1:02:03 » (barre de contrôle, écran 2). */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

/** Source proposée dans le lanceur (« Zone »). */
export interface CaptureSource {
  id: string
  kind: 'screen' | 'window'
  /** Libellé affiché : « Plein écran · Écran intégré », « Fenêtre · Notes ». */
  label: string
  /** Écran sur lequel afficher les contrôles. */
  displayId: number | null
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
