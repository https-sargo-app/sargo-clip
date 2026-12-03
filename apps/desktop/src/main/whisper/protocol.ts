/** Messages entre le processus principal et le processus de transcription (Whisper). */

export interface RawWord {
  text: string
  start: number
  end: number
}

export type WorkerRequest = {
  type: 'transcribe'
  jobId: string
  /** Son brut : flottants 32 bits, 16 kHz, mono. */
  audioPath: string
  modelDir: string
  /** null : langue détectée automatiquement. */
  language: string | null
  threads: number
}

export type WorkerMessage =
  | { type: 'progress'; jobId: string; ratio: number }
  | { type: 'language'; jobId: string; language: string }
  | { type: 'done'; jobId: string; language: string; words: RawWord[] }
  | { type: 'error'; jobId: string; message: string }
