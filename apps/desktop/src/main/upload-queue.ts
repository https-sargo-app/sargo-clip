import { open, readFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { ApiFailure, UploadState } from '../shared/api-ops'
import type { LocalRecording } from '../shared/recorder'
import { recordingTitle } from '../shared/titles'
import { readJson, writeJson } from './files'

/** Ce dont la file a besoin de l'API (sous-ensemble d'ApiClient, simulable en test). */
export interface UploadApi {
  createVideo(
    workspaceId: string,
    body: {
      title: string
      durationMs: number
      sizeBytes: number
      mimeType: ImportMime
      width?: number
      height?: number
    },
  ): Promise<{ video: { id: string }; partSize: number; receivedParts: number[] }>
  uploadSession(
    videoId: string,
  ): Promise<{ partSize: number; receivedParts: number[]; video: { status: string } }>
  uploadPart(videoId: string, part: number, data: Uint8Array): Promise<unknown>
  completeUpload(videoId: string): Promise<unknown>
  uploadThumbnail(videoId: string, jpeg: Uint8Array): Promise<void>
  shareVideo(spaceId: string, videoId: string): Promise<unknown>
}

export type ImportMime = 'video/mp4' | 'video/quicktime' | 'video/webm'

/** Vidéo importée depuis un fichier (écran 11 : glisser-déposer ou « Importer une vidéo »). */
export interface ImportedFile {
  id: string
  filePath: string
  title: string
  durationMs: number
  mimeType: ImportMime
  /** Espace où partager la vidéo une fois envoyée. */
  spaceId: string | null
}

export interface UploadDeps {
  api: UploadApi
  /** Espace de travail de destination, ou null si personne n'est connecté. */
  workspaceId(): Promise<string | null>
  fileSize(path: string): Promise<number>
  probe(path: string): Promise<{ width: number; height: number } | null>
  thumbnail(path: string, out: string, durationMs: number): Promise<void>
  onVideoCreated(recordingId: string, videoId: string): Promise<void>
  broadcast(states: UploadState[]): void
  /** Délai avant une nouvelle tentative (réseau coupé). */
  retryDelayMs?: (attempt: number) => number
  tmpDir: string
  storePath: string
}

interface Job extends UploadState {
  filePath: string
  durationMs: number
  workspaceId: string | null
  mimeType?: ImportMime
  spaceId?: string | null
}

const isJob = (v: unknown): v is Job[] => Array.isArray(v)
const failure = (err: unknown): ApiFailure =>
  typeof err === 'object' && err && 'status' in err
    ? (err as ApiFailure)
    : { status: -1, code: 'local', message: err instanceof Error ? err.message : String(err) }

/**
 * File d'envoi des vidéos vers le serveur, persistée sur le disque :
 * reprise après redémarrage ou coupure réseau, une vidéo à la fois.
 */
export class UploadQueue {
  private jobs: Job[] = []
  private running = false
  private current: Promise<void> = Promise.resolve()
  private timer: ReturnType<typeof setTimeout> | null = null
  private attempts = 0
  private loaded: Promise<void>

  constructor(private readonly deps: UploadDeps) {
    this.loaded = readJson(deps.storePath, [], isJob).then((jobs) => {
      // Une tâche interrompue en plein envoi repart.
      this.jobs = jobs.map((j) => (j.status === 'uploading' ? { ...j, status: 'queued' } : j))
    })
  }

  async states(): Promise<UploadState[]> {
    await this.loaded
    return this.jobs.map(publicState)
  }

  async enqueue(rec: LocalRecording): Promise<void> {
    await this.loaded
    if (this.jobs.some((j) => j.recordingId === rec.id)) return
    this.jobs.push({
      recordingId: rec.id,
      videoId: null,
      title: recordingTitle(rec.createdAt),
      filePath: rec.filePath,
      durationMs: rec.durationMs,
      workspaceId: null,
      totalBytes: await this.deps.fileSize(rec.filePath),
      sentBytes: 0,
      status: 'queued',
      error: null,
    })
    await this.changed()
    this.kick()
  }

  async enqueueImport(file: ImportedFile): Promise<void> {
    await this.loaded
    this.jobs.push({
      recordingId: file.id,
      videoId: null,
      title: file.title,
      filePath: file.filePath,
      durationMs: file.durationMs,
      workspaceId: null,
      mimeType: file.mimeType,
      spaceId: file.spaceId,
      totalBytes: await this.deps.fileSize(file.filePath),
      sentBytes: 0,
      status: 'queued',
      error: null,
    })
    await this.changed()
    this.kick()
  }

  /** Relance la file (démarrage, connexion, retour du réseau). */
  kick(): void {
    if (this.timer) clearTimeout(this.timer)
    this.timer = null
    this.current = this.current.then(() => this.run())
  }

  /** Attend que la file soit vide ou en attente (tests). */
  idle(): Promise<void> {
    return this.current
  }

  private async run() {
    await this.loaded
    if (this.running) return
    this.running = true
    try {
      for (;;) {
        const job = this.jobs.find((j) => j.status === 'queued' || j.status === 'waiting')
        if (!job) break
        const ok = await this.process(job)
        if (!ok) break
      }
    } finally {
      this.running = false
    }
  }

  /** Envoie une vidéo ; renvoie false si la file doit s'arrêter (attente). */
  private async process(job: Job): Promise<boolean> {
    const { api } = this.deps
    try {
      job.workspaceId ??= await this.deps.workspaceId()
      if (!job.workspaceId) {
        // Personne n'est connecté : on attendra la connexion.
        return this.wait(job, null, false)
      }
      job.status = 'uploading'
      job.error = null
      await this.changed()

      let session: { partSize: number; receivedParts: number[] }
      if (!job.videoId) {
        const dims = await this.deps.probe(job.filePath).catch(() => null)
        const created = await api.createVideo(job.workspaceId, {
          title: job.title,
          durationMs: job.durationMs,
          sizeBytes: job.totalBytes,
          mimeType: job.mimeType ?? 'video/mp4',
          ...(dims ?? {}),
        })
        job.videoId = created.video.id
        session = created
        await this.deps.onVideoCreated(job.recordingId, job.videoId)
        await this.changed()
        await this.sendThumbnail(job)
      } else {
        const s = await api.uploadSession(job.videoId)
        if (s.video.status === 'ready') return this.finish(job)
        session = s
      }

      const { partSize } = session
      const partCount = Math.max(1, Math.ceil(job.totalBytes / partSize))
      const received = new Set(session.receivedParts)
      job.sentBytes = [...received].reduce(
        (n, p) => n + Math.min(partSize, job.totalBytes - (p - 1) * partSize),
        0,
      )
      await this.changed()
      const fh = await open(job.filePath, 'r')
      try {
        for (let part = 1; part <= partCount; part++) {
          if (received.has(part)) continue
          const offset = (part - 1) * partSize
          const length = Math.min(partSize, job.totalBytes - offset)
          const buf = Buffer.alloc(length)
          await fh.read(buf, 0, length, offset)
          await api.uploadPart(job.videoId, part, buf)
          job.sentBytes += length
          this.attempts = 0
          await this.changed()
        }
      } finally {
        await fh.close()
      }
      await api.completeUpload(job.videoId)
      if (job.spaceId) await api.shareVideo(job.spaceId, job.videoId).catch(() => undefined)
      return this.finish(job)
    } catch (err) {
      const f = failure(err)
      // Réseau coupé ou serveur indisponible : nouvelle tentative plus tard.
      if (f.status === 0 || f.status >= 500) return this.wait(job, f.message, true)
      // Session expirée : reprise à la prochaine connexion.
      if (f.status === 401) return this.wait(job, null, false)
      job.status = 'error'
      job.error = f.message
      await this.changed()
      return true
    }
  }

  private async sendThumbnail(job: Job) {
    const out = join(this.deps.tmpDir, `${job.recordingId}.jpg`)
    try {
      await this.deps.thumbnail(job.filePath, out, job.durationMs)
      await this.deps.api.uploadThumbnail(job.videoId!, await readFile(out))
    } catch {
      // Une miniature manquante ne bloque pas l'envoi.
    } finally {
      await rm(out, { force: true })
    }
  }

  private async finish(job: Job): Promise<boolean> {
    job.status = 'done'
    job.sentBytes = job.totalBytes
    await this.changed()
    // Les envois terminés ne sont plus suivis (la vidéo est dans la bibliothèque).
    this.jobs = this.jobs.filter((j) => j !== job)
    await this.persist()
    return true
  }

  private async wait(job: Job, message: string | null, retry: boolean): Promise<boolean> {
    job.status = 'waiting'
    job.error = message
    await this.changed()
    if (retry) {
      const delay = (this.deps.retryDelayMs ?? defaultDelay)(this.attempts++)
      this.timer = setTimeout(() => this.kick(), delay)
    }
    return false
  }

  /** Relance une vidéo en erreur. */
  async retry(recordingId: string) {
    const job = this.jobs.find((j) => j.recordingId === recordingId)
    if (job && job.status === 'error') {
      job.status = 'queued'
      job.error = null
      await this.changed()
      this.kick()
    }
  }

  private async changed() {
    this.deps.broadcast(this.jobs.map(publicState))
    await this.persist()
  }

  private persist() {
    return writeJson(this.deps.storePath, this.jobs)
  }
}

const defaultDelay = (attempt: number) => Math.min(60_000, 5_000 * 2 ** attempt)

function publicState(j: Job): UploadState {
  return {
    recordingId: j.recordingId,
    videoId: j.videoId,
    title: j.title,
    totalBytes: j.totalBytes,
    sentBytes: j.sentBytes,
    status: j.status,
    error: j.error,
  }
}
