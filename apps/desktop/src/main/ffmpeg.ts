import { spawn } from 'node:child_process'
import ffmpegStatic from 'ffmpeg-static'

/** Binaire ffmpeg embarqué (hors de l'archive asar une fois packagé). */
export function ffmpegBinary(): string {
  if (!ffmpegStatic) throw new Error('ffmpeg n’est pas disponible pour cette plateforme.')
  return ffmpegStatic.replace('app.asar', 'app.asar.unpacked')
}

/**
 * WebM (MediaRecorder, cadence variable) → MP4 H.264/AAC lisible partout.
 * - `-fps_mode cfr -r 30` : cadence constante, images dupliquées ou retirées selon leur horodatage ;
 * - `aresample=async=1` : comble les micro-trous audio pour garder la synchronisation ;
 * - `+faststart` : lecture possible avant la fin du téléchargement (partage, étape 3).
 */
export function transcodeArgs(input: string, output: string): string[] {
  return [
    '-hide_banner',
    '-nostdin',
    '-y',
    '-i',
    input,
    '-map',
    '0:v:0',
    '-map',
    '0:a:0?',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '23',
    '-pix_fmt',
    'yuv420p',
    // Dimensions paires, exigées par H.264 (une fenêtre peut faire 1013 px de large).
    '-vf',
    'scale=trunc(iw/2)*2:trunc(ih/2)*2',
    '-fps_mode',
    'cfr',
    '-r',
    '30',
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-af',
    'aresample=async=1:first_pts=0',
    '-movflags',
    '+faststart',
    '-progress',
    'pipe:1',
    '-nostats',
    output,
  ]
}

/** Lit `out_time_us=…` (ou `out_time_ms`, exprimé lui aussi en µs) dans la sortie `-progress`. */
export function parseProgressMs(line: string): number | null {
  const m = /^out_time_(?:us|ms)=(\d+)$/.exec(line.trim())
  return m ? Math.floor(Number(m[1]) / 1000) : null
}

export interface TranscodeOptions {
  input: string
  output: string
  /** Durée attendue, pour calculer l'avancement. */
  durationMs: number
  onProgress?: (ratio: number) => void
  binary?: string
}

export function transcode({
  input,
  output,
  durationMs,
  onProgress,
  binary = ffmpegBinary(),
}: TranscodeOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(binary, transcodeArgs(input, output), { windowsHide: true })
    let stderr = ''
    let pending = ''
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (data: string) => {
      pending += data
      const lines = pending.split('\n')
      pending = lines.pop() ?? ''
      for (const line of lines) {
        const ms = parseProgressMs(line)
        if (ms !== null && durationMs > 0) onProgress?.(Math.min(0.99, ms / durationMs))
      }
    })
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (data: string) => {
      stderr = (stderr + data).slice(-4000)
    })
    child.on('error', reject)
    child.on('close', (code) => {
      if (code === 0) {
        onProgress?.(1)
        resolve()
      } else
        reject(new Error(`ffmpeg a échoué (code ${code}) : ${stderr.trim().split('\n').pop()}`))
    })
  })
}
