/**
 * File de transcription : un fichier à la fois, sur l'ordinateur (Whisper), avec le modèle
 * téléchargé une seule fois. Résultat rangé dans `TranscriptStore` ; la bibliothèque
 * est prévenue (badge CC).
 */
import { mkdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import {
  buildLines,
  SELF,
  type JobStatus,
  type ModelStatus,
  type TranscriptionStatus,
  type Word,
} from '../shared/transcript'
import { NoAudioError } from './media-tools'
import { LibraryError } from './library'
import type { RawWord } from './whisper/protocol'
import { emptyDoc, type TranscriptStore } from './transcripts'

/** Moteur de reconnaissance de la parole (Whisper dans un processus séparé, ou factice en test). */
export interface SpeechEngine {
  transcribe(
    audioPath: string,
    language: string | null,
    onProgress: (ratio: number) => void,
  ): Promise<{ language: string; words: RawWord[] }>
  /** Interrompt la transcription en cours. */
  cancel(): void
}

export interface ModelProvider {
  readonly total: number
  readonly modelName: string
  isReady(): Promise<boolean>
  download(
    onProgress: (received: number, total: number) => void,
    signal: AbortSignal,
  ): Promise<void>
  /** Supprime le modèle téléchargé (Réglages → Données). */
  remove(): Promise<void>
}

export interface TranscriptionDeps {
  model: ModelProvider
  engine: SpeechEngine
  transcripts: TranscriptStore
  /** Fichier à transcrire (l'original d'une vidéo montée). */
  source(videoId: string): Promise<{ path: string }>
  extractAudio(file: string, out: string): Promise<void>
  setCaptions(videoId: string, has: boolean): Promise<void>
  tmpDir: string
  broadcast(status: TranscriptionStatus): void
  now?: () => Date
}

export class CancelledError extends Error {
  constructor() {
    super('Transcription annulée.')
  }
}

interface Job {
  videoId: string
  language: string | null
}

export class TranscriptionService {
  private model: ModelStatus
  private jobs = new Map<string, JobStatus>()
  private queue: Job[] = []
  private current: Job | null = null
  private download: AbortController | null = null
  private lastBroadcast = 0
  private timer: ReturnType<typeof setTimeout> | null = null
  private readonly checked: Promise<void>

  constructor(private readonly deps: TranscriptionDeps) {
    this.model = { state: 'absent', received: 0, total: deps.model.total, error: null }
    this.checked = deps.model.isReady().then((ok) => {
      if (ok) this.model = { ...this.model, state: 'ready', received: this.model.total }
    })
  }

  async status(): Promise<TranscriptionStatus> {
    await this.checked
    return { model: { ...this.model }, jobs: Object.fromEntries(this.jobs) }
  }

  async modelReady() {
    await this.checked
    return this.model.state === 'ready'
  }

  /** Diffusion de l'état, limitée à 4 par seconde pendant les progressions. */
  private emit(force = false) {
    const send = () => {
      this.timer = null
      this.lastBroadcast = Date.now()
      this.deps.broadcast({ model: { ...this.model }, jobs: Object.fromEntries(this.jobs) })
    }
    if (force) {
      if (this.timer) clearTimeout(this.timer)
      return send()
    }
    if (this.timer) return
    const wait = Math.max(0, 250 - (Date.now() - this.lastBroadcast))
    this.timer = setTimeout(send, wait)
  }

  /** Téléchargement du modèle, après accord de l'utilisateur. */
  async downloadModel(): Promise<void> {
    await this.checked
    if (this.model.state === 'ready' || this.model.state === 'downloading') return
    const ctrl = new AbortController()
    this.download = ctrl
    this.model = { ...this.model, state: 'downloading', error: null }
    this.emit(true)
    try {
      await this.deps.model.download((received, total) => {
        this.model = { ...this.model, received, total }
        this.emit()
      }, ctrl.signal)
      this.model = { ...this.model, state: 'ready', received: this.model.total, error: null }
      this.emit(true)
      this.pump()
    } catch (err) {
      const aborted = ctrl.signal.aborted
      this.model = {
        ...this.model,
        state: aborted ? 'absent' : 'error',
        error: aborted ? null : downloadMessage(err),
      }
      // Les transcriptions en attente du modèle sont abandonnées.
      for (const job of this.queue) this.jobs.delete(job.videoId)
      this.queue = []
      this.emit(true)
    } finally {
      this.download = null
    }
  }

  cancelDownload() {
    this.download?.abort()
  }

  /**
   * Supprime le modèle (libère ≈ 250 Mo). Refusé pendant un téléchargement ou une
   * transcription ; les sous-titres déjà créés sont conservés.
   */
  async removeModel(): Promise<void> {
    await this.checked
    if (this.model.state === 'downloading' || this.current || this.queue.length) {
      throw new LibraryError(
        409,
        'model_busy',
        'Attendez la fin de la transcription en cours avant de supprimer le modèle.',
      )
    }
    await this.deps.model.remove()
    this.model = { ...this.model, state: 'absent', received: 0, error: null }
    this.emit(true)
  }

  /**
   * Demande la transcription d'une vidéo (langue imposée ou détectée). Si le modèle est
   * en cours de téléchargement, la vidéo attend son tour.
   */
  async start(videoId: string, language: string | null = null): Promise<void> {
    await this.checked
    if (this.model.state !== 'ready' && this.model.state !== 'downloading') {
      throw new LibraryError(
        409,
        'model_missing',
        'Téléchargez d’abord le modèle de transcription.',
      )
    }
    await this.deps.source(videoId)
    if (this.current?.videoId === videoId || this.queue.some((j) => j.videoId === videoId)) return
    this.queue.push({ videoId, language })
    this.jobs.set(videoId, { state: 'queued', progress: 0, error: null })
    this.emit(true)
    this.pump()
  }

  cancel(videoId: string) {
    this.queue = this.queue.filter((j) => j.videoId !== videoId)
    if (this.current?.videoId === videoId) this.deps.engine.cancel()
    else if (this.jobs.delete(videoId)) this.emit(true)
  }

  private pump() {
    if (this.current || this.model.state !== 'ready') return
    const job = this.queue.shift()
    if (!job) return
    this.current = job
    void this.run(job).finally(() => {
      this.current = null
      this.pump()
    })
  }

  private async run(job: Job) {
    const set = (s: Partial<JobStatus>) => {
      this.jobs.set(job.videoId, {
        ...(this.jobs.get(job.videoId) ?? { state: 'running', progress: 0, error: null }),
        ...s,
      })
    }
    set({ state: 'running', progress: 0 })
    this.emit(true)
    await mkdir(this.deps.tmpDir, { recursive: true })
    const audio = join(this.deps.tmpDir, `${job.videoId}.f32`)
    try {
      const { path } = await this.deps.source(job.videoId)
      let words: RawWord[] = []
      let language = job.language ?? 'fr'
      try {
        await this.deps.extractAudio(path, audio)
        const result = await this.deps.engine.transcribe(audio, job.language, (ratio) => {
          set({ progress: Math.min(0.99, ratio) })
          this.emit()
        })
        words = result.words
        language = result.language
      } catch (err) {
        if (!(err instanceof NoAudioError)) throw err
      }
      await this.store(job, language, words)
      this.jobs.delete(job.videoId)
      this.emit(true)
    } catch (err) {
      if (err instanceof CancelledError) this.jobs.delete(job.videoId)
      else
        set({
          state: 'error',
          error: err instanceof Error ? err.message : 'La transcription a échoué.',
        })
      this.emit(true)
    } finally {
      await rm(audio, { force: true })
    }
  }

  private async store(job: Job, language: string, raw: RawWord[]) {
    const now = (this.deps.now ?? (() => new Date()))()
    const doc = (await this.deps.transcripts.get(job.videoId)) ?? emptyDoc(now)
    const words: Word[] = raw.map((w, i) => ({ id: `w${i}`, ...w }))
    const lines = buildLines(words, doc.style.maxChars)
    await this.deps.transcripts.save(job.videoId, {
      ...doc,
      language,
      autoLanguage: job.language === null,
      model: this.deps.model.modelName,
      updatedAt: now.toISOString(),
      tracks: { ...doc.tracks, [SELF]: { words, lines } },
    })
    await this.deps.setCaptions(job.videoId, lines.length > 0)
  }
}

function downloadMessage(err: unknown): string {
  const msg = err instanceof Error ? err.message : ''
  if (/altéré|interrompu|Téléchargement impossible/.test(msg)) return msg
  return 'Téléchargement impossible. Vérifiez votre connexion à Internet puis réessayez.'
}
