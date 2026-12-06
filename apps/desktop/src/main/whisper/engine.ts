import { utilityProcess, type UtilityProcess } from 'electron'
import { readFile } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { t } from '../../shared/i18n'
import { CancelledError, type SpeechEngine } from '../transcription'
import type { RawWord, WorkerMessage } from './protocol'

/** Le processus Whisper (~600 Mo en mémoire) est arrêté après une minute d'inactivité. */
const IDLE_MS = 60_000

/**
 * Whisper dans un processus séparé (utilityProcess) : l'interface reste fluide, et un plantage
 * d'ONNX Runtime n'emporte pas l'application.
 */
export class WorkerEngine implements SpeechEngine {
  private child: UtilityProcess | null = null
  private idle: ReturnType<typeof setTimeout> | null = null
  private pending: {
    jobId: string
    resolve: (r: { language: string; words: RawWord[] }) => void
    reject: (e: Error) => void
    onProgress: (r: number) => void
  } | null = null
  private seq = 0

  constructor(
    private readonly workerPath: string,
    private readonly modelDir: () => string,
  ) {}

  private spawn(): UtilityProcess {
    if (this.child) return this.child
    const child = utilityProcess.fork(this.workerPath, [], {
      serviceName: 'Sargo Clip — transcription',
      stdio: 'inherit',
    })
    child.on('message', (msg: WorkerMessage) => this.onMessage(msg))
    child.on('exit', (code) => {
      if (this.child === child) this.child = null
      const p = this.pending
      this.pending = null
      p?.reject(code === 0 ? new CancelledError() : new Error(t('principal.moteurArrete')))
    })
    this.child = child
    return child
  }

  private onMessage(msg: WorkerMessage) {
    const p = this.pending
    if (!p || msg.jobId !== p.jobId) return
    if (msg.type === 'progress') p.onProgress(msg.ratio)
    else if (msg.type === 'done') {
      this.pending = null
      p.resolve({ language: msg.language, words: msg.words })
      this.scheduleStop()
    } else if (msg.type === 'error') {
      this.pending = null
      p.reject(new Error(t('principal.transcriptionEchoueeDetail', { detail: msg.message })))
      this.scheduleStop()
    }
  }

  private scheduleStop() {
    if (this.idle) clearTimeout(this.idle)
    this.idle = setTimeout(() => this.stop(), IDLE_MS)
  }

  transcribe(audioPath: string, language: string | null, onProgress: (r: number) => void) {
    if (this.idle) clearTimeout(this.idle)
    return new Promise<{ language: string; words: RawWord[] }>((resolve, reject) => {
      const jobId = String(++this.seq)
      this.pending = { jobId, resolve, reject, onProgress }
      this.spawn().postMessage({
        type: 'transcribe',
        jobId,
        audioPath,
        modelDir: this.modelDir(),
        language,
        // Un cœur reste libre pour l'interface et le reste du système.
        threads: Math.max(1, availableParallelism() - 1),
      })
    })
  }

  cancel() {
    const p = this.pending
    this.pending = null
    this.stop()
    p?.reject(new CancelledError())
  }

  stop() {
    if (this.idle) clearTimeout(this.idle)
    this.child?.kill()
    this.child = null
  }
}

/**
 * Moteur factice des tests de bout en bout (`SARGO_E2E_TRANSCRIPT`) : renvoie des mots lus
 * dans un fichier JSON, avec une progression simulée.
 */
export class FakeEngine implements SpeechEngine {
  private cancelled = false
  constructor(private readonly wordsFile: string) {}

  async transcribe(_audio: string, language: string | null, onProgress: (r: number) => void) {
    this.cancelled = false
    const words = JSON.parse(await readFile(this.wordsFile, 'utf8')) as RawWord[]
    for (const r of [0.25, 0.5, 0.75]) {
      await new Promise((res) => setTimeout(res, 150))
      if (this.cancelled) throw new CancelledError()
      onProgress(r)
    }
    return { language: language ?? 'fr', words }
  }

  cancel() {
    this.cancelled = true
  }
}
