import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { access, copyFile, mkdir, mkdtemp, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { basename, dirname, extname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { toAss } from '../shared/ass'
import { END_CARD_MS } from '../shared/brand'
import { t } from '../shared/i18n'
import {
  GIF_FPS,
  GIF_MS,
  GIF_WIDTH,
  OPTIMIZED_HEIGHT,
  parseFormat,
  shareFileName,
  type FormatSpec,
  type ShareFile,
  type ShareFormat,
  type ShareQuality,
} from '../shared/share'
import type { CaptionLine, CaptionStyle } from '../shared/transcript'
import { ffmpegBinary, LOUDNORM_FILTER, parseProgressMs } from './ffmpeg'
import { probeShareInput } from './media-tools'

/** Images de la mention « Créé par Sargo Digital » (scripts/marque.mjs). */
export interface BrandAssets {
  /** Pastille du coin bas droit. */
  watermark: string
  /** Bloc de texte du carton de fin, posé sur un fond encre. */
  endCard: string
  /** Police Inter (resources/polices) des sous-titres incrustés (lot 9). */
  fontsDir?: string
}

export interface BrandedJob {
  input: string
  output: string
  /** Format (clé, voir `parseFormat`) : « original », « optimized », « vertical-center+cc »… */
  quality: ShareFormat
  /** Dimensions de la vidéo d'origine. */
  width: number
  height: number
  hasAudio: boolean
  assets: BrandAssets
  /** Sous-titres incrustés : fichier ASS et dossier des polices, relatifs au dossier de travail. */
  subtitles?: { ass: string; fontsDir: string }
}

/** Sous-titres de la vidéo telle qu'elle est (montage compris), pour l'incrustation. */
export interface ShareCaptions {
  lines: CaptionLine[]
  style: CaptionStyle
}

type VideoSpec = Extract<FormatSpec, { kind: 'video' }>
const LANDSCAPE: VideoSpec = {
  kind: 'video',
  quality: 'original',
  shape: 'landscape',
  framing: 'center',
  captions: false,
}
const videoSpec = (format: ShareFormat): VideoSpec => {
  const spec = parseFormat(format)
  return spec?.kind === 'video' ? spec : LANDSCAPE
}
/** Hauteur maximale d'une vidéo verticale ou carrée. */
const SOCIAL_MAX = 1920

const even = (n: number) => Math.max(2, Math.round(n / 2) * 2)

/** Dimensions du fichier partagé : celles d'origine, ou 720 px de haut au plus (« Optimisée »). */
export function shareDimensions(quality: ShareQuality, width: number, height: number) {
  if (quality === 'original' || height <= OPTIMIZED_HEIGHT)
    return { w: even(width), h: even(height) }
  return { w: even((width * OPTIMIZED_HEIGHT) / height), h: OPTIMIZED_HEIGHT }
}

/**
 * Partie de l'image d'origine gardée pour une vidéo verticale ou carrée (lot 9) : bande
 * recadrée à gauche, au centre ou à droite ; « fit » : toute l'image, sur un fond flou.
 */
export function cropRegion(spec: VideoSpec, width: number, height: number) {
  const ratio = spec.shape === 'vertical' ? 9 / 16 : 1
  let cw = width
  let ch = height
  if (width / height > ratio) cw = Math.min(width, even(height * ratio))
  else ch = Math.min(height, even(width / ratio))
  const x =
    spec.framing === 'left'
      ? 0
      : spec.framing === 'right'
        ? width - cw
        : Math.round((width - cw) / 2)
  return { cw, ch, x: Math.max(0, x), y: Math.max(0, Math.round((height - ch) / 2)) }
}

/** Dimensions du fichier exporté selon le format. */
export function exportDimensions(format: ShareFormat, width: number, height: number) {
  const spec = videoSpec(format)
  if (spec.shape === 'landscape') return shareDimensions(spec.quality, width, height)
  const { cw, ch } = cropRegion(spec, width, height)
  const k = Math.min(1, SOCIAL_MAX / ch)
  return { w: even(cw * k), h: even(ch * k) }
}

/** Chaîne de filtres de l'image (entrée `[0:v]`, sortie `[base]`). */
export function videoGraph(
  format: ShareFormat,
  width: number,
  height: number,
  subtitles?: { ass: string; fontsDir: string },
): string[] {
  const spec = videoSpec(format)
  const { w, h } = exportDimensions(format, width, height)
  const subs = subtitles ? `,subtitles=${subtitles.ass}:fontsdir=${subtitles.fontsDir}` : ''
  const tail = `setsar=1,fps=30${subs},format=yuv420p[base]`
  if (spec.shape === 'landscape') return [`[0:v]scale=${w}:${h},${tail}`]
  if (spec.framing !== 'fit') {
    const { cw, ch, x, y } = cropRegion(spec, width, height)
    return [`[0:v]crop=${cw}:${ch}:${x}:${y},scale=${w}:${h},${tail}`]
  }
  return [
    '[0:v]split[fa][fb]',
    `[fa]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},gblur=sigma=24,eq=brightness=-0.08[fbg]`,
    `[fb]scale=${w}:${h}:force_original_aspect_ratio=decrease,setsar=1[ffg]`,
    `[fbg][ffg]overlay=(W-w)/2:(H-h)/2,${tail}`,
  ]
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
  const { w, h } = exportDimensions(job.quality, job.width, job.height)
  const { watermarkHeight, margin, cardWidth } = brandLayout(w, h)
  const seconds = (END_CARD_MS / 1000).toFixed(3)
  const graph = [
    ...videoGraph(job.quality, job.width, job.height, job.subtitles),
    `[1:v]scale=-2:${watermarkHeight}[wm]`,
    `[base][wm]overlay=W-w-${margin}:H-h-${margin},format=yuv420p[main]`,
    `color=c=0x0A0A0A:s=${w}x${h}:r=30:d=${seconds}[bg]`,
    `[2:v]scale=${cardWidth}:-2[card]`,
    `[bg][card]overlay=(W-w)/2:(H-h)/2,setsar=1,format=yuv420p[end]`,
  ]
  if (job.hasAudio) {
    graph.push(
      `[0:a]${LOUDNORM_FILTER},aformat=sample_rates=48000:channel_layouts=stereo[a0]`,
      `anullsrc=r=48000:cl=stereo,atrim=duration=${seconds}[a1]`,
      '[main][a0][end][a1]concat=n=2:v=1:a=1[v][a]',
    )
  } else {
    graph.push('[main][end]concat=n=2:v=1:a=0[v]')
  }
  const optimized = videoSpec(job.quality).quality === 'optimized'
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

/**
 * GIF animé (lot 9) : extrait de 10 s au plus à partir de `startMs`, 480 px de large au plus,
 * 12 images/s, palette optimisée, filigrane de la mention ; sans son ni carton de fin.
 */
export function gifArgs(job: {
  input: string
  output: string
  startMs: number
  width: number
  height: number
  durationMs: number
  assets: BrandAssets
}): string[] {
  const w = Math.min(GIF_WIDTH, even(job.width))
  const h = even((w * job.height) / job.width)
  const { watermarkHeight, margin } = brandLayout(w, h)
  const start = Math.max(0, Math.min(job.startMs, job.durationMs - 500))
  const length = Math.max(0.5, Math.min(GIF_MS, job.durationMs - start) / 1000)
  const graph = [
    `[0:v]fps=${GIF_FPS},scale=${w}:${h}:flags=lanczos,setsar=1[v]`,
    `[1:v]scale=-2:${even(watermarkHeight * 0.8)}[wm]`,
    `[v][wm]overlay=W-w-${margin}:H-h-${margin},split[ga][gb]`,
    '[ga]palettegen=stats_mode=diff[p]',
    '[gb][p]paletteuse=dither=bayer:bayer_scale=4',
  ]
  return [
    '-hide_banner',
    '-nostdin',
    '-y',
    '-ss',
    (start / 1000).toFixed(3),
    '-t',
    length.toFixed(3),
    '-i',
    job.input,
    '-i',
    job.assets.watermark,
    '-filter_complex',
    graph.join(';'),
    '-loop',
    '0',
    '-progress',
    'pipe:1',
    '-nostats',
    job.output,
  ]
}

/** Audio seul (lot 9) : AAC 160 kb/s dans un fichier M4A. */
export function audioArgs(job: { input: string; output: string }): string[] {
  return [
    '-hide_banner',
    '-nostdin',
    '-y',
    '-i',
    job.input,
    '-vn',
    '-map',
    '0:a:0',
    '-af',
    LOUDNORM_FILTER,
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-movflags',
    '+faststart',
    '-progress',
    'pipe:1',
    '-nostats',
    job.output,
  ]
}

export type Transcoder = (
  src: {
    input: string
    output: string
    quality: ShareFormat
    durationMs: number
    captions?: ShareCaptions | null
  },
  onProgress: (ratio: number) => void,
) => Promise<void>

/** Lance ffmpeg ; avancement de 0 à 1 d'après `-progress`. */
export function runFfmpeg(
  args: string[],
  durationMs: number,
  onProgress: (ratio: number) => void,
  options: { cwd?: string; env?: NodeJS.ProcessEnv } = {},
): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegBinary(), args, { windowsHide: true, ...options })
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
        : reject(
            new Error(
              t('principal.ffmpegEchec', {
                code: String(code),
                detail: stderr.trim().split('\n').pop() ?? '',
              }),
            ),
          ),
    )
  })
}

/** Conversion avec la mention Sargo Digital, par le ffmpeg embarqué. */
export function brandedTranscoder(assets: BrandAssets): Transcoder {
  return async ({ input, output, quality, durationMs, captions }, onProgress) => {
    const spec = parseFormat(quality) ?? LANDSCAPE
    const info = await probeShareInput(input)
    if (spec.kind === 'audio') {
      if (!info.hasAudio) throw new Error(t('principal.pasDeSon'))
      return runFfmpeg(audioArgs({ input, output }), durationMs, onProgress)
    }
    if (!info.dimensions) throw new Error(t('principal.dimensionsIllisibles'))
    const { width, height } = info.dimensions
    if (spec.kind === 'gif') {
      const args = gifArgs({
        input,
        output,
        startMs: spec.startMs,
        width,
        height,
        durationMs,
        assets,
      })
      return runFfmpeg(args, Math.min(GIF_MS, Math.max(500, durationMs - spec.startMs)), onProgress)
    }
    const job: BrandedJob = {
      input,
      output,
      quality,
      width,
      height,
      hasAudio: info.hasAudio,
      assets,
    }
    if (!spec.captions) return runFfmpeg(brandedArgs(job), durationMs + END_CARD_MS, onProgress)

    // Sous-titres incrustés : fichier ASS et police Inter dans un dossier de travail, où ffmpeg
    // est lancé (chemins relatifs : pas d'échappement des lettres de lecteur Windows).
    if (!captions?.lines.length) throw new Error(t('principal.pasDeSousTitres'))
    if (!assets.fontsDir) throw new Error(t('principal.policeIntrouvable'))
    const work = await mkdtemp(join(dirname(output), 'travail-'))
    try {
      const { w, h } = exportDimensions(quality, width, height)
      await writeFile(join(work, 'sous-titres.ass'), toAss(captions.lines, captions.style, w, h))
      await mkdir(join(work, 'polices'))
      for (const f of await readdir(assets.fontsDir))
        if (/\.(woff2?|ttf|otf)$/i.test(f))
          await copyFile(join(assets.fontsDir, f), join(work, 'polices', f))
      // Configuration de polices vide : seule la police embarquée est utilisée, hors connexion,
      // de la même façon sous Windows, macOS et Linux.
      await writeFile(
        join(work, 'fonts.conf'),
        '<?xml version="1.0"?>\n<!DOCTYPE fontconfig SYSTEM "fonts.dtd">\n<fontconfig><cachedir>cache</cachedir></fontconfig>\n',
      )
      const args = brandedArgs({
        ...job,
        subtitles: { ass: 'sous-titres.ass', fontsDir: 'polices' },
      })
      await runFfmpeg(args, durationMs + END_CARD_MS, onProgress, {
        cwd: work,
        env: { ...process.env, FONTCONFIG_FILE: join(work, 'fonts.conf') },
      })
    } finally {
      await rm(work, { recursive: true, force: true })
    }
  }
}

/** Ce que le service de partage doit savoir d'une vidéo. */
export interface ShareSource {
  id: string
  title: string
  filePath: string
  durationMs: number
  updatedAt: string
  /** Sous-titres, pour les formats « +cc » (le fichier en cache suit leurs modifications). */
  captions?: ShareCaptions | null
}

/** Dossier d'un format dans le cache ; avec sous-titres, il dépend de leur texte et style. */
function variantDir(src: ShareSource, format: ShareFormat): string {
  const name = format.replace(/[^a-z0-9-]/gi, '_')
  if (!parseFormat(format) || !format.endsWith('+cc')) return name
  const hash = createHash('sha1')
    .update(JSON.stringify(src.captions ?? null))
    .digest('hex')
    .slice(0, 10)
  return `${name}-${hash}`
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

/** À augmenter quand la mention ou le traitement des fichiers partagés change (vide le cache). */
export const BRAND_REVISION = 3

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

  private target(src: ShareSource, format: ShareFormat) {
    return join(
      this.dir(src.id),
      this.tag(src),
      variantDir(src, format),
      shareFileName(src.title, format),
    )
  }

  /**
   * Version du cache : change quand le titre ou le fichier change, ou quand la mention
   * Sargo Digital évolue (`BRAND_REVISION`).
   */
  private tag(src: ShareSource) {
    return `${new Date(src.updatedAt).getTime()}-m${BRAND_REVISION}`
  }

  /** Fichier prêt si déjà préparé, sans rien lancer. */
  async peek(src: ShareSource, quality: ShareFormat): Promise<ShareFile | null> {
    const path = this.target(src, quality)
    const s = await stat(path).catch(() => null)
    return s ? { quality, filePath: path, fileName: basename(path), sizeBytes: s.size } : null
  }

  /** Prépare (une seule fois à la fois par vidéo et qualité) et renvoie le fichier. */
  prepare(
    src: ShareSource,
    quality: ShareFormat,
    onProgress: (r: number) => void = () => undefined,
  ) {
    const key = `${src.id}:${this.tag(src)}:${variantDir(src, quality)}`
    let job = this.pending.get(key)
    if (!job) {
      job = this.build(src, quality, onProgress).finally(() => this.pending.delete(key))
      this.pending.set(key, job)
    }
    return job
  }

  private async build(src: ShareSource, quality: ShareFormat, onProgress: (r: number) => void) {
    const ready = await this.peek(src, quality)
    if (ready) return ready
    // Anciennes versions (titre renommé, vidéo modifiée) supprimées.
    for (const old of await readdir(this.dir(src.id)).catch(() => [] as string[])) {
      if (old !== this.tag(src))
        await rm(join(this.dir(src.id), old), { recursive: true, force: true })
    }
    const target = this.target(src, quality)
    // Sous-titres modifiés : l'ancienne version de ce format est remplacée.
    const tagDir = join(this.dir(src.id), this.tag(src))
    const prefix = `${quality.replace(/[^a-z0-9-]/gi, '_')}-`
    for (const old of await readdir(tagDir).catch(() => [] as string[]))
      if (quality.endsWith('+cc') && old.startsWith(prefix) && old !== basename(dirname(target)))
        await rm(join(tagDir, old), { recursive: true, force: true })
    await mkdir(dirname(target), { recursive: true })
    // Toujours converti : la mention Sargo Digital est incrustée dans chaque fichier partagé.
    const tmp = `${target}.partiel${extname(target)}`
    try {
      await this.transcode(
        {
          input: src.filePath,
          output: tmp,
          quality,
          durationMs: src.durationMs,
          captions: src.captions ?? null,
        },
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
