import { copyFile, mkdir, readdir, readFile, rm, stat } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { BACKDROP_FILE } from '../shared/backdrop'
import { BACKGROUND_FILE } from '../shared/bubble'

/** Taille maximale d'une image de fond importée. */
export const MAX_IMAGE_BYTES = 25 * 1024 * 1024
export const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp']

/** Images de fond : de la bulle caméra (`bulle-…`), ou derrière la source (`fond-…`). */
export type ImageKind = 'bulle' | 'fond'

const PATTERN: Record<ImageKind, RegExp> = { bulle: BACKGROUND_FILE, fond: BACKDROP_FILE }

/**
 * Images de fond importées, copiées dans le profil (`fonds/`) : l'original peut être
 * déplacé ou supprimé. Seule la dernière image importée de chaque sorte est gardée.
 */
export class BubbleImages {
  constructor(
    private readonly dir: string,
    private readonly now: () => number = Date.now,
  ) {}

  /** Copie l'image et renvoie son nom ; null si le fichier ne convient pas. */
  async import(source: string, kind: ImageKind = 'bulle'): Promise<string | null> {
    const ext = extname(source).slice(1).toLowerCase()
    if (!IMAGE_EXTENSIONS.includes(ext)) return null
    const info = await stat(source).catch(() => null)
    if (!info?.isFile() || info.size > MAX_IMAGE_BYTES) return null
    await mkdir(this.dir, { recursive: true })
    const file = `${kind}-${this.now()}.${ext}`
    await copyFile(source, join(this.dir, file))
    for (const old of await readdir(this.dir).catch(() => [] as string[])) {
      if (old !== file && PATTERN[kind].test(old)) await rm(join(this.dir, old), { force: true })
    }
    return file
  }

  /** Contenu d'une image importée (nom vérifié : aucun autre fichier n'est lisible). */
  async read(file: string): Promise<ArrayBuffer | null> {
    if (!BACKGROUND_FILE.test(file) && !BACKDROP_FILE.test(file)) return null
    const data = await readFile(join(this.dir, file)).catch(() => null)
    if (!data) return null
    return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer
  }
}
