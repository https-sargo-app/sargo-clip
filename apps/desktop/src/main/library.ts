import { compareText, lowerText, t } from '../shared/i18n'
import { access, copyFile, mkdir, rename, rm, stat } from 'node:fs/promises'
import { basename, dirname, extname, join } from 'node:path'
import type { LibraryOperations } from '../shared/api-ops'
import type { FolderDto, ImportResult, VideoDto, VideoListQuery } from '../shared/library'
import { IMPORT_TYPES } from '../shared/library'
import type { LocalRecording } from '../shared/recorder'
import { recordingTitle } from '../shared/titles'
import { normalizeChapters, normalizeTags, shownChapters, type Chapter } from '../shared/chapters'
import { planSegments, type EditPlan, type Segment } from '../shared/transcript'
import { newId, readJson, writeJson } from './files'

/** Durée de conservation dans la corbeille (CAHIER_DES_CHARGES.md §3). */
export const TRASH_DAYS = 30
const TITLE_MAX = 200
const NAME_MAX = 120

export interface VideoRecord {
  id: string
  title: string
  filePath: string
  thumbPath: string | null
  durationMs: number
  sizeBytes: number
  width: number | null
  height: number | null
  folderId: string | null
  createdAt: string
  updatedAt: string
  archivedAt: string | null
  trashedAt: string | null
  /** Sous-titres disponibles (transcription terminée). */
  hasCaptions?: boolean
  /** Montage appliqué (écran 5) ; le fichier d'origine est gardé dans `originalPath`. */
  edit?: EditPlan | null
  originalPath?: string | null
  originalDurationMs?: number | null
  /** Copies internes des vidéos ajoutées au montage, par piste. */
  clipFiles?: Record<string, string>
  /** Chapitres (lot 8), en temps de la vidéo d'origine. */
  chapters?: Chapter[]
  /** Tags (lot 8), forme normalisée sans « # ». */
  tags?: string[]
}

interface FolderRecord {
  id: string
  name: string
  createdAt: string
}

export interface LibraryData {
  version: 1
  videos: VideoRecord[]
  folders: FolderRecord[]
  history: Array<{ videoId: string; positionMs: number; updatedAt: string }>
  watchLater: Array<{ videoId: string; addedAt: string }>
}

const EMPTY: LibraryData = { version: 1, videos: [], folders: [], history: [], watchLater: [] }
const isLibrary = (v: unknown): v is LibraryData =>
  typeof v === 'object' &&
  v !== null &&
  (v as LibraryData).version === 1 &&
  Array.isArray((v as LibraryData).videos)

/** Erreur affichable dans l'interface. */
export class LibraryError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}
const notFound = (what: 'video' | 'folder' = 'video') =>
  new LibraryError(
    404,
    'not_found',
    t(what === 'folder' ? 'principal.dossierIntrouvable' : 'principal.videoIntrouvable'),
  )
const bad = (message: string) => new LibraryError(400, 'bad_request', message)

export interface LibraryDeps {
  /** Fichier d'index (bibliotheque.json). */
  dataPath: string
  /** Dossier des vidéos (Vidéos/Sargo Clip). */
  videosDir: string
  /** Dossier des miniatures. */
  thumbsDir: string
  /** Fichiers d'origine des vidéos montées (« Revenir à l'original »). */
  originalsDir: string
  probe(
    path: string,
  ): Promise<{ durationMs: number | null; dimensions: { width: number; height: number } | null }>
  thumbnail(path: string, out: string, durationMs: number): Promise<void>
  reveal(path: string): void
  now?: () => Date
  /** Appelé après chaque modification (rafraîchissement des fenêtres). */
  onChange?: () => void
  /** Appelé quand une vidéo est effacée définitivement (nettoyage des copies de partage). */
  onErased?: (id: string) => void
  /** Appelé après « Dupliquer » (copie de la transcription). */
  onDuplicated?: (fromId: string, toId: string) => Promise<void>
  /** Passages du montage appliqué (avec la transcription, pour les mots coupés). */
  editSegments?: (id: string, plan: EditPlan) => Promise<Segment[]>
}

/**
 * Bibliothèque locale : index JSON des vidéos (fichiers MP4 dans le dossier Vidéos),
 * dossiers, historique et « À regarder plus tard ». Les écritures sont sérialisées et atomiques.
 */
export class Library {
  private data: LibraryData = EMPTY
  private ready: Promise<void>
  private writes: Promise<void> = Promise.resolve()

  constructor(private readonly deps: LibraryDeps) {
    this.ready = readJson(deps.dataPath, EMPTY, isLibrary).then((d) => {
      this.data = structuredClone(d)
    })
  }

  private now() {
    return (this.deps.now ?? (() => new Date()))()
  }

  /** Modification sérialisée, puis sauvegarde et notification. */
  private async mutate<T>(fn: (d: LibraryData) => T | Promise<T>): Promise<T> {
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

  // ——— Lecture ———

  private toDto(v: VideoRecord): VideoDto {
    const version = new Date(v.updatedAt).getTime()
    return {
      id: v.id,
      title: v.title,
      fileName: basename(v.filePath),
      durationMs: v.durationMs,
      sizeBytes: v.sizeBytes,
      width: v.width,
      height: v.height,
      folderId: v.folderId,
      createdAt: v.createdAt,
      updatedAt: v.updatedAt,
      archivedAt: v.archivedAt,
      trashedAt: v.trashedAt,
      // Version du fichier (taille et durée) : un montage remplace le MP4 sous le même nom, le
      // lecteur ne doit pas resservir l'ancien depuis le cache. Renommer, ajouter un chapitre ou
      // un tag ne change pas l'adresse et ne recharge donc pas la vidéo en cours de lecture.
      videoUrl: `sargo-media://video/${v.id}?v=${v.sizeBytes}-${v.durationMs}`,
      thumbnailUrl: v.thumbPath ? `sargo-media://thumb/${v.id}?v=${version}` : null,
      hasCaptions: !!v.hasCaptions,
      edited: !!v.edit,
      chapters: v.chapters ?? [],
      tags: v.tags ?? [],
    }
  }

  /** Vidéos dont le fichier existe encore (il a pu être déplacé ou effacé hors de l'application). */
  private async present(videos: VideoRecord[]): Promise<VideoRecord[]> {
    const ok = await Promise.all(
      videos.map((v) =>
        access(v.filePath).then(
          () => true,
          () => false,
        ),
      ),
    )
    return videos.filter((_, i) => ok[i])
  }

  private find(id: string): VideoRecord {
    const v = this.data.videos.find((x) => x.id === id)
    if (!v) throw notFound()
    return v
  }

  /** Fichier, titre et version d'une vidéo, pour le partage. */
  async shareSource(id: string) {
    await this.ready
    const v = this.find(id)
    return {
      id: v.id,
      title: v.title,
      filePath: v.filePath,
      durationMs: v.durationMs,
      updatedAt: v.updatedAt,
      thumbPath: v.thumbPath,
    }
  }

  /** Vidéos actives (recherche globale). */
  async activeVideos(): Promise<VideoDto[]> {
    await this.ready
    const active = this.data.videos.filter((v) => !v.archivedAt && !v.trashedAt)
    return (await this.present(sortByDate(active))).map((v) => this.toDto(v))
  }

  async ids(): Promise<Set<string>> {
    await this.ready
    return new Set(this.data.videos.map((v) => v.id))
  }

  /** Chemin d'un fichier servi par `sargo-media://` (uniquement ceux de la bibliothèque). */
  async resolveMedia(kind: string, id: string): Promise<string | null> {
    await this.ready
    const v = this.data.videos.find((x) => x.id === id)
    if (!v) return null
    if (kind === 'video') return v.filePath
    if (kind === 'thumb') return v.thumbPath
    return null
  }

  /**
   * Fichier source d'une piste du montage (`sargo-media://source/<id>/<piste>`) : l'original
   * pour `self`, la copie interne pour un clip ajouté. Sert à l'aperçu de l'écran 5.
   */
  async resolveSource(id: string, track: string): Promise<string | null> {
    await this.ready
    const v = this.data.videos.find((x) => x.id === id)
    if (!v) return null
    if (track === 'self') return v.originalPath ?? v.filePath
    return v.clipFiles?.[track] ?? null
  }

  async recent(limit: number): Promise<VideoDto[]> {
    await this.ready
    const active = this.data.videos.filter((v) => !v.archivedAt && !v.trashedAt)
    return (await this.present(sortByDate(active).slice(0, Math.max(0, limit)))).map((v) =>
      this.toDto(v),
    )
  }

  /** Enregistrements récents pour le lanceur (« Récentes »). */
  async recentRecordings(limit: number): Promise<LocalRecording[]> {
    return (await this.recent(limit)).map((v) => ({
      id: v.id,
      videoId: v.id,
      filePath: '',
      fileName: v.fileName,
      createdAt: v.createdAt,
      durationMs: v.durationMs,
    }))
  }

  // ——— Transcription et montage (étape 4) ———

  /** Fichiers et montage d'une vidéo. */
  async editInfo(id: string) {
    await this.ready
    const v = this.find(id)
    return {
      id: v.id,
      title: v.title,
      filePath: v.filePath,
      /** Fichier à transcrire et à monter : l'original s'il existe. */
      sourcePath: v.originalPath ?? v.filePath,
      sourceDurationMs: v.originalDurationMs ?? v.durationMs,
      durationMs: v.durationMs,
      width: v.width,
      height: v.height,
      edit: v.edit ?? null,
      clipFiles: { ...(v.clipFiles ?? {}) },
    }
  }

  async setCaptions(id: string, has: boolean) {
    await this.ready
    if (!!this.data.videos.find((v) => v.id === id)?.hasCaptions === has) return
    await this.mutate((d) => {
      const v = d.videos.find((x) => x.id === id)
      if (v) v.hasCaptions = has
    })
  }

  /** Dossier interne d'une vidéo montée (original et clips ajoutés). */
  originalsFor(id: string) {
    return join(this.deps.originalsDir, id)
  }

  async addClipFile(id: string, track: string, path: string) {
    await this.mutate((d) => {
      const v = d.videos.find((x) => x.id === id)
      if (!v) throw notFound()
      v.clipFiles = { ...(v.clipFiles ?? {}), [track]: path }
    })
  }

  /**
   * Remplace le fichier de la vidéo par le montage rendu (`rendered`, dans le même dossier).
   * Au premier montage, le fichier d'origine est mis de côté pour « Revenir à l'original ».
   */
  async applyEdit(id: string, plan: EditPlan, rendered: string): Promise<VideoDto> {
    await this.ready
    const v = this.find(id)
    if (!v.originalPath) {
      const original = join(this.originalsFor(id), `original${extname(v.filePath) || '.mp4'}`)
      await moveFile(v.filePath, original)
      await this.mutate(() => {
        v.originalPath = original
        v.originalDurationMs = v.durationMs
      })
    } else await rm(v.filePath, { force: true })
    await moveFile(rendered, v.filePath)
    return this.refreshFile(id, { edit: plan })
  }

  /** « Revenir à l'original » : remet le fichier d'origine en place et oublie le montage. */
  async revertEdit(id: string): Promise<VideoDto> {
    await this.ready
    const v = this.find(id)
    if (!v.originalPath) return this.toDto(v)
    await rm(v.filePath, { force: true })
    await moveFile(v.originalPath, v.filePath)
    await rm(this.originalsFor(id), { recursive: true, force: true })
    return this.refreshFile(id, {
      edit: null,
      originalPath: null,
      originalDurationMs: null,
      clipFiles: {},
    })
  }

  /** Relit durée, taille, dimensions et miniature après un changement de fichier. */
  private async refreshFile(id: string, patch: Partial<VideoRecord>): Promise<VideoDto> {
    const v = this.find(id)
    const fresh = await this.describe(v.filePath, {
      id,
      title: v.title,
      createdAt: v.createdAt,
    })
    return this.mutate(() => {
      Object.assign(v, patch, {
        durationMs: fresh.durationMs,
        sizeBytes: fresh.sizeBytes,
        width: fresh.width,
        height: fresh.height,
        thumbPath: fresh.thumbPath,
        updatedAt: this.now().toISOString(),
      })
      return this.toDto(v)
    })
  }

  // ——— Ajout ———

  /** Ajoute un enregistrement terminé (étape 1) ; l'identifiant est conservé. */
  /** Nouvel enregistrement ; `chapters` : repères posés pendant l'enregistrement (lot 8). */
  async addRecording(rec: LocalRecording, chapters: Chapter[] = []): Promise<VideoDto> {
    const record = await this.describe(rec.filePath, {
      id: rec.id,
      title: recordingTitle(rec.createdAt),
      createdAt: rec.createdAt,
      durationMs: rec.durationMs,
    })
    const marks = normalizeChapters(chapters, record.durationMs)
    if (marks.length) record.chapters = marks
    await this.mutate((d) => {
      d.videos = [record, ...d.videos.filter((v) => v.id !== record.id)]
    })
    return this.toDto(record)
  }

  /** Taille, dimensions, durée et miniature d'un fichier vidéo. */
  private async describe(
    filePath: string,
    meta: { id: string; title: string; createdAt: string; durationMs?: number },
  ): Promise<VideoRecord> {
    const [info, size] = await Promise.all([
      this.deps.probe(filePath).catch(() => ({ durationMs: null, dimensions: null })),
      stat(filePath).then((s) => s.size),
    ])
    const durationMs = meta.durationMs ?? info.durationMs ?? 0
    const thumbPath = join(this.deps.thumbsDir, `${meta.id}.jpg`)
    await mkdir(this.deps.thumbsDir, { recursive: true })
    const thumbOk = await this.deps.thumbnail(filePath, thumbPath, durationMs).then(
      () => true,
      () => false,
    )
    return {
      id: meta.id,
      title: meta.title.slice(0, TITLE_MAX),
      filePath,
      thumbPath: thumbOk ? thumbPath : null,
      durationMs,
      sizeBytes: size,
      width: info.dimensions?.width ?? null,
      height: info.dimensions?.height ?? null,
      folderId: null,
      createdAt: meta.createdAt,
      updatedAt: meta.createdAt,
      archivedAt: null,
      trashedAt: null,
    }
  }

  /** Import (écran 7 et bibliothèque) : copie dans le dossier des vidéos puis indexation. */
  async importFiles(paths: string[]): Promise<ImportResult> {
    const rejected: string[] = []
    let imported = 0
    await mkdir(this.deps.videosDir, { recursive: true })
    for (const source of paths.slice(0, 50)) {
      const ext = extname(source).toLowerCase()
      const name = basename(source)
      if (!IMPORT_TYPES[ext]) {
        rejected.push(name)
        continue
      }
      const info = await this.deps.probe(source).catch(() => null)
      if (!info?.durationMs) {
        rejected.push(name)
        continue
      }
      const target = await uniquePath(this.deps.videosDir, basename(source, extname(source)), ext)
      await copyFile(source, target)
      const record = await this.describe(target, {
        id: newId(),
        title: basename(source, extname(source)),
        createdAt: this.now().toISOString(),
        durationMs: info.durationMs,
      })
      await this.mutate((d) => {
        d.videos.unshift(record)
      })
      imported++
    }
    return { imported, rejected }
  }

  /** Vide la corbeille des vidéos de plus de 30 jours. Renvoie le nombre effacé. */
  async purgeTrash(): Promise<number> {
    await this.ready
    const limit = this.now().getTime() - TRASH_DAYS * 86_400_000
    const old = this.data.videos.filter(
      (v) => v.trashedAt && new Date(v.trashedAt).getTime() < limit,
    )
    for (const v of old) await this.erase(v.id)
    return old.length
  }

  /**
   * Conservation (Réglages → Données) : les vidéos archivées depuis plus de `months` mois
   * passent à la corbeille, où elles restent encore 30 jours avant d'être effacées.
   */
  async expireArchives(months: number): Promise<number> {
    await this.ready
    const limit = new Date(this.now())
    limit.setMonth(limit.getMonth() - months)
    const expired = (v: VideoRecord) =>
      !!v.archivedAt && !v.trashedAt && new Date(v.archivedAt) < limit
    if (!this.data.videos.some(expired)) return 0
    const stamp = this.now().toISOString()
    return this.mutate((d) => {
      const old = d.videos.filter(expired)
      for (const v of old) {
        v.trashedAt = stamp
        v.updatedAt = stamp
      }
      return old.length
    })
  }

  /** Espace occupé par les vidéos (corbeille comprise) et nombre de vidéos hors corbeille. */
  async storage(): Promise<{ bytes: number; videos: number }> {
    await this.ready
    let bytes = 0
    let videos = 0
    for (const v of this.data.videos) {
      bytes += v.sizeBytes
      if (!v.trashedAt) videos++
    }
    return { bytes, videos }
  }

  /** Dossier où sont rangées les vidéos. */
  get videosDir() {
    return this.deps.videosDir
  }

  private async erase(id: string) {
    const v = this.find(id)
    await rm(v.filePath, { force: true })
    if (v.thumbPath) await rm(v.thumbPath, { force: true })
    await rm(join(this.deps.originalsDir, id), { recursive: true, force: true })
    await this.mutate((d) => {
      d.videos = d.videos.filter((x) => x.id !== id)
      d.history = d.history.filter((h) => h.videoId !== id)
      d.watchLater = d.watchLater.filter((w) => w.videoId !== id)
    })
    this.deps.onErased?.(id)
  }

  /** Reprend les enregistrements de l'étape 1 (enregistrements.json) au premier lancement. */
  async migrate(legacy: LocalRecording[]): Promise<number> {
    await this.ready
    let n = 0
    for (const rec of legacy) {
      if (this.data.videos.some((v) => v.id === rec.id)) continue
      const exists = await access(rec.filePath).then(
        () => true,
        () => false,
      )
      if (!exists) continue
      await this.addRecording(rec)
      n++
    }
    return n
  }

  // ——— Opérations exposées aux fenêtres ———

  readonly operations: {
    [K in keyof LibraryOperations]: (
      ...args: LibraryOperations[K]['args']
    ) => Promise<LibraryOperations[K]['result']>
  } = {
    'videos.list': async (query: VideoListQuery) => {
      await this.ready
      const state = query.state ?? 'active'
      const q = query.q === undefined ? undefined : lowerText(query.q.trim())
      const tag = query.tag ? normalizeTags([query.tag])[0] : undefined
      const list = this.data.videos.filter((v) => {
        if (state === 'active' && (v.archivedAt || v.trashedAt)) return false
        if (state === 'archived' && (!v.archivedAt || v.trashedAt)) return false
        if (state === 'trashed' && !v.trashedAt) return false
        if (query.folderId && v.folderId !== query.folderId) return false
        if (q && !lowerText(v.title).includes(q)) return false
        if (query.tag !== undefined && !(tag && v.tags?.includes(tag))) return false
        return true
      })
      const sorted =
        state === 'trashed'
          ? [...list].sort((a, b) => b.trashedAt!.localeCompare(a.trashedAt!))
          : sortByDate(list)
      return (await this.present(sorted)).map((v) => this.toDto(v))
    },
    'videos.recent': (limit) => this.recent(limit),
    'videos.get': async (id) => {
      await this.ready
      return this.toDto(this.find(id))
    },
    'videos.update': (id, body) =>
      this.mutate((d) => {
        const v = d.videos.find((x) => x.id === id)
        if (!v) throw notFound()
        if (body.title !== undefined) {
          const title = body.title.trim()
          if (!title) throw bad(t('principal.titreVide'))
          v.title = title.slice(0, TITLE_MAX)
        }
        if (body.folderId !== undefined) {
          if (body.folderId !== null && !d.folders.some((f) => f.id === body.folderId)) {
            throw notFound('folder')
          }
          v.folderId = body.folderId
        }
        if (body.chapters !== undefined) {
          if (!Array.isArray(body.chapters)) throw bad(t('principal.chapitresInvalides'))
          v.chapters = normalizeChapters(body.chapters, v.originalDurationMs ?? v.durationMs)
        }
        if (body.tags !== undefined) {
          if (!Array.isArray(body.tags)) throw bad(t('principal.tagsInvalides'))
          v.tags = normalizeTags(body.tags)
        }
        // Chapitres et tags seuls : la vidéo ne change pas (le lecteur ouvert n'est pas rechargé).
        if (body.title !== undefined || body.folderId !== undefined)
          v.updatedAt = this.now().toISOString()
        return this.toDto(v)
      }),
    'videos.action': (id, action) =>
      this.mutate((d) => {
        const v = d.videos.find((x) => x.id === id)
        if (!v) throw notFound()
        const now = this.now().toISOString()
        if (action === 'archive') v.archivedAt = now
        if (action === 'unarchive') v.archivedAt = null
        if (action === 'trash') v.trashedAt = now
        if (action === 'restore') v.trashedAt = null
        v.updatedAt = now
        return this.toDto(v)
      }),
    'videos.delete': async (id) => {
      await this.ready
      const v = this.find(id)
      if (!v.trashedAt) {
        throw new LibraryError(409, 'not_trashed', t('principal.placerDansCorbeille'))
      }
      await this.erase(id)
    },
    'videos.duplicate': async (id) => {
      await this.ready
      const v = this.find(id)
      const ext = extname(v.filePath)
      const title = t('principal.copieDe', { title: v.title }).slice(0, TITLE_MAX)
      const target = await uniquePath(
        this.deps.videosDir,
        basename(v.filePath, ext) + ' (copie)',
        ext,
      )
      await copyFile(v.filePath, target)
      const copyId = newId()
      let thumbPath: string | null = null
      if (v.thumbPath) {
        thumbPath = join(this.deps.thumbsDir, `${copyId}.jpg`)
        await copyFile(v.thumbPath, thumbPath).catch(() => (thumbPath = null))
      }
      const now = this.now().toISOString()
      // Copie d'une vidéo montée : ses chapitres passent au temps de la vidéo montée.
      let chapters = v.chapters
      if (v.edit && chapters?.length) {
        const segments = this.deps.editSegments
          ? await this.deps.editSegments(v.id, v.edit)
          : planSegments(v.edit, {})
        chapters = shownChapters(chapters, segments).map(({ out, ...c }) => ({ ...c, t: out }))
      }
      const copy: VideoRecord = {
        ...v,
        id: copyId,
        title,
        filePath: target,
        thumbPath,
        createdAt: now,
        updatedAt: now,
        archivedAt: null,
        trashedAt: null,
        // La copie est une vidéo à part entière : son montage est figé.
        edit: null,
        originalPath: null,
        originalDurationMs: null,
        clipFiles: {},
        chapters,
      }
      await this.deps.onDuplicated?.(v.id, copyId)
      await this.mutate((d) => {
        d.videos.unshift(copy)
      })
      return this.toDto(copy)
    },
    'videos.progress': (id, positionMs) =>
      this.mutate((d) => {
        if (!d.videos.some((v) => v.id === id)) throw notFound()
        const entry = {
          videoId: id,
          positionMs: Math.max(0, Math.round(positionMs)),
          updatedAt: this.now().toISOString(),
        }
        d.history = [entry, ...d.history.filter((h) => h.videoId !== id)].slice(0, 500)
      }),
    'videos.reveal': async (id) => {
      await this.ready
      this.deps.reveal(this.find(id).filePath)
    },
    'tags.list': async () => {
      await this.ready
      const counts = new Map<string, number>()
      for (const v of this.data.videos) {
        if (v.archivedAt || v.trashedAt) continue
        for (const t of v.tags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1)
      }
      return [...counts]
        .map(([tag, videoCount]) => ({ tag, videoCount }))
        .sort((a, b) => b.videoCount - a.videoCount || compareText(a.tag, b.tag))
    },
    'folders.list': async () => {
      await this.ready
      const counts = new Map<string, number>()
      for (const v of this.data.videos) {
        if (v.folderId && !v.archivedAt && !v.trashedAt)
          counts.set(v.folderId, (counts.get(v.folderId) ?? 0) + 1)
      }
      return [...this.data.folders]
        .sort((a, b) => compareText(a.name, b.name))
        .map((f): FolderDto => ({ ...f, videoCount: counts.get(f.id) ?? 0 }))
    },
    'folders.create': (name) =>
      this.mutate((d) => {
        const clean = folderName(name)
        const folder = { id: newId(), name: clean, createdAt: this.now().toISOString() }
        d.folders.push(folder)
        return { ...folder, videoCount: 0 }
      }),
    'folders.rename': (id, name) =>
      this.mutate((d) => {
        const f = d.folders.find((x) => x.id === id)
        if (!f) throw notFound('folder')
        f.name = folderName(name)
        return { ...f, videoCount: d.videos.filter((v) => v.folderId === id).length }
      }),
    /** Supprime le dossier ; ses vidéos restent dans la bibliothèque. */
    'folders.delete': (id) =>
      this.mutate((d) => {
        if (!d.folders.some((f) => f.id === id)) throw notFound('folder')
        d.folders = d.folders.filter((f) => f.id !== id)
        for (const v of d.videos) if (v.folderId === id) v.folderId = null
      }),
    'history.list': async () => {
      await this.ready
      const byId = new Map(this.data.videos.map((v) => [v.id, v]))
      const entries = this.data.history.filter((h) => {
        const v = byId.get(h.videoId)
        return v && !v.trashedAt
      })
      const present = new Set(
        (await this.present(entries.map((h) => byId.get(h.videoId)!))).map((v) => v.id),
      )
      return entries
        .filter((h) => present.has(h.videoId))
        .map((h) => ({
          video: this.toDto(byId.get(h.videoId)!),
          positionMs: h.positionMs,
          watchedAt: h.updatedAt,
        }))
    },
    'history.remove': (videoId) =>
      this.mutate((d) => {
        d.history = d.history.filter((h) => h.videoId !== videoId)
      }),
    'history.clear': () =>
      this.mutate((d) => {
        d.history = []
      }),
    'watchLater.list': async () => {
      await this.ready
      const byId = new Map(this.data.videos.map((v) => [v.id, v]))
      return this.data.watchLater
        .filter((w) => {
          const v = byId.get(w.videoId)
          return v && !v.trashedAt
        })
        .map((w) => ({ video: this.toDto(byId.get(w.videoId)!), addedAt: w.addedAt }))
    },
    'watchLater.add': (videoId) =>
      this.mutate((d) => {
        if (!d.videos.some((v) => v.id === videoId)) throw notFound()
        if (!d.watchLater.some((w) => w.videoId === videoId)) {
          d.watchLater.unshift({ videoId, addedAt: this.now().toISOString() })
        }
      }),
    'watchLater.remove': (videoId) =>
      this.mutate((d) => {
        d.watchLater = d.watchLater.filter((w) => w.videoId !== videoId)
      }),
    'library.import': (paths) => this.importFiles(paths),
  }
}

const sortByDate = (list: VideoRecord[]) =>
  [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

function folderName(name: string): string {
  const clean = name.trim()
  if (!clean) throw bad(t('principal.nomDossierVide'))
  if (clean.length > NAME_MAX) throw bad(t('principal.nomDossierTropLong', { max: NAME_MAX }))
  return clean
}

/** « Démo.mp4 », sinon « Démo (2).mp4 »… sans écraser un fichier existant. */
async function uniquePath(dir: string, base: string, ext: string): Promise<string> {
  const safe = base.replace(/[\\/:*?"<>|]/g, '-').slice(0, 150) || 'Vidéo'
  for (let i = 1; ; i++) {
    const candidate = join(dir, i === 1 ? `${safe}${ext}` : `${safe} (${i})${ext}`)
    const taken = await access(candidate).then(
      () => true,
      () => false,
    )
    if (!taken) return candidate
  }
}

/** Déplace un fichier, y compris d'un disque à l'autre. */
export async function moveFile(from: string, to: string) {
  await mkdir(dirname(to), { recursive: true })
  try {
    await rename(from, to)
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== 'EXDEV') throw err
    await copyFile(from, to)
    await rm(from, { force: true })
  }
}
