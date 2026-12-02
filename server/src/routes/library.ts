import type {
  FolderDto,
  HistoryEntryDto,
  SpaceDetailDto,
  SpaceDto,
  WatchLaterEntryDto,
} from '@sargo/api'
import type { FastifyInstance } from 'fastify'
import { sql } from 'kysely'
import { z } from 'zod'
import type { AppContext } from '../context.js'
import type { Db } from '../db/index.js'
import { ApiError, forbidden, notFound } from '../errors.js'
import { parse, requireUser } from '../http.js'
import { canSeeSpace, requireMember, videoAccess } from '../services/access.js'
import { person, toFolderDtos } from '../services/dto.js'
import { videoDtos } from './videos.js'

const uuid = z.string().uuid('Identifiant invalide.')
const nameSchema = (what: string) =>
  z
    .string()
    .trim()
    .min(1, `Donnez un nom ${what}.`)
    .max(120, 'Nom trop long (120 caractères au plus).')

/** Espaces d'un espace de travail, avec le statut de l'utilisateur dans chacun. */
async function spaceDtos(
  db: Db,
  workspaceId: string,
  userId: string,
  spaceIds?: string[],
): Promise<SpaceDto[]> {
  let q = db
    .selectFrom('spaces')
    .leftJoin('space_members as me', (j) =>
      j.onRef('me.space_id', '=', 'spaces.id').on('me.user_id', '=', userId),
    )
    .leftJoin('space_requests as req', (j) =>
      j.onRef('req.space_id', '=', 'spaces.id').on('req.user_id', '=', userId),
    )
    .select([
      'spaces.id',
      'spaces.name',
      'spaces.description',
      'spaces.kind',
      'spaces.is_default',
      'spaces.created_at',
      'me.role as myRole',
      'req.user_id as requested',
      (eb) =>
        eb
          .selectFrom('space_members as sm')
          .select((e) => e.fn.countAll<number>().as('n'))
          .whereRef('sm.space_id', '=', 'spaces.id')
          .as('memberCount'),
      (eb) =>
        eb
          .selectFrom('video_spaces as vs')
          .innerJoin('videos as v', 'v.id', 'vs.video_id')
          .select((e) => e.fn.countAll<number>().as('n'))
          .whereRef('vs.space_id', '=', 'spaces.id')
          .where('v.trashed_at', 'is', null)
          .where('v.archived_at', 'is', null)
          .as('videoCount'),
    ])
    .where('spaces.workspace_id', '=', workspaceId)
  if (spaceIds) q = q.where('spaces.id', 'in', spaceIds)
  const rows = await q.orderBy('spaces.is_default', 'desc').orderBy('spaces.name').execute()
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    kind: r.kind,
    isDefault: r.is_default,
    memberCount: Number(r.memberCount),
    videoCount: Number(r.videoCount),
    // L'espace par défaut (« Tout … ») inclut tous les membres de l'espace de travail.
    membership: r.myRole ?? (r.is_default ? 'member' : r.requested ? 'requested' : null),
    createdAt: new Date(r.created_at).toISOString(),
  }))
}

export function libraryRoutes(app: FastifyInstance, ctx: AppContext) {
  const { db } = ctx

  // ——— Dossiers ———
  app.get('/api/v1/workspaces/:workspaceId/folders', async (req): Promise<FolderDto[]> => {
    const user = await requireUser(ctx, req)
    const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
    await requireMember(db, workspaceId, user.id)
    const rows = await db
      .selectFrom('folders')
      .selectAll()
      .where('workspace_id', '=', workspaceId)
      .where('owner_id', '=', user.id)
      .where('space_id', 'is', null)
      .orderBy('name')
      .execute()
    return toFolderDtos(db, rows)
  })

  app.post('/api/v1/workspaces/:workspaceId/folders', async (req, reply): Promise<FolderDto> => {
    const user = await requireUser(ctx, req)
    const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
    await requireMember(db, workspaceId, user.id)
    const body = parse(
      z.object({
        name: nameSchema('au dossier'),
        spaceId: uuid.nullable().optional(),
        parentId: uuid.nullable().optional(),
      }),
      req.body,
    )
    if (body.spaceId) {
      const s = await canSeeSpace(db, body.spaceId, user.id)
      if (s.space.workspace_id !== workspaceId || (!s.spaceRole && !s.space.is_default))
        throw forbidden()
    }
    if (body.parentId) {
      const parent = await db
        .selectFrom('folders')
        .selectAll()
        .where('id', '=', body.parentId)
        .executeTakeFirst()
      if (!parent || parent.workspace_id !== workspaceId) throw notFound('Dossier')
    }
    const row = await db
      .insertInto('folders')
      .values({
        workspace_id: workspaceId,
        owner_id: user.id,
        space_id: body.spaceId ?? null,
        parent_id: body.parentId ?? null,
        name: body.name,
      })
      .returningAll()
      .executeTakeFirstOrThrow()
    reply.status(201)
    return (await toFolderDtos(db, [row]))[0]!
  })

  app.patch('/api/v1/folders/:id', async (req): Promise<FolderDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const { name } = parse(z.object({ name: nameSchema('au dossier') }), req.body)
    const row = await db
      .updateTable('folders')
      .set({ name })
      .where('id', '=', id)
      .where('owner_id', '=', user.id)
      .returningAll()
      .executeTakeFirst()
    if (!row) throw notFound('Dossier')
    return (await toFolderDtos(db, [row]))[0]!
  })

  /** Supprime le dossier ; ses vidéos restent dans la bibliothèque. */
  app.delete('/api/v1/folders/:id', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const res = await db
      .deleteFrom('folders')
      .where('id', '=', id)
      .where('owner_id', '=', user.id)
      .executeTakeFirst()
    if (!res.numDeletedRows) throw notFound('Dossier')
    return reply.status(204).send()
  })

  // ——— Espaces (écrans 11 et 17) ———
  app.get('/api/v1/workspaces/:workspaceId/spaces', async (req): Promise<SpaceDto[]> => {
    const user = await requireUser(ctx, req)
    const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
    await requireMember(db, workspaceId, user.id)
    return spaceDtos(db, workspaceId, user.id)
  })

  app.post('/api/v1/workspaces/:workspaceId/spaces', async (req, reply): Promise<SpaceDto> => {
    const user = await requireUser(ctx, req)
    const { workspaceId } = parse(z.object({ workspaceId: uuid }), req.params)
    await requireMember(db, workspaceId, user.id)
    const body = parse(
      z.object({
        name: nameSchema('à l’espace'),
        description: z.string().trim().max(500).default(''),
        kind: z.enum(['open', 'closed']),
      }),
      req.body,
    )
    const id = await db.transaction().execute(async (tx) => {
      const s = await tx
        .insertInto('spaces')
        .values({
          workspace_id: workspaceId,
          name: body.name,
          description: body.description,
          kind: body.kind,
          created_by: user.id,
        })
        .returning('id')
        .executeTakeFirstOrThrow()
      await tx
        .insertInto('space_members')
        .values({ space_id: s.id, user_id: user.id, role: 'manager' })
        .execute()
      return s.id
    })
    reply.status(201)
    return (await spaceDtos(db, workspaceId, user.id, [id]))[0]!
  })

  app.get('/api/v1/spaces/:id', async (req): Promise<SpaceDetailDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const { space, visible } = await canSeeSpace(db, id, user.id)
    const dto = (await spaceDtos(db, space.workspace_id, user.id, [id]))[0]!
    if (!visible) return { space: dto, members: [], folders: [], videos: [] }
    const [members, folders, videos] = await Promise.all([
      space.is_default
        ? db
            .selectFrom('memberships')
            .innerJoin('users', 'users.id', 'memberships.user_id')
            .select(['users.id', 'users.first_name', 'users.last_name'])
            .where('memberships.workspace_id', '=', space.workspace_id)
            .execute()
        : db
            .selectFrom('space_members')
            .innerJoin('users', 'users.id', 'space_members.user_id')
            .select(['users.id', 'users.first_name', 'users.last_name'])
            .where('space_members.space_id', '=', id)
            .execute(),
      db.selectFrom('folders').selectAll().where('space_id', '=', id).orderBy('name').execute(),
      db
        .selectFrom('videos')
        .innerJoin('video_spaces', 'video_spaces.video_id', 'videos.id')
        .selectAll('videos')
        .where('video_spaces.space_id', '=', id)
        .where('videos.trashed_at', 'is', null)
        .where('videos.archived_at', 'is', null)
        .orderBy('video_spaces.shared_at', 'desc')
        .execute(),
    ])
    return {
      space: dto,
      members: members.map(person),
      folders: await toFolderDtos(db, folders),
      videos: await videoDtos(ctx, videos, user.id),
    }
  })

  /** Rejoindre un espace ouvert, ou demander l'accès à un espace fermé. */
  app.post('/api/v1/spaces/:id/join', async (req): Promise<SpaceDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const { space } = await canSeeSpace(db, id, user.id)
    if (space.kind === 'open') {
      await db
        .insertInto('space_members')
        .values({ space_id: id, user_id: user.id, role: 'member' })
        .onConflict((oc) => oc.doNothing())
        .execute()
    } else {
      await db
        .insertInto('space_requests')
        .values({ space_id: id, user_id: user.id })
        .onConflict((oc) => oc.doNothing())
        .execute()
    }
    return (await spaceDtos(db, space.workspace_id, user.id, [id]))[0]!
  })

  app.post('/api/v1/spaces/:id/leave', async (req): Promise<SpaceDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const { space } = await canSeeSpace(db, id, user.id)
    if (space.is_default) {
      throw new ApiError(
        409,
        'default_space',
        'On ne peut pas quitter l’espace commun de l’équipe.',
      )
    }
    await db
      .deleteFrom('space_members')
      .where('space_id', '=', id)
      .where('user_id', '=', user.id)
      .execute()
    await db
      .deleteFrom('space_requests')
      .where('space_id', '=', id)
      .where('user_id', '=', user.id)
      .execute()
    return (await spaceDtos(db, space.workspace_id, user.id, [id]))[0]!
  })

  /** Partager une vidéo dans un espace (popover « Partager dans un espace », écran 1). */
  app.post('/api/v1/spaces/:id/videos', async (req): Promise<SpaceDto> => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const { videoId } = parse(z.object({ videoId: uuid }), req.body)
    const { space, spaceRole } = await canSeeSpace(db, id, user.id)
    if (!spaceRole && !space.is_default) throw forbidden()
    const { video, canEdit } = await videoAccess(db, videoId, user.id)
    if (!canEdit || video.workspace_id !== space.workspace_id) throw forbidden()
    await db
      .insertInto('video_spaces')
      .values({ video_id: videoId, space_id: id, shared_by: user.id })
      .onConflict((oc) => oc.doNothing())
      .execute()
    return (await spaceDtos(db, space.workspace_id, user.id, [id]))[0]!
  })

  app.delete('/api/v1/spaces/:id/videos/:videoId', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { id, videoId } = parse(z.object({ id: uuid, videoId: uuid }), req.params)
    await canSeeSpace(db, id, user.id)
    const { canEdit } = await videoAccess(db, videoId, user.id)
    if (!canEdit) throw forbidden()
    await db
      .deleteFrom('video_spaces')
      .where('space_id', '=', id)
      .where('video_id', '=', videoId)
      .execute()
    return reply.status(204).send()
  })

  // ——— Historique et « À regarder plus tard » (écran 12) ———
  app.put('/api/v1/videos/:id/progress', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { id } = parse(z.object({ id: uuid }), req.params)
    const { positionMs } = parse(
      z.object({
        positionMs: z
          .number()
          .int()
          .min(0)
          .max(24 * 3600_000),
      }),
      req.body,
    )
    await videoAccess(db, id, user.id)
    await db
      .insertInto('watch_history')
      .values({ user_id: user.id, video_id: id, position_ms: positionMs })
      .onConflict((oc) =>
        oc
          .columns(['user_id', 'video_id'])
          .doUpdateSet({ position_ms: positionMs, updated_at: sql`now()` }),
      )
      .execute()
    return reply.status(204).send()
  })

  app.get('/api/v1/me/history', async (req): Promise<HistoryEntryDto[]> => {
    const user = await requireUser(ctx, req)
    const rows = await db
      .selectFrom('watch_history')
      .innerJoin('videos', 'videos.id', 'watch_history.video_id')
      .selectAll('videos')
      .select(['watch_history.position_ms', 'watch_history.updated_at as watched_at'])
      .where('watch_history.user_id', '=', user.id)
      .where('videos.trashed_at', 'is', null)
      .orderBy('watch_history.updated_at', 'desc')
      .limit(200)
      .execute()
    const videos = await videoDtos(ctx, rows, user.id)
    return rows.map((r, i) => ({
      video: videos[i]!,
      positionMs: r.position_ms,
      watchedAt: new Date(r.watched_at).toISOString(),
    }))
  })

  app.delete('/api/v1/me/history', async (req, reply) => {
    const user = await requireUser(ctx, req)
    await db.deleteFrom('watch_history').where('user_id', '=', user.id).execute()
    return reply.status(204).send()
  })

  app.delete('/api/v1/me/history/:videoId', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { videoId } = parse(z.object({ videoId: uuid }), req.params)
    await db
      .deleteFrom('watch_history')
      .where('user_id', '=', user.id)
      .where('video_id', '=', videoId)
      .execute()
    return reply.status(204).send()
  })

  app.get('/api/v1/me/watch-later', async (req): Promise<WatchLaterEntryDto[]> => {
    const user = await requireUser(ctx, req)
    const rows = await db
      .selectFrom('watch_later')
      .innerJoin('videos', 'videos.id', 'watch_later.video_id')
      .selectAll('videos')
      .select('watch_later.added_at')
      .where('watch_later.user_id', '=', user.id)
      .where('videos.trashed_at', 'is', null)
      .orderBy('watch_later.added_at', 'desc')
      .execute()
    const videos = await videoDtos(ctx, rows, user.id)
    return rows.map((r, i) => ({ video: videos[i]!, addedAt: new Date(r.added_at).toISOString() }))
  })

  app.put('/api/v1/me/watch-later/:videoId', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { videoId } = parse(z.object({ videoId: uuid }), req.params)
    await videoAccess(db, videoId, user.id)
    await db
      .insertInto('watch_later')
      .values({ user_id: user.id, video_id: videoId })
      .onConflict((oc) => oc.doNothing())
      .execute()
    return reply.status(204).send()
  })

  app.delete('/api/v1/me/watch-later/:videoId', async (req, reply) => {
    const user = await requireUser(ctx, req)
    const { videoId } = parse(z.object({ videoId: uuid }), req.params)
    await db
      .deleteFrom('watch_later')
      .where('user_id', '=', user.id)
      .where('video_id', '=', videoId)
      .execute()
    return reply.status(204).send()
  })
}
