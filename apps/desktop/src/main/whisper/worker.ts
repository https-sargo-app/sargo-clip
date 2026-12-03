/**
 * Processus de transcription (utilityProcess d'Electron) : exécute Whisper sur l'ordinateur
 * avec transformers.js et ONNX Runtime. Aucun accès réseau : le modèle est lu sur le disque.
 */
import { env, pipeline, type AutomaticSpeechRecognitionPipeline } from '@huggingface/transformers'
import { readFile } from 'node:fs/promises'
import { basename, dirname } from 'node:path'
import { rms, SAMPLE_RATE, SILENT_RMS, splitWindows } from './chunks'
import type { RawWord, WorkerMessage, WorkerRequest } from './protocol'

env.allowRemoteModels = false
env.useBrowserCache = false

/** Jeton de début de transcription de Whisper (le suivant donne la langue). */
const START_OF_TRANSCRIPT = 50258

let loaded: { dir: string; threads: number; asr: AutomaticSpeechRecognitionPipeline } | null = null

async function load(dir: string, threads: number) {
  if (loaded && loaded.dir === dir && loaded.threads === threads) return loaded.asr
  env.localModelPath = dirname(dir)
  const asr = (await pipeline('automatic-speech-recognition', basename(dir), {
    dtype: { encoder_model: 'q8', decoder_model_merged: 'q8' },
    device: 'cpu',
    session_options: { intraOpNumThreads: threads, interOpNumThreads: 1 },
  })) as AutomaticSpeechRecognitionPipeline
  loaded = { dir, threads, asr }
  return asr
}

/** Langue parlée, devinée sur un extrait (≤ 30 s). */
async function detectLanguage(asr: AutomaticSpeechRecognitionPipeline, audio: Float32Array) {
  const inputs = await asr.processor(audio)
  const out = (await asr.model.generate({
    ...inputs,
    decoder_input_ids: [[START_OF_TRANSCRIPT]],
    max_new_tokens: 1,
  } as never)) as { tolist(): bigint[][] | number[][] }
  const ids = out.tolist()[0]!.map(Number)
  const token = asr.tokenizer.decode([ids.at(-1)!])
  const m = /^<\|([a-z]{2,3})\|>$/.exec(token)
  return m ? m[1]! : 'fr'
}

const send = (msg: WorkerMessage) => process.parentPort.postMessage(msg)

async function transcribe(req: WorkerRequest) {
  const asr = await load(req.modelDir, req.threads)
  const buf = await readFile(req.audioPath)
  const audio = new Float32Array(buf.buffer, buf.byteOffset, Math.floor(buf.byteLength / 4))
  const windows = splitWindows(audio)
  const voiced = windows.filter((w) => rms(audio, w.start, w.end) >= SILENT_RMS)
  let language = req.language
  if (!language) {
    const first = voiced[0]
    language = first ? await detectLanguage(asr, audio.subarray(first.start, first.end)) : 'fr'
    send({ type: 'language', jobId: req.jobId, language })
  }
  const words: RawWord[] = []
  let done = 0
  for (const w of voiced) {
    const offset = w.start / SAMPLE_RATE
    const out = (await asr(audio.subarray(w.start, w.end), {
      language,
      task: 'transcribe',
      return_timestamps: 'word',
    })) as { chunks?: { text: string; timestamp: [number, number | null] }[] }
    const span = (w.end - w.start) / SAMPLE_RATE
    for (const c of out.chunks ?? []) {
      const [s, e] = c.timestamp
      if (!c.text.trim()) continue
      const start = Math.min(offset + s, offset + span)
      const end = Math.min(offset + (e ?? s + 0.3), offset + span)
      words.push({
        text: c.text,
        start: Math.round(start * 1000),
        end: Math.round(Math.max(end, start) * 1000),
      })
    }
    done += w.end - w.start
    send({
      type: 'progress',
      jobId: req.jobId,
      ratio:
        done /
        Math.max(
          1,
          voiced.reduce((a, x) => a + x.end - x.start, 0),
        ),
    })
  }
  send({ type: 'done', jobId: req.jobId, language, words })
}

// Une seule transcription à la fois : les demandes sont traitées dans l'ordre.
let queue = Promise.resolve()
process.parentPort.on('message', (e: { data: WorkerRequest }) => {
  const req = e.data
  if (req?.type !== 'transcribe') return
  queue = queue.then(() =>
    transcribe(req).catch((err: unknown) =>
      send({
        type: 'error',
        jobId: req.jobId,
        message: err instanceof Error ? err.message : String(err),
      }),
    ),
  )
})
