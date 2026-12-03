import { spawn } from 'node:child_process'
import { access, copyFile, mkdir, readdir, rm, stat } from 'node:fs/promises'
import { basename, dirname, extname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { END_CARD_MS } from '../shared/brand'
import { OPTIMIZED_HEIGHT, shareFileName, type ShareFile, type ShareQuality } from '../shared/share'
import { ffmpegBinary, parseProgressMs } from './ffmpeg'
import { probeShareInput } from './media-tools'

/** Images de la mention « Créé par Sargo Digital » (scripts/marque.mjs). */
export interface BrandAssets {
  /** Pastille du coin bas droit. */
  watermark: string
  /** Bloc de texte du carton de fin, posé sur un fond encre. */
  endCard: string
}

export interface BrandedJob {
  input: string
  output: string
  quality: ShareQuality
  /** Dimensions de la vidéo d'origine. */
  width: number
  height: number
  hasAudio: boolean
  assets: BrandAssets
}

const even = (n: number) => Math.max(2, Math.round(n / 2) * 2)

/** Dimensions du fichier partagé : celles d'origine, ou 720 px de haut au plus (« Optimisée »). */
export function shareDimensions(quality: ShareQuality, width: number, height: number) {
  if (quality === 'original' || height <= OPTIMIZED_HEIGHT)
    return { w: even(width), h: even(height) }
  return { w: even((width * OPTIMIZED_HEIGHT) / height), h: OPTIMIZED_HEIGHT }
}

/** Taille des images de la marque, d'après les dimensions de la vidéo partagée. */
export function brandLayout(w: number, h: number) {
  const base = Math.min(w, h * (16 / 9))
  return {
    /** Hauteur du filigrane : 72 px en 1080p (texte lisible même en 720p). */
    watermarkHeight: even(Math.max(28, (base * 72) / 1920)),
    margin: Math.round(Math.max(8, (base * 32) / 1920)),
    /** Largeur du bloc du carton de fin, qui doit tenir en hauteur (image 1600 × 688). */
    cardWidth: even(Math.min(w * 0.62, h * 0.7 * (1600 / 688))),
  }
}

/**
 * Vidéo partagée (décision du 3 déc. 2026) : filigrane « Créé par Sargo Digital » en bas à
 * droite pendant toute la vidéo, puis carton de fin de 3 s (fond encre, invitation à
 * télécharger Sargo Clip, son coupé). H.264 + AAC, lecture progressive.
 * - originale : dimensions d'origine, qualité proche de l'original (CRF 20) ;
 * - optimisée : 720p au plus (jamais agrandie), plus compressée, son 96 kb/s.
 */
export function brandedArgs(job: BrandedJob): string[] {
  const { w, h } = shareDimensions(job.quality, job.width, job.height)
  const { watermarkHeight, margin, cardWidth } = brandLayout(w, h)
  const seconds = (END_CARD_MS / 1000).toFixed(3)
  const graph = [
    `[0:v]scale=${w}:${h},setsar=1,fps=30,format=yuv420p[base]`,
    `[1:v]scale=-2:${watermarkHeight}[wm]`,
    `[base][wm]overlay=W-w-${margin}:H-h-${margin},format=yuv420p[main]`,
    `color=c=0x0A0A0A:s=${w}x${h}:r=30:d=${seconds}[bg]`,
    `[2:v]scale=${cardWidth}:-2[card]`,
    `[bg][card]overlay=(W-w)/2:(H-h)/2,setsar=1,format=yuv420p[end]`,
  ]
  if (job.hasAudio) {
    graph.push(
      '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[a0]',
      `anullsrc=r=48000:cl=stereo,atrim=duration=${seconds}[a1]`,
      '[main][a0][end][a1]concat=n=2:v=1:a=1[v][a]',
    )
  } else {
    graph.push('[main][end]concat=n=2:v=1:a=0[v]')
  }
  const optimized = job.quality === 'optimized'
  return [
    '-hide_banner',
    '-nostdin',
    '-y',
    '-i',
    job.input,
    '-i',
    job.assets.watermark,
    '-i',
    job.assets.endCard,
    '-filter_complex',
    graph.join(';'),
    '-map',
    '[v]',
    ...(job.hasAudio ? ['-map', '[a]', '-c:a', 'aac', '-b:a', optimized ? '96k' : '160k'] : []),
    '-c:v',
    'libx264',
    '-preset',
    optimized ? 'medium' : 'veryfast',
    '-crf',
    optimized ? '28' : '20',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    '-progress',
    'pipe:1',
    '-nostats',
    job.output,
  ]
}

export type Transcoder = (
  src: { input: string; output: string; quality: ShareQuality; durationMs: number },
  onProgress: (ratio: number) => void,
) => Promise<void>

/** Lance ffmpeg ; avancement de 0 à 1 d'après `-progress`. */
export function runFfmpeg(
  args: string[],
  durationMs: number,
  onProgress: (ratio: number) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegBinary(), args, { windowsHide: true })
    let pending = ''
    let stderr = ''
    child.stdout.setEncoding('utf8')
    child.stdout.on('data', (d: string) => {
      pending += d
      const lines = pending.split('\n')
      pending = lines.pop() ?? ''
      for (const line of lines) {
        const ms = parseProgressMs(line)
        if (ms !== null && durationMs > 0) onProgress(Math.min(0.99, ms / durationMs))
      }
    })
    child.stderr.setEncoding('utf8')
    child.stderr.on('data', (d: string) => (stderr = (stderr + d).slice(-4000)))
    child.on('error', reject)
    child.on('close', (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`ffmpeg a échoué (code ${code}) : ${stderr.trim().split('\n').pop()}`)),
    )
  })
}

/** Conversion avec la mention Sargo Digital, par le ffmpeg embarqué. */
export function brandedTranscoder(assets: BrandAssets): Transcoder {
  return async ({ input, output, quality, durationMs }, onProgress) => {
    const info = await probeShareInput(input)
    if (!info.dimensions) throw new Error('Dimensions de la vidéo illisibles.')
    const args = brandedArgs({
      input,
      output,
      quality,
      width: info.dimensions.width,
      height: info.dimensions.height,
      hasAudio: info.hasAudio,
      assets,
    })
    await runFfmpeg(args, durationMs + END_CARD_MS, onProgress)
  }
}

/** Ce que le service de partage doit savoir d'une vidéo. */
export interface ShareSource {
  id: string
  title: string
  filePath: string
  durationMs: number
  updatedAt: string
}

/**
 * Données à placer dans le presse-papiers pour « Copier la vidéo », selon la plateforme :
 * - macOS : URL de fichier (`public.file-url`), acceptée par le Finder, Mail, Slack… ;
 * - Windows : chemin en UTF-16 (`FileNameW`) ;
 * - Linux : liste d'URI (`text/uri-list`), comprise par les gestionnaires de fichiers.
 */
export function clipboardFileFormat(
  platform: string,
  path: string,
): { format: string; data: Buffer } {
  const url = pathToFileURL(path).href
  if (platform === 'darwin') return { format: 'public.file-url', data: Buffer.from(url, 'utf8') }
  if (platform === 'win32')
    return { format: 'FileNameW', data: Buffer.from(`${path}\0`, 'utf16le') }
  return { format: 'text/uri-list', data: Buffer.from(`${url}\r\n`, 'utf8') }
}

/** Type MIME d'Electron pour écrire un format brut du presse-papiers du système. */
export const osClipboardType = (format: string) =>
  `electron application/osclipboard;format="${format}"`

/** Ajoute « (2) », « (3) »… pour ne jamais écraser un fichier existant. */
export async function uniqueTarget(dir: string, fileName: string): Promise<string> {
  const ext = extname(fileName)
  const base = basename(fileName, ext)
  for (let i = 1; ; i++) {
    const candidate = join(dir, i === 1 ? fileName : `${base} (${i})${ext}`)
    const taken = await access(candidate).then(
      () => true,
      () => false,
    )
    if (!taken) return candidate
  }
}

/** À augmenter quand les images ou la mise en page de la mention changent (vide le cache). */
export const BRAND_REVISION = 1

/**
 * Prépare les fichiers à partager, nommés d'après le titre (le destinataire voit
 * « Démonstration du produit.mp4 » plutôt qu'un nom technique). Cache dans `cacheDir/<id>/`.
 */
export class ShareService {
  private readonly pending = new Map<string, Promise<ShareFile>>()

  constructor(
    private readonly cacheDir: string,
    private readonly transcode: Transcoder,
  ) {}

  private dir(id: string) {
    return join(this.cacheDir, id)
  }

  /**
   * Version du cache : change quand le titre ou le fichier change, ou quand la mention
   * Sargo Digital évolue (`BRAND_REVISION`).
   */
  private tag(src: ShareSource) {
    return `${new Date(src.updatedAt).getTime()}-m${BRAND_REVISION}`
  }

  /** Fichier prêt si déjà préparé, sans rien lancer. */
  async peek(src: ShareSource, quality: ShareQuality): Promise<ShareFile | null> {
    const path = join(this.dir(src.id), this.tag(src), shareFileName(src.title, quality))
    const s = await stat(path).catch(() => null)
    return s ? { quality, filePath: path, fileName: basename(path), sizeBytes: s.size } : null
  }

  /** Prépare (une seule fois à la fois par vidéo et qualité) et renvoie le fichier. */
  prepare(
    src: ShareSource,
    quality: ShareQuality,
    onProgress: (r: number) => void = () => undefined,
  ) {
    const key = `${src.id}:${quality}:${this.tag(src)}`
    let job = this.pending.get(key)
    if (!job) {
      job = this.build(src, quality, onProgress).finally(() => this.pending.delete(key))
      this.pending.set(key, job)
    }
    return job
  }

  private async build(src: ShareSource, quality: ShareQuality, onProgress: (r: number) => void) {
    const ready = await this.peek(src, quality)
    if (ready) return ready
    // Anciennes versions (titre renommé, vidéo modifiée) supprimées.
    for (const old of await readdir(this.dir(src.id)).catch(() => [] as string[])) {
      if (old !== this.tag(src))
        await rm(join(this.dir(src.id), old), { recursive: true, force: true })
    }
    const target = join(this.dir(src.id), this.tag(src), shareFileName(src.title, quality))
    await mkdir(dirname(target), { recursive: true })
    // Toujours converti : la mention Sargo Digital est incrustée dans chaque fichier partagé.
    const tmp = `${target}.partiel.mp4`
    try {
      await this.transcode(
        { input: src.filePath, output: tmp, quality, durationMs: src.durationMs },
        onProgress,
      )
      await copyFile(tmp, target)
    } finally {
      await rm(tmp, { force: true })
    }
    onProgress(1)
    const s = await stat(target)
    return { quality, filePath: target, fileName: basename(target), sizeBytes: s.size }
  }

  /** Supprime les copies des vidéos qui n'existent plus. */
  async prune(keepIds: ReadonlySet<string>): Promise<void> {
    for (const id of await readdir(this.cacheDir).catch(() => [] as string[])) {
      if (!keepIds.has(id)) await rm(this.dir(id), { recursive: true, force: true })
    }
  }

  async remove(id: string): Promise<void> {
    await rm(this.dir(id), { recursive: true, force: true })
  }
}
