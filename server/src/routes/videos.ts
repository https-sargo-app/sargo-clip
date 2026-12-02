import type { PlaybackDto, UploadSessionDto, VideoDto } from '@sargo/api'
import type { FastifyInstance } from 'fastify'
import { sql } from 'kysely'
import { z } from 'zod'
import type { AppContext } from '../context.js'
import type { Video } from '../db/schema.js'
import { ApiError, badRequest, notFound } from '../errors.js'
import { parse, requireUser } from '../http.js'
import { requireMember, requireVideoEditor, videoAccess } from '../services/access.js'
import { toVideoDtos } from '../services/dto.js'
import { mediaUrl } from '../signing.js'

/** Taille des parties envoyées (S3 exige au moins 5 Mio, sauf pour la dernière). */
export const PART_SIZE = 8 * 1024 * 1024
/** Taille maximale d'une vidéo : 10 Gio. */
export const MAX_VIDEO_BYTES = 10 * 1024 ** 3
const PLAYBACK_TTL = 6 * 3600

const uuid = z.string().uuid('Identifiant invalide.')
const idParams = z.object({ id: uuid })
const titleSchema = z.string().trim().min(1, 'Le titre ne peut pas être vide.').max(200)

const createSchema = z.object({
  title: titleSchema,
  durationMs: z
    .number()
    .int()
    .min(0)
    .max(24 * 3600_000),
  sizeBytes: z.number().int().positive().max(MAX_VIDEO_BYTES, 'La vidéo dépasse 10 Go.'),
  mimeType: z.enum(['video/mp4', 'video/webm', 'video/quicktime']),
  width: z.number().int().positive().max(16384).optional(),
  height: z.number().int().positive().max(16384).optional(),
  folderId: uuid.nullable().optional(),
})

const listSchema = z.object({
  state: z.enum(['active', 'archived', 'trashed']).default('active'),
  folderId: uuid.optional(),
  q: z.string().trim().max(200).optional(),
})

const updateSchema = z.object({
  title: titleSchema.optional(),
  folderId: uuid.nullable().optional(),
})

export function videoRoutes(app: FastifyInstance, ctx: AppContext) {
  const { db, storage, config } = ctx

  const dtos = (videos: Video[], userId: string) => videoDtos(ctx, videos, userId)
  const dto = async (video: Video, userId: string) => (await dtos([video], userId))[0]!

  async function checkFolder(folderId: string | null | undefined, workspaceId: string) {
    if (!folderId) return
    const folder = await db
      .selectFrom('folders')
      .select('workspace_id')
      .where('id', '=', folderId)
      .executeTakeFirst()
    if (!folder || folder.workspace_id !== workspaceId) throw notFound('Dossier')
  }

  /** Ma bibliothèque (écran 1) : mes vidéos, selon l'onglet (actives, archivées, corbeille). */
  app.get('/api/v1/workspaces/:workspaceId/videos', async (req): Promise<VideoDto[]> => {
    const user = await requireUser(ctx, req)
    const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
    await requireMember(db, workspaceId, user.id)
    const query = parse(listSchema, req.query)
    let q = db
      .selectFrom('videos')
      .selectAll()
      .where('workspace_id', '=', workspaceId)
      .where('owner_id', '=', user.id)
    if (query.state === 'active')
      q = q.where('archived_at', 'is', null).where('trashed_at', 'is', null)
    if (query.state === 'archived')
      q = q.where('archived_at', 'is not', null).where('trashed_at', 'is', null)
    if (query.state === 'trashed') q = q.where('trashed_at', 'is not', null)
    if (query.folderId) q = q.where('folder_id', '=', query.folderId)
    if (query.q) q = q.where('title', 'ilike', `%${query.q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`)
    const rows = await q
      .orderBy(query.state === 'trashed' ? 'trashed_at' : 'created_at', 'desc')
      .limit(500)
      .execute()
    return dtos(rows, user.id)
  })

  /**
   * Accueil (écran 7) : vidéos récentes de l'espace de travail que l'utilisateur peut voir
   * (les siennes et celles partagées dans un espace ouvert ou dont il est membre).
   */
  app.get('/api/v1/workspaces/:workspaceId/feed', async (req): Promise<VideoDto[]> => {
    const user = await requireUser(ctx, req)
    const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
    await requireMember(db, workspaceId, user.id)
    const rows = await db
      .selectFrom('videos')
      .selectAll()
      .where('workspace_id', '=', workspaceId)
      .where('status', '=', 'ready')
      .where('archived_at', 'is', null)
      .where('trashed_at', 'is', null)
      .where((eb) =>
        eb.or([
          eb('owner_id', '=', user.id),
          eb.exists(
            eb
              .selectFrom('video_spaces')
              .innerJoin('spaces', 'spaces.id', 'video_spaces.space_id')
              .leftJoin('space_members', (j) =>
                j
                  .onRef('space_members.space_id', '=', 'spaces.id')
                  .on('space_members.user_id', '=', user.id),
              )
              .select('video_spaces.video_id')
              .whereRef('video_spaces.video_id', '=', 'videos.id')
              .where((e) =>
                e.or([e('spaces.kind', '=', 'open'), e('space_members.user_id', 'is not', null)]),
              ),
          ),
        ]),
      )
      .orderBy('created_at', 'desc')
      .limit(12)
      .execute()
    return dtos(rows, user.id)
  })

  /** Crée la vidéo et ouvre l'envoi multipart. */
  app.post(
    '/api/v1/workspaces/:workspaceId/videos',
    async (req, reply): Promise<UploadSessionDto> => {
      const user = await requireUser(ctx, req)
      const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
      await requireMember(db, workspaceId, user.id)
      const body = parse(createSchema, req.body)
      await checkFolder(body.folderId, workspaceId)
      const ext = { 'video/webm': 'webm', 'video/quicktime': 'mov', 'video/mp4': 'mp4' }[
        body.mimeType
      ]
      const video = await db.transaction().execute(async (tx) => {
        const inserted = await tx
          .insertInto('videos')
          .values({
            workspace_id: workspaceId,
            owner_id: user.id,
            folder_id: body.folderId ?? null,
            title: body.title,
            status: 'uploading',
            duration_ms: body.durationMs,
            size_bytes: body.sizeBytes,
            mime_type: body.mimeType,
            width: body.width ?? null,
            height: body.height ?? null,
            storage_key: 'pending',
          })
          .returningAll()
          .executeTakeFirstOrThrow()
        const key = `videos/${inserted.id}/video.${ext}`
        const uploadId = await storage.startMultipart(key, body.mimeType)
        return tx
          .updateTable('videos')
          .set({ storage_key: key, upload_id: uploadId })
          .where('id', '=', inserted.id)
          .returningAll()
          .executeTakeFirstOrThrow()
      })
      reply.status(201)
      return { video: await dto(video, user.id), partSize: PART_SIZE, receivedParts: [] }
    },
  )

  /** État de l'envoi, pour reprendre après une interruption. */
  app.get('/api/v1/videos/:id/upload', async (req): Promise<UploadSessionDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await requireVideoEditor(db, id, user.id)
    const parts = await db
      .selectFrom('video_parts')
      .select('part_number')
      .where('video_id', '=', id)
      .orderBy('part_number')
      .execute()
    return {
      video: await dto(video, user.id),
      partSize: PART_SIZE,
      receivedParts: parts.map((p) => p.part_number),
    }
  })

  app.put(
    '/api/v1/videos/:id/upload/parts/:part',
    { bodyLimit: PART_SIZE + 1024 },
    async (req): Promise<{ part: number; receivedBytes: number }> => {
      const user = await requireUser(ctx, req)
      const { id, part } = parse(
        z.object({ id: uuid, part: z.coerce.number().int().min(1).max(10_000) }),
        req.params,
      )
      const { video } = await requireVideoEditor(db, id, user.id)
      if (video.status !== 'uploading' || !video.upload_id) {
        throw new ApiError(409, 'not_uploading', 'Cette vidéo est déjà envoyée.')
      }
      const body = req.body
      if (!Buffer.isBuffer(body) || body.length === 0) throw badRequest('Partie vide.')
      const lastPart = Math.max(1, Math.ceil(Number(video.size_bytes) / PART_SIZE))
      if (part > lastPart) throw badRequest('Numéro de partie invalide.')
      if (part < lastPart && body.length !== PART_SIZE)
        throw badRequest('Taille de partie invalide.')
      const etag = await storage.uploadPart(video.storage_key, video.upload_id, part, body)
      await db
        .insertInto('video_parts')
        .values({ video_id: id, part_number: part, etag, size_bytes: body.length })
        .onConflict((oc) =>
          oc.columns(['video_id', 'part_number']).doUpdateSet({ etag, size_bytes: body.length }),
        )
        .execute()
      const sum = await db
        .selectFrom('video_parts')
        .select((eb) => eb.fn.sum<number>('size_bytes').as('n'))
        .where('video_id', '=', id)
        .executeTakeFirst()
      return { part, receivedBytes: Number(sum?.n ?? 0) }
    },
  )

  app.post('/api/v1/videos/:id/upload/complete', async (req): Promise<VideoDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await requireVideoEditor(db, id, user.id)
    if (video.status === 'ready') return dto(video, user.id)
    if (!video.upload_id) throw new ApiError(409, 'not_uploading', 'Aucun envoi en cours.')
    const parts = await db
      .selectFrom('video_parts')
      .selectAll()
      .where('video_id', '=', id)
      .orderBy('part_number')
      .execute()
    const received = parts.reduce((n, p) => n + p.size_bytes, 0)
    const expected = Math.ceil(Number(video.size_bytes) / PART_SIZE)
    if (parts.length !== expected || received !== Number(video.size_bytes)) {
      throw new ApiError(409, 'incomplete', 'L’envoi n’est pas terminé.')
    }
    await storage.completeMultipart(
      video.storage_key,
      video.upload_id,
      parts.map((p) => ({ partNumber: p.part_number, etag: p.etag })),
    )
    const updated = await db.transaction().execute(async (tx) => {
      await tx.deleteFrom('video_parts').where('video_id', '=', id).execute()
      return tx
        .updateTable('videos')
        .set({ status: 'ready', upload_id: null, updated_at: new Date() })
        .where('id', '=', id)
        .returningAll()
        .executeTakeFirstOrThrow()
    })
    return dto(updated, user.id)
  })

  app.put('/api/v1/videos/:id/thumbnail', { bodyLimit: 2 * 1024 * 1024 }, async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await requireVideoEditor(db, id, user.id)
    const body = req.body
    if (!Buffer.isBuffer(body) || body.length === 0) throw badRequest('Image vide.')
    const key = `videos/${video.id}/thumbnail.jpg`
    await storage.put(key, body, 'image/jpeg')
    await db.updateTable('videos').set({ thumbnail_key: key }).where('id', '=', id).execute()
    return reply.status(204).send()
  })

  app.get('/api/v1/videos/:id', async (req): Promise<VideoDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await videoAccess(db, id, user.id)
    return dto(video, user.id)
  })

  app.patch('/api/v1/videos/:id', async (req): Promise<VideoDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const body = parse(updateSchema, req.body)
    const { video } = await requireVideoEditor(db, id, user.id)
    if (body.folderId !== undefined) await checkFolder(body.folderId, video.workspace_id)
    const updated = await db
      .updateTable('videos')
      .set({
        ...(body.title !== undefined ? { title: body.title } : {}),
        ...(body.folderId !== undefined ? { folder_id: body.folderId } : {}),
        updated_at: new Date(),
      })
      .where('id', '=', id)
      .returningAll()
      .executeTakeFirstOrThrow()
    return dto(updated, user.id)
  })

  /** Archiver (lien désactivé, jamais effacée), corbeille (30 jours), restaurer. */
  const transitions = {
    archive: { archived_at: sql<Date>`now()` },
    unarchive: { archived_at: null },
    trash: { trashed_at: sql<Date>`now()` },
    restore: { trashed_at: null },
  } as const
  for (const [action, set] of Object.entries(transitions)) {
    app.post(`/api/v1/videos/:id/${action}`, async (req): Promise<VideoDto> => {
      const user = await requireUser(ctx, req)
      const { id } = parse(idParams, req.params)
      await requireVideoEditor(db, id, user.id)
      const updated = await db
        .updateTable('videos')
        .set({ ...set, updated_at: new Date() })
        .where('id', '=', id)
        .returningAll()
        .executeTakeFirstOrThrow()
      return dto(updated, user.id)
    })
  }

  /** Suppression définitive (depuis la corbeille). */
  app.delete('/api/v1/videos/:id', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await requireVideoEditor(db, id, user.id)
    if (!video.trashed_at) {
      throw new ApiError(409, 'not_trashed', 'Placez d’abord la vidéo dans la corbeille.')
    }
    await deleteVideos(ctx, [video])
    return reply.status(204).send()
  })

  app.post('/api/v1/videos/:id/duplicate', async (req, reply): Promise<VideoDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await videoAccess(db, id, user.id)
    if (video.status !== 'ready')
      throw new ApiError(409, 'not_ready', 'La vidéo n’est pas encore prête.')
    const copy = await db
      .insertInto('videos')
      .values({
        workspace_id: video.workspace_id,
        owner_id: user.id,
        folder_id: video.owner_id === user.id ? video.folder_id : null,
        title: `Copie de ${video.title}`.slice(0, 200),
        status: 'ready',
        duration_ms: video.duration_ms,
        size_bytes: video.size_bytes,
        mime_type: video.mime_type,
        width: video.width,
        height: video.height,
        storage_key: 'pending',
      })
      .returningAll()
      .executeTakeFirstOrThrow()
    const ext = video.storage_key.split('.').pop()
    const key = `videos/${copy.id}/video.${ext}`
    await storage.copy(video.storage_key, key)
    let thumb: string | null = null
    if (video.thumbnail_key) {
      thumb = `videos/${copy.id}/thumbnail.jpg`
      await storage.copy(video.thumbnail_key, thumb)
    }
    const updated = await db
      .updateTable('videos')
      .set({ storage_key: key, thumbnail_key: thumb })
      .where('id', '=', copy.id)
      .returningAll()
      .executeTakeFirstOrThrow()
    reply.status(201)
    return dto(updated, user.id)
  })

  app.get('/api/v1/videos/:id/playback', async (req): Promise<PlaybackDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(idParams, req.params)
    const { video } = await videoAccess(db, id, user.id)
    if (video.status !== 'ready')
      throw new ApiError(409, 'not_ready', 'La vidéo est encore en cours d’envoi.')
    const v = mediaUrl(config.PUBLIC_URL, config.MEDIA_SECRET, 'video', id, PLAYBACK_TTL)
    const t = video.thumbnail_key
      ? mediaUrl(config.PUBLIC_URL, config.MEDIA_SECRET, 'thumbnail', id, PLAYBACK_TTL).url
      : null
    return { videoUrl: v.url, thumbnailUrl: t, expiresAt: new Date(v.exp * 1000).toISOString() }
  })
}

/** DTO de vidéos pour un utilisateur (droits d'édition, miniatures signées). */
export async function videoDtos(
  ctx: AppContext,
  videos: Video[],
  userId: string,
): Promise<VideoDto[]> {
  const roles = await ctx.db
    .selectFrom('memberships')
    .select(['workspace_id', 'role'])
    .where('user_id', '=', userId)
    .execute()
  const admin = new Set(roles.filter((r) => r.role !== 'member').map((r) => r.workspace_id))
  return toVideoDtos(ctx.db, videos, {
    userId,
    isAdmin: (ws) => admin.has(ws),
    thumbnailUrl: (id) =>
      mediaUrl(ctx.config.PUBLIC_URL, ctx.config.MEDIA_SECRET, 'thumbnail', id, PLAYBACK_TTL).url,
  })
}

/** Supprime définitivement des vidéos et leurs fichiers. */
export async function deleteVideos(ctx: AppContext, videos: Video[]): Promise<void> {
  for (const v of videos) {
    if (v.upload_id) await ctx.storage.abortMultipart(v.storage_key, v.upload_id)
  }
  await ctx.storage.remove(
    videos.flatMap((v) => [v.storage_key, ...(v.thumbnail_key ? [v.thumbnail_key] : [])]),
  )
  await ctx.db
    .deleteFrom('videos')
    .where(
      'id',
      'in',
      videos.map((v) => v.id),
    )
    .execute()
}
