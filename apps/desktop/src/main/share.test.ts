import { spawnSync } from 'node:child_process'
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EMAIL_LIMIT_BYTES, formatSize, shareFileName } from '../shared/share'
import { ffmpegBinary } from './ffmpeg'
import {
  clipboardFileFormat,
  optimizeArgs,
  optimizeWithFfmpeg,
  ShareService,
  uniqueTarget,
} from './share'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-share-'))
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

describe('noms et tailles', () => {
  it('nomme le fichier d’après le titre, sans caractères interdits', () => {
    expect(shareFileName('Démonstration du produit', 'original')).toBe(
      'Démonstration du produit.mp4',
    )
    expect(shareFileName('Démonstration du produit', 'optimized')).toBe(
      'Démonstration du produit (720p).mp4',
    )
    expect(shareFileName('Q3 : bilan / relances ?', 'original')).toBe('Q3 - bilan - relances -.mp4')
    expect(shareFileName('Fin.  ', 'original', '.mov')).toBe('Fin.mov')
    expect(shareFileName('a\u0001b', 'original')).toBe('a-b.mp4')
    expect(shareFileName('   ', 'original')).toBe('Vidéo.mp4')
  })
  it('affiche le poids en français', () => {
    expect(formatSize(18.44 * 1024 * 1024)).toMatch(/^18 Mo$/)
    expect(formatSize(3.25 * 1024 * 1024)).toBe('3,3 Mo')
    expect(formatSize(1.5 * 1024 ** 3)).toBe('1,5 Go')
    expect(EMAIL_LIMIT_BYTES).toBe(25 * 1024 * 1024)
  })
  it('ne remplace jamais un fichier existant', async () => {
    await writeFile(join(dir, 'Démo.mp4'), '')
    await writeFile(join(dir, 'Démo (2).mp4'), '')
    expect(await uniqueTarget(dir, 'Démo.mp4')).toBe(join(dir, 'Démo (3).mp4'))
  })
})

describe('presse-papiers : format natif par plateforme', () => {
  it('macOS : URL de fichier ; Windows : chemin UTF-16 ; Linux : liste d’URI', () => {
    const mac = clipboardFileFormat('darwin', '/Users/a/Démo client.mp4')
    expect(mac.format).toBe('public.file-url')
    expect(mac.data.toString('utf8')).toBe('file:///Users/a/D%C3%A9mo%20client.mp4')
    const win = clipboardFileFormat('win32', 'C:\\Vidéos\\Démo.mp4')
    expect(win.format).toBe('FileNameW')
    expect(win.data.toString('utf16le')).toBe('C:\\Vidéos\\Démo.mp4\0')
    const linux = clipboardFileFormat('linux', '/home/a/Démo.mp4')
    expect(linux).toEqual({
      format: 'text/uri-list',
      data: Buffer.from('file:///home/a/D%C3%A9mo.mp4\r\n'),
    })
  })
})

describe('version optimisée (720p)', () => {
  it('arguments ffmpeg : 720p au plus, jamais agrandie, son 96 kb/s, lecture progressive', () => {
    const args = optimizeArgs('in.mp4', 'out.mp4').join(' ')
    expect(args).toContain("scale=-2:'min(720,ih)'")
    expect(args).toContain('-crf 28')
    expect(args).toContain('-b:a 96k')
    expect(args).toContain('-movflags +faststart')
  })

  it('convertit réellement en 720p (ffmpeg embarqué)', async () => {
    const input = join(dir, 'in.mp4')
    const gen = spawnSync(ffmpegBinary(), [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      'testsrc=size=1440x900:rate=25:duration=2',
      '-f',
      'lavfi',
      '-i',
      'sine=duration=2',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      input,
    ])
    expect(gen.status).toBe(0)
    const output = join(dir, 'out.mp4')
    const progress: number[] = []
    await optimizeWithFfmpeg(input, output, 2000, (r) => progress.push(r))
    const info = spawnSync(ffmpegBinary(), ['-hide_banner', '-i', output], {
      encoding: 'utf8',
    }).stderr
    expect(info).toMatch(/Video: h264.*1152x720/)
    expect(info).toMatch(/Audio: aac/)
    expect(progress.length).toBeGreaterThan(0)
  }, 30_000)
})

describe('ShareService', () => {
  async function source(title = 'Démo', updatedAt = '2026-12-02T10:00:00Z') {
    const filePath = join(dir, 'Sargo Clip 2026-12-02 10-00-00.mp4')
    await writeFile(filePath, 'contenu original')
    return { id: 'v1', title, filePath, durationMs: 2000, updatedAt }
  }
  const fakeTranscode = vi.fn(
    async (_i: string, out: string, _d: number, onProgress: (r: number) => void) => {
      onProgress(0.5)
      await writeFile(out, '720p')
    },
  )

  it('original nommé d’après le titre (lien physique), 720p converti une seule fois', async () => {
    fakeTranscode.mockClear()
    const svc = new ShareService(join(dir, 'partage'), fakeTranscode)
    const src = await source()
    const original = await svc.prepare(src, 'original')
    expect(original.fileName).toBe('Démo.mp4')
    expect(await readFile(original.filePath, 'utf8')).toBe('contenu original')
    expect((await stat(original.filePath)).nlink).toBe(2)

    expect(await svc.peek(src, 'optimized')).toBeNull()
    const progress: number[] = []
    const [a, b] = await Promise.all([
      svc.prepare(src, 'optimized', (r) => progress.push(r)),
      svc.prepare(src, 'optimized'),
    ])
    expect(a).toEqual(b)
    expect(a).toMatchObject({ fileName: 'Démo (720p).mp4', sizeBytes: 4 })
    expect(fakeTranscode).toHaveBeenCalledTimes(1)
    expect(progress).toEqual([0.5, 1])
    await svc.prepare(src, 'optimized')
    expect(fakeTranscode).toHaveBeenCalledTimes(1)
  })

  it('renommer la vidéo remplace les anciennes copies ; nettoyage des vidéos supprimées', async () => {
    const svc = new ShareService(join(dir, 'partage'), fakeTranscode)
    const src = await source()
    await svc.prepare(src, 'original')
    const renamed = { ...src, title: 'Relance clients', updatedAt: '2026-12-02T11:00:00Z' }
    const file = await svc.prepare(renamed, 'original')
    expect(file.fileName).toBe('Relance clients.mp4')
    expect(await readdir(join(dir, 'partage', 'v1'))).toHaveLength(1)
    await svc.prune(new Set())
    expect(await readdir(join(dir, 'partage'))).toEqual([])
  })

  it('conversion en échec : aucun fichier partiel laissé', async () => {
    const svc = new ShareService(join(dir, 'partage'), async (_i, out) => {
      await writeFile(out, 'à moitié')
      throw new Error('ffmpeg')
    })
    const src = await source()
    await expect(svc.prepare(src, 'optimized')).rejects.toThrow('ffmpeg')
    expect(await svc.peek(src, 'optimized')).toBeNull()
  })
})
