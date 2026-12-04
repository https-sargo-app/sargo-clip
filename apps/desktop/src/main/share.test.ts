import { spawnSync } from 'node:child_process'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EMAIL_LIMIT_BYTES, formatSize, shareFileName } from '../shared/share'
import { ffmpegBinary } from './ffmpeg'
import { DEFAULT_STYLE } from '../shared/transcript'
import {
  audioArgs,
  brandedArgs,
  brandedTranscoder,
  brandLayout,
  clipboardFileFormat,
  cropRegion,
  exportDimensions,
  gifArgs,
  shareDimensions,
  videoGraph,
  ShareService,
  uniqueTarget,
  type Transcoder,
} from './share'

const assets = {
  watermark: join(import.meta.dirname, '..', '..', 'resources', 'marque', 'filigrane.png'),
  endCard: join(import.meta.dirname, '..', '..', 'resources', 'marque', 'carton.png'),
  fontsDir: join(import.meta.dirname, '..', '..', 'resources', 'polices'),
}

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
    expect(shareFileName('Fin.  ', 'original')).toBe('Fin.mp4')
    // Lot 9 : autres formats.
    expect(shareFileName('Démo', 'vertical-center')).toBe('Démo (9x16).mp4')
    expect(shareFileName('Démo', 'square-fit+cc')).toBe('Démo (carré, sous-titres).mp4')
    expect(shareFileName('Démo', 'optimized+cc')).toBe('Démo (720p, sous-titres).mp4')
    expect(shareFileName('Démo', 'gif-12000')).toBe('Démo (extrait).gif')
    expect(shareFileName('Démo', 'audio')).toBe('Démo.m4a')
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

describe('mention Sargo Digital dans les vidéos partagées', () => {
  it('dimensions : originale paire, optimisée 720p au plus et jamais agrandie', () => {
    expect(shareDimensions('original', 1013, 701)).toEqual({ w: 1014, h: 702 })
    expect(shareDimensions('optimized', 1920, 1080)).toEqual({ w: 1280, h: 720 })
    expect(shareDimensions('optimized', 1440, 900)).toEqual({ w: 1152, h: 720 })
    expect(shareDimensions('optimized', 640, 480)).toEqual({ w: 640, h: 480 })
  })

  it('taille du filigrane et du carton proportionnelle à la vidéo', () => {
    expect(brandLayout(1920, 1080)).toEqual({ watermarkHeight: 72, margin: 32, cardWidth: 1190 })
    expect(brandLayout(1280, 720).watermarkHeight).toBe(48)
    // Vidéo très large (fenêtre panoramique) : le carton tient en hauteur.
    const wide = brandLayout(3000, 400)
    expect(wide.cardWidth / (1600 / 688)).toBeLessThanOrEqual(400)
  })

  it('arguments ffmpeg : filigrane, carton de fin de 3 s, son coupé à la fin', () => {
    const job = {
      input: 'in.mp4',
      output: 'out.mp4',
      width: 1920,
      height: 1080,
      hasAudio: true,
      assets,
    }
    const original = brandedArgs({ ...job, quality: 'original' }).join(' ')
    expect(original).toContain('overlay=W-w-32:H-h-32')
    expect(original).toContain('color=c=0x0A0A0A:s=1920x1080:r=30:d=3.000')
    expect(original).toContain('anullsrc=r=48000:cl=stereo,atrim=duration=3.000')
    expect(original).toContain('concat=n=2:v=1:a=1')
    expect(original).toContain('-crf 20')
    expect(original).toContain('-movflags +faststart')
    const optimized = brandedArgs({ ...job, quality: 'optimized' }).join(' ')
    expect(optimized).toContain('scale=1280:720')
    expect(optimized).toContain('-crf 28')
    expect(optimized).toContain('-b:a 96k')
    const silent = brandedArgs({ ...job, quality: 'original', hasAudio: false }).join(' ')
    expect(silent).toContain('concat=n=2:v=1:a=0')
    expect(silent).not.toContain('-c:a')
  })

  it('produit réellement la vidéo partagée (ffmpeg embarqué), avec et sans son', async () => {
    const make = (name: string, extra: string[]) => {
      const file = join(dir, name)
      const gen = spawnSync(ffmpegBinary(), [
        '-hide_banner',
        '-y',
        '-f',
        'lavfi',
        '-i',
        'testsrc=size=1440x900:rate=30:duration=2',
        ...extra,
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        file,
      ])
      expect(gen.status).toBe(0)
      return file
    }
    const withSound = make('son.mp4', ['-f', 'lavfi', '-i', 'sine=duration=2', '-c:a', 'aac'])
    const silent = make('muet.mp4', [])
    const transcode = brandedTranscoder(assets)
    const info = (file: string) =>
      spawnSync(ffmpegBinary(), ['-hide_banner', '-i', file], { encoding: 'utf8' }).stderr

    const progress: number[] = []
    const optimized = join(dir, 'optimisee.mp4')
    await transcode(
      { input: withSound, output: optimized, quality: 'optimized', durationMs: 2000 },
      (r) => progress.push(r),
    )
    expect(info(optimized)).toMatch(/Video: h264.*1152x720/)
    expect(info(optimized)).toMatch(/Audio: aac/)
    // 2 s de vidéo + 3 s de carton de fin.
    expect(info(optimized)).toMatch(/Duration: 00:00:0(4\.[89]|5\.[01])/)
    expect(progress.length).toBeGreaterThan(0)

    const original = join(dir, 'originale.mp4')
    await transcode(
      { input: silent, output: original, quality: 'original', durationMs: 2000 },
      () => undefined,
    )
    expect(info(original)).toMatch(/Video: h264.*1440x900/)
    expect(info(original)).not.toMatch(/Audio:/)

    // Dernière image : carton de fin sur fond encre (pixel du coin quasi noir).
    const frame = spawnSync(
      ffmpegBinary(),
      [
        '-hide_banner',
        '-sseof',
        '-0.5',
        '-i',
        original,
        '-frames:v',
        '1',
        '-vf',
        'crop=8:8:0:0,scale=1:1',
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgb24',
        '-',
      ],
      { encoding: 'buffer' },
    ).stdout
    expect(Math.max(...frame)).toBeLessThan(24)
  }, 60_000)
})

describe('autres formats (lot 9)', () => {
  const v = (shape: 'vertical' | 'square', framing: 'left' | 'center' | 'right' | 'fit') => ({
    kind: 'video' as const,
    quality: 'original' as const,
    shape,
    framing,
    captions: false,
  })

  it('recadrage 9:16 et carré : bande gauche, centre ou droite', () => {
    expect(cropRegion(v('vertical', 'center'), 1920, 1080)).toEqual({
      cw: 608,
      ch: 1080,
      x: 656,
      y: 0,
    })
    expect(cropRegion(v('vertical', 'left'), 1920, 1080).x).toBe(0)
    expect(cropRegion(v('vertical', 'right'), 1920, 1080).x).toBe(1312)
    expect(cropRegion(v('square', 'center'), 1440, 900)).toEqual({ cw: 900, ch: 900, x: 270, y: 0 })
    // Image déjà plus haute que large : bande horizontale centrée.
    expect(cropRegion(v('square', 'center'), 720, 1280)).toEqual({ cw: 720, ch: 720, x: 0, y: 280 })
  })

  it('dimensions exportées : résolution d’origine, 1920 px de haut au plus', () => {
    expect(exportDimensions('vertical-center', 1920, 1080)).toEqual({ w: 608, h: 1080 })
    expect(exportDimensions('vertical-fit', 1920, 1080)).toEqual({ w: 608, h: 1080 })
    expect(exportDimensions('square-left+cc', 3840, 2160)).toEqual({ w: 1920, h: 1920 })
    expect(exportDimensions('optimized+cc', 1920, 1080)).toEqual({ w: 1280, h: 720 })
    expect(exportDimensions('original', 1441, 901)).toEqual({ w: 1442, h: 902 })
  })

  it('graphe de l’image : recadrage, fond flou, sous-titres', () => {
    expect(videoGraph('original', 1920, 1080)).toEqual([
      '[0:v]scale=1920:1080,setsar=1,fps=30,format=yuv420p[base]',
    ])
    expect(videoGraph('vertical-left', 1920, 1080)[0]).toContain('crop=608:1080:0:0,scale=608:1080')
    const fit = videoGraph('square-fit+cc', 1920, 1080, { ass: 'a.ass', fontsDir: 'polices' })
    expect(fit[0]).toBe('[0:v]split[fa][fb]')
    expect(fit.join(';')).toContain('gblur=sigma=24')
    expect(fit.at(-1)).toContain('subtitles=a.ass:fontsdir=polices,format=yuv420p[base]')
  })

  it('GIF : extrait de 10 s au plus, 480 px, palette ; audio : M4A sans image', () => {
    const gif = gifArgs({
      input: 'in.mp4',
      output: 'out.gif',
      startMs: 55_000,
      width: 1920,
      height: 1080,
      durationMs: 60_000,
      assets,
    }).join(' ')
    expect(gif).toContain('-ss 55.000 -t 5.000 -i in.mp4')
    expect(gif).toContain('fps=12,scale=480:270:flags=lanczos')
    expect(gif).toContain('palettegen')
    expect(gif).toContain('-loop 0')
    const audio = audioArgs({ input: 'in.mp4', output: 'out.m4a' }).join(' ')
    expect(audio).toContain('-vn -map 0:a:0 -af loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000')
    expect(audio).toContain('-c:a aac -b:a 160k')
  })

  it('volume harmonisé (lot 10) : un son trop faible est remonté vers −16 LUFS', async () => {
    const job = {
      input: 'in.mp4',
      output: 'out.mp4',
      quality: 'original',
      width: 1280,
      height: 720,
      hasAudio: true,
      assets,
    }
    expect(brandedArgs(job).join(' ')).toContain(
      '[0:a]loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,',
    )
    const quiet = join(dir, 'faible.mp4')
    const gen = spawnSync(ffmpegBinary(), [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      'testsrc=size=320x180:rate=30:duration=4',
      '-f',
      'lavfi',
      '-i',
      'sine=frequency=440:duration=4,volume=0.02',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      quiet,
    ])
    expect(gen.status).toBe(0)
    const mean = (file: string) => {
      const out = spawnSync(
        ffmpegBinary(),
        ['-hide_banner', '-i', file, '-af', 'volumedetect', '-vn', '-f', 'null', '-'],
        { encoding: 'utf8' },
      ).stderr
      return Number(/mean_volume: (-?[\d.]+) dB/.exec(out)?.[1])
    }
    const m4a = join(dir, 'harmonise.m4a')
    await brandedTranscoder(assets)(
      { input: quiet, output: m4a, quality: 'audio', durationMs: 4000 },
      () => undefined,
    )
    expect(mean(quiet)).toBeLessThan(-35)
    expect(mean(m4a)).toBeGreaterThan(-24)
  }, 60_000)

  it('produit réellement GIF, audio, vidéo verticale sous-titrée (ffmpeg embarqué)', async () => {
    const input = join(dir, 'source.mp4')
    const gen = spawnSync(ffmpegBinary(), [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      'testsrc=size=1280x720:rate=30:duration=2',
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
    const transcode = brandedTranscoder(assets)
    const info = (file: string) =>
      spawnSync(ffmpegBinary(), ['-hide_banner', '-i', file], { encoding: 'utf8' }).stderr

    const gif = join(dir, 'extrait.gif')
    await transcode({ input, output: gif, quality: 'gif-500', durationMs: 2000 }, () => undefined)
    expect(info(gif)).toMatch(/Video: gif.*480x270/)

    const m4a = join(dir, 'son.m4a')
    await transcode({ input, output: m4a, quality: 'audio', durationMs: 2000 }, () => undefined)
    expect(info(m4a)).toMatch(/Audio: aac/)
    expect(info(m4a)).not.toMatch(/Video:/)

    const out = join(dir, 'verticale.mp4')
    const style = { ...DEFAULT_STYLE, position: 'middle' as const, size: 40 }
    const captions = { lines: [{ id: 'a', start: 0, end: 2000, text: 'Bonjour' }], style }
    await transcode(
      { input, output: out, quality: 'vertical-center+cc', durationMs: 2000, captions },
      () => undefined,
    )
    expect(info(out)).toMatch(/Video: h264.*406x720/)
    // Le dossier de travail est supprimé ; seule la vidéo reste.
    expect(await readdir(dir)).toEqual(['extrait.gif', 'son.m4a', 'source.mp4', 'verticale.mp4'])
    // Au centre de l'image : la boîte des sous-titres (encre), et non la mire de couleurs.
    const sample = (file: string, extra: string[] = []) =>
      spawnSync(
        ffmpegBinary(),
        [
          '-hide_banner',
          '-ss',
          '1',
          ...extra,
          '-i',
          file,
          '-frames:v',
          '1',
          '-vf',
          'crop=4:4:(iw-4)/2:(ih/2)-14,scale=1:1',
          '-f',
          'rawvideo',
          '-pix_fmt',
          'gray',
          '-',
        ],
        { encoding: 'buffer' },
      ).stdout
    const plain = join(dir, 'sans.mp4')
    await transcode(
      { input, output: plain, quality: 'vertical-center', durationMs: 2000 },
      () => undefined,
    )
    expect(sample(out)[0]).not.toBe(sample(plain)[0])

    await expect(
      transcode(
        { input, output: join(dir, 'x.mp4'), quality: 'original+cc', durationMs: 2000 },
        () => undefined,
      ),
    ).rejects.toThrow('pas encore de sous-titres')
  }, 60_000)
})

describe('ShareService', () => {
  async function source(title = 'Démo', updatedAt = '2026-12-02T10:00:00Z') {
    const filePath = join(dir, 'Sargo Clip 2026-12-02 10-00-00.mp4')
    await writeFile(filePath, 'contenu original')
    return { id: 'v1', title, filePath, durationMs: 2000, updatedAt }
  }
  const fakeTranscode = vi.fn<Transcoder>(async ({ output, quality }, onProgress) => {
    onProgress(0.5)
    await writeFile(output, quality === 'original' ? 'originale marquée' : '720p')
  })

  it('chaque qualité est convertie une seule fois, nommée d’après le titre', async () => {
    fakeTranscode.mockClear()
    const svc = new ShareService(join(dir, 'partage'), fakeTranscode)
    const src = await source()
    expect(await svc.peek(src, 'original')).toBeNull()
    const original = await svc.prepare(src, 'original')
    expect(original.fileName).toBe('Démo.mp4')
    expect(await readFile(original.filePath, 'utf8')).toBe('originale marquée')
    expect(fakeTranscode).toHaveBeenLastCalledWith(
      expect.objectContaining({ input: src.filePath, quality: 'original', durationMs: 2000 }),
      expect.any(Function),
    )

    expect(await svc.peek(src, 'optimized')).toBeNull()
    const progress: number[] = []
    const [a, b] = await Promise.all([
      svc.prepare(src, 'optimized', (r) => progress.push(r)),
      svc.prepare(src, 'optimized'),
    ])
    expect(a).toEqual(b)
    expect(a).toMatchObject({ fileName: 'Démo (720p).mp4', sizeBytes: 4 })
    expect(fakeTranscode).toHaveBeenCalledTimes(2)
    expect(progress).toEqual([0.5, 1])
    await svc.prepare(src, 'optimized')
    await svc.prepare(src, 'original')
    expect(fakeTranscode).toHaveBeenCalledTimes(2)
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
    const svc = new ShareService(join(dir, 'partage'), async ({ output }) => {
      await writeFile(output, 'à moitié')
      throw new Error('ffmpeg')
    })
    const src = await source()
    await expect(svc.prepare(src, 'optimized')).rejects.toThrow('ffmpeg')
    expect(await svc.peek(src, 'optimized')).toBeNull()
  })
})
