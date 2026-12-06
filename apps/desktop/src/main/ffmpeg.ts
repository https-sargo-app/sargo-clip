import { spawn } from 'node:child_process'
import ffmpegStatic from 'ffmpeg-static'
import { t } from '../shared/i18n'

/** Binaire ffmpeg embarqué (hors de l'archive asar une fois packagé). */
export function ffmpegBinary(): string {
  if (!ffmpegStatic) throw new Error(t('principal.ffmpegIndisponible'))
  return ffmpegStatic.replace('app.asar', 'app.asar.unpacked')
}

/**
 * Lot 10 — réduction du bruit renforcée, après l'enregistrement : coupe des basses (souffle,
 * vibrations) et débruitage FFT (jusqu’à 24 dB) qui suit le bruit de fond et son résidu au fil
 * de la prise ; la voix n’est pas touchée. S’ajoute à la réduction du navigateur quand
 * « Réduire le bruit de fond » est actif (micro seul).
 */
export const DENOISE_FILTER = 'highpass=f=80,afftdn=nr=24:nf=-45:tn=1:tr=1'

/**
 * Lot 10 — volume harmonisé des fichiers partagés : −16 LUFS (niveau courant des vidéos en
 * ligne), crêtes à −1,5 dB, puis retour à 48 kHz (loudnorm travaille à 192 kHz).
 */
export const LOUDNORM_FILTER = 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000'

/**
 * WebM (MediaRecorder, cadence variable) → MP4 H.264/AAC lisible partout.
 * - `-fps_mode cfr -r 30` : cadence constante, images dupliquées ou retirées selon leur horodatage ;
 * - `aresample=async=1` : comble les micro-trous audio pour garder la synchronisation ;
 * - `+faststart` : lecture possible avant la fin du téléchargement (partage, étape 3).
 */
export function transcodeArgs(
  input: string,
  output: string,
  /** Passages gardés, en secondes (fin de prise rognée) ; absent : tout est gardé. */
  keep?: readonly [number, number][] | null,
  /** Réduction du bruit renforcée (lot 10). */
  denoise = false,
): string[] {
  const expr = keep ? keepExpr(keep) : null
  const scale = 'scale=trunc(iw/2)*2:trunc(ih/2)*2'
  const audio = `aresample=async=1:first_pts=0${denoise ? `,${DENOISE_FILTER}` : ''}`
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
    expr ? `setpts=PTS-STARTPTS,fps=30,select='${expr}',setpts=N/30/TB,${scale}` : scale,
    '-fps_mode',
    'cfr',
    '-r',
    '30',
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-af',
    expr ? `${audio},aselect='${expr}',asetpts=N/SR/TB` : audio,
    '-movflags',
    '+faststart',
    '-progress',
    'pipe:1',
    '-nostats',
    output,
  ]
}

/** Expression ffmpeg vraie pendant les passages gardés (`select`, `aselect`). */
export function keepExpr(keep: readonly [number, number][]): string {
  if (keep.length === 0) return '0'
  return keep.map(([a, b]) => `gte(t,${a.toFixed(3)})*lt(t,${b.toFixed(3)})`).join('+')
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
  /** Passages gardés (secondes) ; absent : toute la prise. */
  keep?: readonly [number, number][] | null
  /** Réduction du bruit renforcée (lot 10). */
  denoise?: boolean
  onProgress?: (ratio: number) => void
  binary?: string
}

export function transcode({
  input,
  output,
  durationMs,
  keep,
  denoise,
  onProgress,
  binary = ffmpegBinary(),
}: TranscodeOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(binary, transcodeArgs(input, output, keep, denoise), {
      windowsHide: true,
    })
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
        reject(
          new Error(
            t('principal.ffmpegEchec', {
              code: String(code),
              detail: stderr.trim().split('\n').pop() ?? '',
            }),
          ),
        )
    })
  })
}
