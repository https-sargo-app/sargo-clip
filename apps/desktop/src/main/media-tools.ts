import { t } from '../shared/i18n'
import { spawn } from 'node:child_process'
import { ffmpegBinary } from './ffmpeg'

function run(
  args: string[],
  binary = ffmpegBinary(),
): Promise<{ code: number | null; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(binary, args, { windowsHide: true })
    let stderr = ''
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (d: string) => (stderr = (stderr + d).slice(-20_000)))
    child.on('error', reject)
    child.on('close', (code) => resolve({ code, stderr }))
  })
}

/** Dimensions du premier flux vidéo, lues dans la sortie de ffmpeg. */
export function parseDimensions(ffmpegOutput: string): { width: number; height: number } | null {
  const m = /Video: .*?(\d{2,5})x(\d{2,5})/.exec(ffmpegOutput)
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null
}

/** Durée lue dans la sortie de ffmpeg (« Duration: 00:01:02.50 »), en ms. */
export function parseDurationMs(ffmpegOutput: string): number | null {
  const m = /Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/.exec(ffmpegOutput)
  return m ? Math.round((Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3])) * 1000) : null
}

export async function probeDimensions(file: string) {
  const { stderr } = await run(['-hide_banner', '-i', file])
  return parseDimensions(stderr)
}

export async function probeMedia(file: string) {
  const { stderr } = await run(['-hide_banner', '-i', file])
  return { dimensions: parseDimensions(stderr), durationMs: parseDurationMs(stderr) }
}

/** Dimensions et présence d'une piste son, en une seule lecture (partage). */
export async function probeShareInput(file: string) {
  const { stderr } = await run(['-hide_banner', '-i', file])
  return { dimensions: parseDimensions(stderr), hasAudio: hasAudioStream(stderr) }
}

export async function probeAudio(file: string) {
  const { stderr } = await run(['-hide_banner', '-i', file])
  return { hasAudio: hasAudioStream(stderr) }
}

/** Miniature JPEG de 640 px de large, prise à une seconde (ou au milieu des vidéos courtes). */
export async function makeThumbnail(file: string, out: string, durationMs: number): Promise<void> {
  const at = Math.max(0, Math.min(1, durationMs / 2000))
  const { code, stderr } = await run([
    '-hide_banner',
    '-y',
    '-ss',
    at.toFixed(2),
    '-i',
    file,
    '-frames:v',
    '1',
    '-vf',
    'scale=640:-2',
    '-q:v',
    '4',
    out,
  ])
  if (code !== 0)
    throw new Error(
      t('principal.miniatureImpossible', { detail: stderr.trim().split('\n').pop() ?? '' }),
    )
}

/** La sortie de ffmpeg mentionne-t-elle un flux audio ? */
export const hasAudioStream = (ffmpegOutput: string) =>
  /Stream #\d+:\d+.*: Audio:/.test(ffmpegOutput)

export class NoAudioError extends Error {
  constructor() {
    super(t('principal.pasDeSon'))
  }
}

/** Son de la vidéo en flottants 32 bits, 16 kHz, mono (entrée de Whisper). */
export async function extractAudio(file: string, out: string): Promise<void> {
  const { code, stderr } = await run([
    '-hide_banner',
    '-nostdin',
    '-y',
    '-i',
    file,
    '-map',
    '0:a:0?',
    '-vn',
    '-ac',
    '1',
    '-ar',
    '16000',
    '-f',
    'f32le',
    out,
  ])
  if (!hasAudioStream(stderr)) throw new NoAudioError()
  if (code !== 0)
    throw new Error(
      t('principal.extractionSonImpossible', { detail: stderr.trim().split('\n').pop() ?? '' }),
    )
}

/** Volume crête de `buckets` tranches égales (0 à 1), pour dessiner la piste audio. */
export function waveform(
  file: string,
  buckets: number,
  binary = ffmpegBinary(),
): Promise<number[]> {
  return new Promise((resolve, reject) => {
    const rate = 2000
    const child = spawn(
      binary,
      [
        '-hide_banner',
        '-nostdin',
        '-i',
        file,
        '-map',
        '0:a:0?',
        '-vn',
        '-ac',
        '1',
        '-ar',
        String(rate),
        '-f',
        's16le',
        'pipe:1',
      ],
      { windowsHide: true },
    )
    const parts: Buffer[] = []
    child.stdout.on('data', (d: Buffer) => parts.push(d))
    child.stderr.resume()
    child.on('error', reject)
    child.on('close', () => {
      const buf = Buffer.concat(parts)
      const n = Math.floor(buf.length / 2)
      const out = new Array<number>(buckets).fill(0)
      if (!n) return resolve(out)
      for (let i = 0; i < n; i++) {
        const b = Math.min(buckets - 1, Math.floor((i / n) * buckets))
        const v = Math.abs(buf.readInt16LE(i * 2)) / 32768
        if (v > out[b]!) out[b] = v
      }
      resolve(out.map((v) => Math.round(v * 1000) / 1000))
    })
  })
}
