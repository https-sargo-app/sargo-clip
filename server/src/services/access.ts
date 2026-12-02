import type { Db } from '../db/index.js'
import type { Video } from '../db/schema.js'
import { forbidden, notFound } from '../errors.js'

export type WorkspaceRole = 'owner' | 'admin' | 'member'

export async function workspaceRole(db: Db, workspaceId: string, userId: string) {
  const row = await db
    .selectFrom('memberships')
    .select('role')
    .where('workspace_id', '=', workspaceId)
    .where('user_id', '=', userId)
    .executeTakeFirst()
  return row?.role ?? null
}

/** Rôle dans l'espace de travail, ou 403. */
export async function requireMember(
  db: Db,
  workspaceId: string,
  userId: string,
): Promise<WorkspaceRole> {
  const role = await workspaceRole(db, workspaceId, userId)
  if (!role) throw forbidden()
  return role
}

const isAdmin = (role: WorkspaceRole | null) => role === 'owner' || role === 'admin'

export interface VideoAccess {
  video: Video
  canEdit: boolean
  role: WorkspaceRole
}

/**
 * Accès à une vidéo :
 * - l'auteur, les propriétaires et administrateurs de l'espace de travail la voient et la modifient ;
 * - les membres la voient si elle est partagée dans un espace ouvert, ou dans un espace fermé
 *   dont ils sont membres.
 */
export async function videoAccess(db: Db, videoId: string, userId: string): Promise<VideoAccess> {
  const video = await db
    .selectFrom('videos')
    .selectAll()
    .where('id', '=', videoId)
    .executeTakeFirst()
  if (!video) throw notFound('Vidéo')
  const role = await workspaceRole(db, video.workspace_id, userId)
  if (!role) throw notFound('Vidéo')
  if (video.owner_id === userId || isAdmin(role)) return { video, canEdit: true, role }
  const shared = await db
    .selectFrom('video_spaces')
    .innerJoin('spaces', 'spaces.id', 'video_spaces.space_id')
    .leftJoin('space_members', (j) =>
      j.onRef('space_members.space_id', '=', 'spaces.id').on('space_members.user_id', '=', userId),
    )
    .select('spaces.id')
    .where('video_spaces.video_id', '=', videoId)
    .where((eb) =>
      eb.or([eb('spaces.kind', '=', 'open'), eb('space_members.user_id', 'is not', null)]),
    )
    .executeTakeFirst()
  if (!shared) throw notFound('Vidéo')
  return { video, canEdit: false, role }
}

export async function requireVideoEditor(
  db: Db,
  videoId: string,
  userId: string,
): Promise<VideoAccess> {
  const access = await videoAccess(db, videoId, userId)
  if (!access.canEdit) throw forbidden()
  return access
}

/** L'utilisateur peut-il voir le contenu de cet espace ? */
export async function canSeeSpace(db: Db, spaceId: string, userId: string) {
  const space = await db
    .selectFrom('spaces')
    .selectAll()
    .where('id', '=', spaceId)
    .executeTakeFirst()
  if (!space) throw notFound('Espace')
  const role = await workspaceRole(db, space.workspace_id, userId)
  if (!role) throw notFound('Espace')
  const member = await db
    .selectFrom('space_members')
    .select('role')
    .where('space_id', '=', spaceId)
    .where('user_id', '=', userId)
    .executeTakeFirst()
  const visible = space.kind === 'open' || !!member || isAdmin(role)
  return { space, role, spaceRole: member?.role ?? null, visible }
}
