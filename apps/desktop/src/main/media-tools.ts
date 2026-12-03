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
  if (code !== 0) throw new Error(`Miniature impossible : ${stderr.trim().split('\n').pop()}`)
}
