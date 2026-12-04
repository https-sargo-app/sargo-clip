import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import {
  DENOISE_FILTER,
  ffmpegBinary,
  keepExpr,
  parseProgressMs,
  transcode,
  transcodeArgs,
} from './ffmpeg'

describe('arguments ffmpeg', () => {
  it('H.264/AAC, cadence constante, synchronisation audio, lecture progressive', () => {
    const args = transcodeArgs('in.webm', 'out.mp4').join(' ')
    expect(args).toContain('-c:v libx264')
    expect(args).toContain('-pix_fmt yuv420p')
    expect(args).toContain('-fps_mode cfr -r 30')
    expect(args).toContain('-af aresample=async=1:first_pts=0')
    expect(args).toContain('-movflags +faststart')
    expect(args).toContain('-map 0:a:0?')
    expect(args.endsWith('out.mp4')).toBe(true)
  })

  it('fin rognée : seuls les passages gardés sont convertis', () => {
    expect(keepExpr([[0, 1.5]])).toBe('gte(t,0.000)*lt(t,1.500)')
    expect(keepExpr([])).toBe('0')
    const args = transcodeArgs('in.webm', 'out.mp4', [
      [0, 1],
      [2, 3],
    ])
    const vf = args[args.indexOf('-vf') + 1]
    expect(vf).toBe(
      "setpts=PTS-STARTPTS,fps=30,select='gte(t,0.000)*lt(t,1.000)+gte(t,2.000)*lt(t,3.000)'," +
        'setpts=N/30/TB,scale=trunc(iw/2)*2:trunc(ih/2)*2',
    )
    expect(args[args.indexOf('-af') + 1]).toBe(
      "aresample=async=1:first_pts=0,aselect='gte(t,0.000)*lt(t,1.000)+gte(t,2.000)*lt(t,3.000)'," +
        'asetpts=N/SR/TB',
    )
  })

  it('réduction du bruit renforcée (lot 10) : filtre ajouté au son, avant le rognage', () => {
    expect(transcodeArgs('in.webm', 'out.mp4').join(' ')).not.toContain('afftdn')
    const args = transcodeArgs('in.webm', 'out.mp4', [[0, 2]], true)
    expect(args[args.indexOf('-af') + 1]).toBe(
      `aresample=async=1:first_pts=0,${DENOISE_FILTER},aselect='gte(t,0.000)*lt(t,2.000)',asetpts=N/SR/TB`,
    )
  })

  it('lit la progression', () => {
    expect(parseProgressMs('out_time_us=2500000')).toBe(2500)
    expect(parseProgressMs('out_time_ms=1000000')).toBe(1000)
    expect(parseProgressMs('frame=12')).toBeNull()
  })
})

describe('transcode (ffmpeg embarqué)', () => {
  let dir: string
  beforeAll(async () => {
    dir = await mkdtemp(join(tmpdir(), 'sargo-ff-'))
  })
  afterAll(async () => {
    await rm(dir, { recursive: true, force: true })
  })

  it('convertit un WebM VP9/Opus en MP4 et rapporte l’avancement', async () => {
    const input = join(dir, 'in.webm')
    // Source de 2 s, 1013×600 (largeur impaire), comme une fenêtre capturée.
    const gen = spawnSync(ffmpegBinary(), [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      'testsrc=size=1013x600:rate=25:duration=2',
      '-f',
      'lavfi',
      '-i',
      'sine=frequency=440:duration=2',
      '-c:v',
      'libvpx-vp9',
      '-deadline',
      'realtime',
      '-c:a',
      'libopus',
      input,
    ])
    expect(gen.status).toBe(0)
    const output = join(dir, 'out.mp4')
    const progress: number[] = []
    await transcode({ input, output, durationMs: 2000, onProgress: (r) => progress.push(r) })
    expect(existsSync(output)).toBe(true)
    expect(progress.at(-1)).toBe(1)
    const info = spawnSync(ffmpegBinary(), ['-hide_banner', '-i', output], {
      encoding: 'utf8',
    }).stderr
    expect(info).toMatch(/Video: h264.*1012x600/)
    expect(info).toMatch(/Audio: aac/)
  }, 30_000)

  it('réduction du bruit renforcée : le souffle constant baisse nettement', async () => {
    const input = join(dir, 'souffle.webm')
    const gen = spawnSync(ffmpegBinary(), [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      'color=c=black:size=320x180:rate=25:duration=4',
      '-f',
      'lavfi',
      '-i',
      'anoisesrc=color=pink:amplitude=0.02:duration=4',
      '-c:v',
      'libvpx-vp9',
      '-deadline',
      'realtime',
      '-c:a',
      'libopus',
      input,
    ])
    expect(gen.status).toBe(0)
    const mean = (file: string) =>
      Number(
        /mean_volume: (-?[\d.]+) dB/.exec(
          spawnSync(
            ffmpegBinary(),
            ['-hide_banner', '-i', file, '-af', 'volumedetect', '-vn', '-f', 'null', '-'],
            { encoding: 'utf8' },
          ).stderr,
        )?.[1],
      )
    const plain = join(dir, 'souffle.mp4')
    const clean = join(dir, 'souffle-reduit.mp4')
    await transcode({ input, output: plain, durationMs: 4000 })
    await transcode({ input, output: clean, durationMs: 4000, denoise: true })
    expect(mean(clean)).toBeLessThan(mean(plain) - 6)
  }, 30_000)

  it('rogne la fin : 1,2 s gardées sur 2 s', async () => {
    const input = join(dir, 'in.webm')
    const output = join(dir, 'cut.mp4')
    await transcode({ input, output, durationMs: 1200, keep: [[0, 1.2]] })
    const res = spawnSync(ffmpegBinary(), ['-hide_banner', '-i', output, '-f', 'null', '-'], {
      encoding: 'utf8',
    })
    const last = [...res.stderr.matchAll(/time=00:00:([\d.]+)/g)].at(-1)
    expect(Number(last?.[1])).toBeGreaterThan(1.1)
    expect(Number(last?.[1])).toBeLessThan(1.35)
  }, 30_000)

  it('rejette une entrée illisible', async () => {
    const input = join(dir, 'bad.webm')
    await writeFile(input, 'pas une vidéo')
    await expect(
      transcode({ input, output: join(dir, 'bad.mp4'), durationMs: 1000 }),
    ).rejects.toThrow(/ffmpeg a échoué/)
  })
})
