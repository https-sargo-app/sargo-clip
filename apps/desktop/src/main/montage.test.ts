import { spawnSync } from 'node:child_process'
import { access, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { initialPlan, SELF, type EditPlan } from '../shared/transcript'
import { ffmpegBinary } from './ffmpeg'
import { Library } from './library'
import { makeThumbnail, probeAudio, probeMedia } from './media-tools'
import { filterGraph, frameRanges, MontageService, parseZooms, toRuns } from './montage'
import { TranscriptStore } from './transcripts'

describe('graphe de filtres', () => {
  it('aligne les bornes sur les images', () => {
    expect(
      frameRanges([
        [0, 1010],
        [2000, 2010],
      ]),
    ).toEqual([[0, 30]])
  })

  it('regroupe les segments par clip et comble l’absence de son', () => {
    const runs = toRuns(
      [
        { track: SELF, start: 0, end: 1000, outStart: 0, clipId: 'a' },
        { track: SELF, start: 2000, end: 3000, outStart: 1000, clipId: 'a' },
        { track: 'k1', start: 0, end: 500, outStart: 2000, clipId: 'b' },
      ],
      (t) => ({ path: `${t}.mp4`, hasAudio: t === SELF }),
    )
    expect(runs).toEqual([
      {
        path: 'self.mp4',
        hasAudio: true,
        ranges: [
          [0, 1000],
          [2000, 3000],
        ],
      },
      { path: 'k1.mp4', hasAudio: false, ranges: [[0, 500]] },
    ])
    const graph = filterGraph(runs, 640, 360)
    expect(graph).toContain("select='between(t\\,-0.0010\\,0.9990)+between(t\\,1.9990\\,2.9990)'")
    expect(graph).toContain('anullsrc=r=48000:cl=stereo,atrim=duration=0.5000[a1]')
    expect(graph).toContain('[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]')
    expect(graph).not.toContain('zoompan')
  })

  it('zooms : vérifiés, puis appliqués à la vidéo d’origine seulement', () => {
    expect(parseZooms('x', 1000)).toEqual([])
    const zooms = parseZooms(
      [
        { id: 'z1', start: 1000, end: 3000, x: 0.9, y: 0.5, scale: 2 },
        { id: 'z2', start: 'a', end: 3000, x: 0.5, y: 0.5, scale: 2 },
        null,
      ],
      6000,
    )
    expect(zooms).toEqual([{ id: 'z1', start: 1000, end: 3000, x: 0.75, y: 0.5, scale: 2 }])
    const graph = filterGraph(
      [
        { path: 'self.mp4', hasAudio: true, ranges: [[0, 4000]], zooms },
        { path: 'k1.mp4', hasAudio: true, ranges: [[0, 500]] },
      ],
      640,
      360,
    )
    expect(graph).toMatch(
      /^\[0:v:0\]setpts=PTS-STARTPTS,fps=30,zoompan=z='1\+.*:d=1:s=640x360:fps=30,select=/,
    )
    expect(graph.split('zoompan')).toHaveLength(2)
  })
})

describe('montage (ffmpeg embarqué)', () => {
  let dir: string
  let lib: Library
  let transcripts: TranscriptStore
  let service: MontageService
  const progress: (number | null)[] = []

  const make = (out: string, seconds: number, audio = true) => {
    const args = [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      `testsrc=size=320x180:rate=30:duration=${seconds}`,
    ]
    if (audio) args.push('-f', 'lavfi', '-i', `sine=frequency=440:duration=${seconds}`)
    args.push(
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      ...(audio ? ['-c:a', 'aac'] : []),
      '-shortest',
      out,
    )
    const r = spawnSync(ffmpegBinary(), args)
    if (r.status !== 0) throw new Error(r.stderr.toString())
  }

  beforeAll(async () => {
    dir = await mkdtemp(join(tmpdir(), 'sargo-montage-'))
    const videosDir = join(dir, 'Vidéos')
    await mkdir(videosDir, { recursive: true })
    make(join(videosDir, 'a.mp4'), 6)
    make(join(videosDir, 'b.mp4'), 2, false)
    lib = new Library({
      dataPath: join(dir, 'bibliotheque.json'),
      videosDir,
      thumbsDir: join(dir, 'miniatures'),
      originalsDir: join(dir, 'originaux'),
      probe: probeMedia,
      thumbnail: makeThumbnail,
      reveal: () => undefined,
    })
    transcripts = new TranscriptStore(join(dir, 'transcriptions'))
    service = new MontageService({
      library: lib,
      transcripts,
      probe: probeAudio,
      onProgress: (_id, r) => progress.push(r),
    })
    const created = '2026-12-02T10:00:00.000Z'
    await lib.addRecording({
      id: 'a',
      filePath: join(videosDir, 'a.mp4'),
      fileName: 'a.mp4',
      createdAt: created,
      durationMs: 6000,
    })
    await lib.addRecording({
      id: 'b',
      filePath: join(videosDir, 'b.mp4'),
      fileName: 'b.mp4',
      createdAt: created,
      durationMs: 2000,
    })
  }, 60_000)
  afterAll(async () => {
    await rm(dir, { recursive: true, force: true })
  })

  it('coupe, assemble un clip sans son, garde l’original et y revient', async () => {
    const { track, source } = await service.addClip('a', 'b')
    expect(source).toMatchObject({ videoId: 'b', durationMs: 2000 })
    const plan: EditPlan = {
      ...initialPlan(6000),
      clips: [
        { id: 'c1', track: SELF, start: 0, end: 2000 },
        { id: 'c2', track: SELF, start: 4000, end: 6000 },
        { id: 'c3', track, start: 0, end: 2000 },
      ],
      sources: { [track]: source },
    }
    const edited = await service.apply('a', plan)
    expect(edited.edited).toBe(true)
    expect(edited.durationMs).toBeGreaterThan(5800)
    expect(edited.durationMs).toBeLessThan(6200)
    expect(progress.at(-1)).toBeNull()
    const info = await lib.editInfo('a')
    expect(info.sourcePath).not.toBe(info.filePath)
    await access(info.sourcePath)
    expect((await probeAudio(info.filePath)).hasAudio).toBe(true)

    const reverted = await service.apply('a', initialPlan(6000))
    expect(reverted.edited).toBe(false)
    expect(reverted.durationMs).toBeGreaterThan(5900)
    const after = await lib.editInfo('a')
    expect(after.sourcePath).toBe(after.filePath)
    await expect(access(join(dir, 'originaux', 'a'))).rejects.toThrow()
    expect((await readFile(after.filePath)).length).toBeGreaterThan(1000)
  }, 120_000)

  it('zooms seuls : la vidéo est rendue, agrandie au milieu du zoom', async () => {
    const plan: EditPlan = {
      ...initialPlan(6000),
      zooms: [{ id: 'z1', start: 1000, end: 4000, x: 0.75, y: 0.25, scale: 2 }],
    }
    const edited = await service.apply('a', plan)
    expect(edited.edited).toBe(true)
    expect(edited.durationMs).toBeGreaterThan(5900)
    const info = await lib.editInfo('a')
    expect(info.edit?.zooms).toHaveLength(1)
    // Image à 2,5 s : quart haut droit de testsrc agrandi (bande blanche à droite de la mire).
    const pixel = (file: string, t: number, x: number, y: number) => {
      const r = spawnSync(ffmpegBinary(), [
        '-v',
        'error',
        '-ss',
        String(t),
        '-i',
        file,
        '-frames:v',
        '1',
        '-vf',
        `crop=2:2:${x}:${y},format=rgb24`,
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgb24',
        '-',
      ])
      if (!r.stdout.length) throw new Error(String(r.stderr) + String(r.error))
      return [...r.stdout.subarray(0, 3)]
    }
    const before = pixel(info.sourcePath, 2.5, 160, 45)
    const after = pixel(info.filePath, 2.5, 160, 45)
    expect(after).not.toEqual(before)
    // Hors du zoom, l'image est la même.
    const still = pixel(info.filePath, 0.3, 160, 45)
    const orig = pixel(info.sourcePath, 0.3, 160, 45)
    expect(Math.abs(still[0]! - orig[0]!)).toBeLessThan(40)
    await service.apply('a', initialPlan(6000))
  }, 120_000)

  it('refuse un montage invalide', async () => {
    await expect(service.apply('a', { ...initialPlan(6000), clips: [] })).rejects.toThrow(
      /au moins un clip/,
    )
    await expect(
      service.apply('a', {
        ...initialPlan(6000),
        clips: [{ id: 'x', track: 'inconnue', start: 0, end: 10 }],
      }),
    ).rejects.toThrow(/invalide/)
  })
})
