/**
 * Captures d'écran (écran 13) : images PNG dans « Images/Sargo Clip », index et annotations
 * dans le profil (`captures.json`), aperçus annotés pour la bibliothèque.
 */
import { t } from '../shared/i18n'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { CaptureOperations } from '../shared/api-ops'
import {
  sanitizeAnnotations,
  type Annotation,
  type CaptureDto,
  type CaptureSaveBody,
} from '../shared/capture'
import { newId, readJson, recordingBaseName, writeJson } from './files'
import { LibraryError } from './library'

interface CaptureRecord {
  id: string
  title: string
  filePath: string
  previewPath: string | null
  width: number
  height: number
  createdAt: string
  updatedAt: string
  annotations: Annotation[]
}

interface CaptureData {
  version: 1
  captures: CaptureRecord[]
}

export interface CaptureStoreDeps {
  dataPath: string
  /** Dossier des images (« Images/Sargo Clip »). */
  imagesDir: string
  previewsDir: string
  reveal(path: string): void
  /** Envoie un fichier à la corbeille du système. */
  trash(path: string): Promise<void>
  onChange?: () => void
  now?: () => Date
}

const isData = (v: unknown): v is CaptureData =>
  !!v && typeof v === 'object' && Array.isArray((v as CaptureData).captures)

/** Les aperçus changent à chaque enregistrement : version dans l'URL pour éviter le cache. */
const stamp = (iso: string) => new Date(iso).getTime().toString(36)

export class CaptureStore {
  private data: CaptureData = { version: 1, captures: [] }
  private readonly ready: Promise<void>
  private writes: Promise<void> = Promise.resolve()

  constructor(private readonly deps: CaptureStoreDeps) {
    this.ready = readJson(deps.dataPath, this.data, isData).then((d) => {
      this.data = d
    })
  }

  private now() {
    return (this.deps.now ?? (() => new Date()))()
  }

  private async mutate<T>(fn: (d: CaptureData) => T | Promise<T>): Promise<T> {
    await this.ready
    const run = this.writes.then(async () => {
      const result = await fn(this.data)
      await writeJson(this.deps.dataPath, this.data)
      return result
    })
    this.writes = run.then(
      () => undefined,
      () => undefined,
    )
    const result = await run
    this.deps.onChange?.()
    return result
  }

  private find(id: string): CaptureRecord {
    const c = this.data.captures.find((x) => x.id === id)
    if (!c) throw new LibraryError(404, 'not_found', t('principal.captureIntrouvable'))
    return c
  }

  private toDto(c: CaptureRecord): CaptureDto {
    return {
      id: c.id,
      title: c.title,
      width: c.width,
      height: c.height,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
      annotations: c.annotations,
      imageUrl: `sargo-media://capture/${c.id}`,
      previewUrl: c.previewPath
        ? `sargo-media://capture-preview/${c.id}?v=${stamp(c.updatedAt)}`
        : null,
    }
  }

  /** Enregistre une nouvelle capture (PNG déjà recadré). */
  async add(png: Buffer, width: number, height: number, title: string): Promise<CaptureDto> {
    await this.ready
    const at = this.now()
    await mkdir(this.deps.imagesDir, { recursive: true })
    const id = newId()
    const filePath = join(
      this.deps.imagesDir,
      `Capture ${recordingBaseName(at)} ${id.slice(0, 4)}.png`,
    )
    await writeFile(filePath, png)
    const record: CaptureRecord = {
      id,
      title,
      filePath,
      previewPath: null,
      width,
      height,
      createdAt: at.toISOString(),
      updatedAt: at.toISOString(),
      annotations: [],
    }
    await this.mutate((d) => {
      d.captures.push(record)
    })
    return this.toDto(record)
  }

  /** Fichier servi par `sargo-media://capture/<id>` et `capture-preview/<id>`. */
  async resolve(kind: 'capture' | 'capture-preview', id: string): Promise<string | null> {
    await this.ready
    const c = this.data.captures.find((x) => x.id === id)
    if (!c) return null
    return kind === 'capture' ? c.filePath : c.previewPath
  }

  async count(): Promise<number> {
    await this.ready
    return this.data.captures.length
  }

  readonly operations: {
    [K in keyof CaptureOperations]: (
      ...args: CaptureOperations[K]['args']
    ) => Promise<CaptureOperations[K]['result']>
  } = {
    'captures.list': async () => {
      await this.ready
      return [...this.data.captures]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((c) => this.toDto(c))
    },
    'captures.get': async (id) => {
      await this.ready
      return this.toDto(this.find(id))
    },
    'captures.save': async (id, body: CaptureSaveBody) => {
      await this.ready
      this.find(id)
      let previewPath: string | null = null
      if (body.preview instanceof ArrayBuffer || ArrayBuffer.isView(body.preview)) {
        await mkdir(this.deps.previewsDir, { recursive: true })
        previewPath = join(this.deps.previewsDir, `${id}.png`)
        const bytes = ArrayBuffer.isView(body.preview)
          ? Buffer.from(body.preview.buffer, body.preview.byteOffset, body.preview.byteLength)
          : Buffer.from(body.preview)
        await writeFile(previewPath, bytes)
      }
      return this.mutate((d) => {
        const c = d.captures.find((x) => x.id === id)!
        if (typeof body.title === 'string') {
          const title = body.title.trim().slice(0, 200)
          if (title) c.title = title
        }
        if (body.annotations !== undefined) c.annotations = sanitizeAnnotations(body.annotations)
        if (previewPath) c.previewPath = previewPath
        c.updatedAt = this.now().toISOString()
        return this.toDto(c)
      })
    },
    'captures.delete': async (id) => {
      await this.ready
      const c = this.find(id)
      await this.deps.trash(c.filePath).catch(() => rm(c.filePath, { force: true }))
      if (c.previewPath) await rm(c.previewPath, { force: true })
      await this.mutate((d) => {
        d.captures = d.captures.filter((x) => x.id !== id)
      })
    },
    'captures.image': async (id) => {
      await this.ready
      const buf = await readFile(this.find(id).filePath)
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer
    },
    'captures.reveal': async (id) => {
      await this.ready
      this.deps.reveal(this.find(id).filePath)
    },
  }
}
