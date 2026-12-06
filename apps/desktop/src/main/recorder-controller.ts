import { t } from '../shared/i18n'
import type { CaptureCommand, RecorderCommand } from '../shared/ipc'
import {
  initialRecorderState,
  isBusyPhase,
  isRecordingPhase,
  needsCamera,
  recordedMs,
  recorderReducer,
  type LocalRecording,
  type RecorderAction,
  type RecorderState,
  type RecordingSetup,
} from '../shared/recorder'
import { cutsOf, keptRanges, type Cut } from '../shared/trim'

/** Écriture des morceaux WebM (voir ChunkWriter). */
export interface ChunkSink {
  readonly path: string
  write(data: ArrayBuffer): Promise<void>
  close(): Promise<void>
  discard(): Promise<void>
}

/** Effets de bord, injectés pour pouvoir tester l'orchestration sans Electron. */
/** Réglages de l'enregistrement (écran 9) utiles à la capture. */
export interface RecordingOptions {
  countdown: boolean
  maxHeight: number
  /** Son de l'ordinateur (seulement si le système le permet). */
  systemAudio?: boolean
  /** Clics surlignés dans l'image. */
  clicks?: boolean
  /** Dessin à l'écran possible (modes écran et zone). */
  drawing?: boolean
}

export interface RecorderEffects {
  now(): number
  broadcast(state: RecorderState): void
  saveSetup(setup: RecordingSetup): Promise<void>
  /** Source réellement capturée (écran principal si aucune) et écran où placer les contrôles. */
  resolveTarget(
    setup: RecordingSetup,
  ): Promise<{ sourceId: string | null; displayId: number | null }>
  capture(command: CaptureCommand): void
  /** Réglages de l'enregistrement (écran 9) ; par défaut : compte à rebours, jusqu'à la 4K. */
  options?(setup: RecordingSetup): Promise<RecordingOptions>
  ui: {
    showLauncher(): void
    hideLauncher(): void
    showCountdown(displayId: number | null): void
    hideCountdown(): void
    showBubble(displayId: number | null): void
    /** La bulle a changé (masquée, autre caméra) : mise à jour de la composition. */
    bubbleChanged(): void
    showControls(): void
    /** Dialogue « Rogner la fin de l'enregistrement ». */
    showTrim(): void
    hideTrim(): void
    hideRecordingUi(): void
    showReady(): void
    hideReady(): void
    setTrayRecording(recording: boolean): void
  }
  /** Fichier temporaire WebM d'une prise, et nom de base du MP4 final. */
  newSession(createdAt: Date): { id: string; sink: ChunkSink; mp4Path: string; fileName: string }
  transcode(
    input: string,
    output: string,
    durationMs: number,
    onProgress: (r: number) => void,
    /** Passages gardés (secondes), si la fin a été rognée. */
    keep?: [number, number][] | null,
    /** Réduction du bruit renforcée (lot 10). */
    denoise?: boolean,
  ): Promise<void>
  removeFile(path: string): Promise<void>
  /** `cuts` : passages rognés, en temps enregistré (pour ramener les clics à la vidéo finale). */
  saveRecording(recording: LocalRecording, cuts: Cut[]): Promise<void>
}

/** Délai maximal entre « Arrêter » et la remise du dernier morceau par la fenêtre de capture. */
export const STOP_TIMEOUT_MS = 15_000

interface Session {
  id: string
  sink: ChunkSink
  mp4Path: string
  fileName: string
  createdAt: Date
  writes: Promise<void>
}

/**
 * Orchestration d'un enregistrement : compte à rebours, capture, pause, arrêt,
 * conversion MP4. Le processus principal est la seule source de vérité de l'état.
 */
export class RecorderController {
  private state: RecorderState = initialRecorderState
  private ticker: ReturnType<typeof setInterval> | null = null
  private stopTimer: ReturnType<typeof setTimeout> | null = null
  private session: Session | null = null
  private displayId: number | null = null
  /** Lot 10 : réduction du bruit renforcée à la conversion de la prise en cours. */
  private denoise = false
  /** Dialogue « Rogner » ouvert ; l'enregistrement reprend à sa fermeture s'il tournait. */
  private trimming: { resume: boolean } | null = null

  constructor(private readonly fx: RecorderEffects) {}

  getState(): RecorderState {
    return this.state
  }

  async start(setup: RecordingSetup): Promise<void> {
    if (isBusyPhase(this.state.phase)) return
    this.fx.ui.hideReady()
    await this.fx.saveSetup(setup)
    const target = await this.fx.resolveTarget(setup)
    if (isBusyPhase(this.state.phase)) return
    this.displayId = target.displayId
    const options = (await this.fx.options?.(setup)) ?? { countdown: true, maxHeight: 2160 }
    if (isBusyPhase(this.state.phase)) return
    const effective = { ...setup, sourceId: target.sourceId }
    // Lot 10 : débruitage renforcé du micro seul (le son de l'ordinateur, musique comprise,
    // n'est pas filtré).
    this.denoise = setup.noiseSuppression && setup.micId !== 'none' && !options.systemAudio
    this.dispatch({ type: 'start', setup: effective })
    this.fx.ui.hideLauncher()
    if (options.countdown) this.fx.ui.showCountdown(target.displayId)
    if (needsCamera(setup)) this.fx.ui.showBubble(target.displayId)
    this.fx.capture({
      type: 'prepare',
      setup: effective,
      sourceId: target.sourceId,
      maxHeight: options.maxHeight,
      ...(options.systemAudio ? { systemAudio: true } : {}),
      ...(options.clicks ? { clicks: true } : {}),
      ...(options.drawing ? { drawing: true } : {}),
    })
    // Sans compte à rebours : l'enregistrement démarre dès que la capture est prête.
    if (!options.countdown) this.dispatch({ type: 'skipCountdown', now: this.fx.now() })
    else this.ticker = setInterval(() => this.dispatch({ type: 'tick', now: this.fx.now() }), 1000)
  }

  /** Raccourci global : démarrer, passer le compte à rebours ou arrêter. */
  async toggle(savedSetup: () => Promise<RecordingSetup>): Promise<void> {
    const { phase } = this.state
    if (phase === 'countdown') return this.command('skipCountdown')
    if (isRecordingPhase(phase)) return this.command('stop')
    if (phase === 'idle' || phase === 'done' || phase === 'error')
      return this.start(await savedSetup())
  }

  async command(command: RecorderCommand): Promise<void> {
    const now = this.fx.now()
    switch (command) {
      case 'skipCountdown':
        return this.dispatch({ type: 'skipCountdown', now })
      case 'toggleCountdownPause':
        return this.dispatch({ type: 'toggleCountdownPause' })
      case 'pause':
        return this.dispatch({ type: 'pause', now })
      case 'resume':
        return this.dispatch({ type: 'resume', now })
      case 'stop':
        return this.dispatch({ type: 'stop', now })
      case 'restart':
      case 'cancel': {
        const { phase } = this.state
        if (phase === 'finishing' || phase === 'processing') return
        await this.abandon()
        this.fx.ui.showLauncher()
        return
      }
      case 'dismiss':
        if (this.state.phase === 'done' || this.state.phase === 'error') {
          this.dispatch({ type: 'reset' })
          this.fx.ui.hideReady()
        }
        return
    }
  }

  /** « Revenir en arrière et rogner » : l'enregistrement est mis en pause pendant le dialogue. */
  openTrim() {
    const { phase } = this.state
    if (!isRecordingPhase(phase)) return
    if (!this.trimming) this.trimming = { resume: phase === 'recording' }
    if (phase === 'recording') this.dispatch({ type: 'pause', now: this.fx.now() })
    this.fx.ui.showTrim()
  }

  /** « Quitter », « Reprendre l'enregistrement » : le dialogue se ferme. */
  closeTrim() {
    const trimming = this.trimming
    this.trimming = null
    this.fx.ui.hideTrim()
    if (trimming?.resume && this.state.phase === 'paused')
      this.dispatch({ type: 'resume', now: this.fx.now() })
  }

  trim(ms: number) {
    if (!Number.isFinite(ms)) return
    this.dispatch({ type: 'trim', ms })
  }

  untrim() {
    this.dispatch({ type: 'untrim' })
  }

  setBubbleHidden(hidden: boolean) {
    this.dispatch({ type: 'setBubbleHidden', hidden })
    this.fx.ui.bubbleChanged()
  }

  /** Autre caméra pour la bulle ; pendant un enregistrement, la capture en change aussi. */
  setCamera(cameraId: string | null) {
    if (!this.state.setup || this.state.setup.cameraId === cameraId) return
    this.dispatch({ type: 'setCamera', cameraId })
    if (isBusyPhase(this.state.phase)) this.fx.capture({ type: 'camera', cameraId })
  }

  onCaptureReady() {
    this.dispatch({ type: 'captureReady', now: this.fx.now() })
  }

  onChunk(data: ArrayBuffer) {
    const s = this.session
    if (!s || !(isRecordingPhase(this.state.phase) || this.state.phase === 'finishing')) return
    s.writes = s.writes.then(() => s.sink.write(data))
  }

  async onCaptureStopped(): Promise<void> {
    const s = this.session
    if (this.state.phase !== 'finishing' || !s) return
    this.clearStopTimer()
    this.dispatch({ type: 'captureStopped' })
    const { timing, trims } = this.state
    const durationMs = recordedMs(this.state, this.fx.now())
    const keep = trims.length ? keptRanges(cutsOf(trims), timing.accumulatedMs) : null
    try {
      await s.writes
      await s.sink.close()
      await this.fx.transcode(
        s.sink.path,
        s.mp4Path,
        durationMs,
        (value) => this.dispatch({ type: 'progress', value }),
        keep,
        this.denoise,
      )
      await this.fx.removeFile(s.sink.path)
      const recording: LocalRecording = {
        id: s.id,
        filePath: s.mp4Path,
        fileName: s.fileName,
        createdAt: s.createdAt.toISOString(),
        durationMs,
      }
      await this.fx.saveRecording(recording, cutsOf(trims))
      this.session = null
      this.dispatch({ type: 'done', result: { ...recording } })
    } catch (err) {
      // Le WebM est conservé : la prise n'est pas perdue si la conversion échoue.
      this.session = null
      const detail = err instanceof Error ? err.message : ''
      this.fail(
        detail.trim()
          ? t('principal.conversionEchoueeDetail', { detail }).trim()
          : t('principal.conversionEchouee'),
      )
    }
  }

  onCaptureFailed(message: string) {
    if (!isBusyPhase(this.state.phase)) return
    void this.abandon().then(() => {
      this.dispatch({ type: 'fail', error: message })
      this.fx.ui.showLauncher()
    })
  }

  private fail(error: string) {
    this.dispatch({ type: 'fail', error })
    this.fx.ui.hideReady()
    this.fx.ui.showLauncher()
  }

  /** Abandonne la prise en cours : capture arrêtée, fichier supprimé, fenêtres fermées. */
  private async abandon() {
    this.clearTicker()
    this.clearStopTimer()
    this.fx.capture({ type: 'discard' })
    this.fx.ui.hideRecordingUi()
    this.fx.ui.hideReady()
    this.fx.ui.setTrayRecording(false)
    const s = this.session
    this.session = null
    this.dispatch({ type: 'reset' })
    if (s) await s.writes.catch(() => undefined).then(() => s.sink.discard())
  }

  private dispatch(action: RecorderAction) {
    const prev = this.state
    const next = recorderReducer(prev, action)
    if (next === prev) return
    this.state = next
    this.fx.broadcast(next)
    this.react(prev, next)
  }

  /** Effets liés aux changements de phase. */
  private react(prev: RecorderState, next: RecorderState) {
    if (prev.phase === 'countdown' && next.phase === 'recording') {
      this.clearTicker()
      this.fx.ui.hideCountdown()
      const createdAt = new Date(this.fx.now())
      const { id, sink, mp4Path, fileName } = this.fx.newSession(createdAt)
      this.session = { id, sink, mp4Path, fileName, createdAt, writes: Promise.resolve() }
      this.fx.capture({ type: 'start' })
      this.fx.ui.showControls()
      this.fx.ui.setTrayRecording(true)
    } else if (prev.phase === 'recording' && next.phase === 'paused') {
      this.fx.capture({ type: 'pause' })
    } else if (prev.phase === 'paused' && next.phase === 'recording') {
      this.fx.capture({ type: 'resume' })
    } else if (next.phase === 'finishing' && prev.phase !== 'finishing') {
      this.fx.capture({ type: 'stop' })
      this.fx.ui.hideRecordingUi()
      this.fx.ui.setTrayRecording(false)
      this.fx.ui.showReady()
      this.stopTimer = setTimeout(() => {
        // Le WebM déjà écrit est fermé et conservé sur le disque.
        const s = this.session
        this.session = null
        this.fx.capture({ type: 'discard' })
        void s?.writes.catch(() => undefined).then(() => s.sink.close())
        this.fail(t('principal.enregistrementInacheve'))
      }, STOP_TIMEOUT_MS)
    }
    if (!isRecordingPhase(next.phase) && this.trimming) {
      this.trimming = null
      this.fx.ui.hideTrim()
    }
    if (next.phase === 'error' || next.phase === 'idle') {
      this.clearTicker()
      this.clearStopTimer()
    }
  }

  private clearTicker() {
    if (this.ticker) clearInterval(this.ticker)
    this.ticker = null
  }

  private clearStopTimer() {
    if (this.stopTimer) clearTimeout(this.stopTimer)
    this.stopTimer = null
  }

  /** Écran choisi pour les fenêtres de l'enregistrement en cours. */
  get targetDisplayId(): number | null {
    return this.displayId
  }
}
