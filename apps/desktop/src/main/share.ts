import { spawn } from 'node:child_process'
import { copyFile, link, mkdir, readdir, rm, stat, access } from 'node:fs/promises'
import { basename, dirname, extname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { OPTIMIZED_HEIGHT, shareFileName, type ShareFile, type ShareQuality } from '../shared/share'
import { ffmpegBinary, parseProgressMs } from './ffmpeg'

/**
 * « Optimisée pour l'envoi » : 720p (jamais agrandie), H.264 plus compressé, son AAC 96 kb/s.
 * Lecture progressive pour les aperçus des messageries.
 */
export function optimizeArgs(input: string, output: string): string[] {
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
    '-vf',
    `scale=-2:'min(${OPTIMIZED_HEIGHT},ih)'`,
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '28',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-b:a',
    '96k',
    '-movflags',
    '+faststart',
    '-progress',
    'pipe:1',
    '-nostats',
    output,
  ]
}

export type Transcoder = (
  input: string,
  output: string,
  durationMs: number,
  onProgress: (ratio: number) => void,
) => Promise<void>

/** Conversion 720p avec ffmpeg, avancement de 0 à 1. */
export const optimizeWithFfmpeg: Transcoder = (input, output, durationMs, onProgress) =>
  new Promise((resolve, reject) => {
    const child = spawn(ffmpegBinary(), optimizeArgs(input, output), { windowsHide: true })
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

/**
 * Prépare les fichiers à partager, nommés d'après le titre (le destinataire voit
 * « Démonstration du produit.mp4 » plutôt qu'un nom technique). Cache dans `cacheDir/<id>/`.
 */
export class ShareService {
  private readonly pending = new Map<string, Promise<ShareFile>>()

  constructor(
    private readonly cacheDir: string,
    private readonly transcode: Transcoder = optimizeWithFfmpeg,
  ) {}

  private dir(id: string) {
    return join(this.cacheDir, id)
  }

  /** Version du cache : change quand le titre ou le fichier change. */
  private tag(src: ShareSource) {
    return String(new Date(src.updatedAt).getTime())
  }

  /** Fichier prêt si déjà préparé, sans rien lancer. */
  async peek(src: ShareSource, quality: ShareQuality): Promise<ShareFile | null> {
    const path = join(
      this.dir(src.id),
      this.tag(src),
      shareFileName(src.title, quality, extname(src.filePath)),
    )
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
    const target = join(
      this.dir(src.id),
      this.tag(src),
      shareFileName(src.title, quality, extname(src.filePath)),
    )
    await mkdir(dirname(target), { recursive: true })
    if (quality === 'original') {
      // Lien physique : instantané et sans place disque supplémentaire ; copie sinon.
      await link(src.filePath, target).catch(() => copyFile(src.filePath, target))
    } else {
      const tmp = `${target}.partiel.mp4`
      try {
        await this.transcode(src.filePath, tmp, src.durationMs, onProgress)
        await copyFile(tmp, target)
      } finally {
        await rm(tmp, { force: true })
      }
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
