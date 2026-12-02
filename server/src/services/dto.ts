import type { FolderDto, PersonDto, SpaceRefDto, VideoDto } from '@sargo/api'
import { initials } from '../auth.js'
import type { Db } from '../db/index.js'
import type { Video } from '../db/schema.js'

const iso = (d: Date | string | null) => (d === null ? null : new Date(d).toISOString())

export function person(u: { id: string; first_name: string; last_name: string }): PersonDto {
  return {
    id: u.id,
    name: `${u.first_name} ${u.last_name}`.trim(),
    initials: initials(u.first_name, u.last_name),
  }
}

/**
 * Convertit des lignes `videos` en DTO, avec auteur, espaces de partage et octets reçus,
 * en trois requêtes quel que soit le nombre de vidéos.
 */
export interface VideoDtoOptions {
  userId: string
  isAdmin: (workspaceId: string) => boolean
  thumbnailUrl: (videoId: string) => string
}

export async function toVideoDtos(
  db: Db,
  videos: Video[],
  { userId, isAdmin, thumbnailUrl }: VideoDtoOptions,
): Promise<VideoDto[]> {
  if (videos.length === 0) return []
  const ids = videos.map((v) => v.id)
  const ownerIds = [...new Set(videos.map((v) => v.owner_id))]
  const [owners, spaces, parts] = await Promise.all([
    db
      .selectFrom('users')
      .select(['id', 'first_name', 'last_name'])
      .where('id', 'in', ownerIds)
      .execute(),
    db
      .selectFrom('video_spaces')
      .innerJoin('spaces', 'spaces.id', 'video_spaces.space_id')
      .select(['video_spaces.video_id', 'spaces.id', 'spaces.name'])
      .where('video_spaces.video_id', 'in', ids)
      .orderBy('spaces.name')
      .execute(),
    db
      .selectFrom('video_parts')
      .select(['video_id', (eb) => eb.fn.sum<number>('size_bytes').as('received')])
      .where('video_id', 'in', ids)
      .groupBy('video_id')
      .execute(),
  ])
  const ownerById = new Map(owners.map((o) => [o.id, person(o)]))
  const spacesByVideo = new Map<string, SpaceRefDto[]>()
  for (const s of spaces) {
    const list = spacesByVideo.get(s.video_id) ?? []
    list.push({ id: s.id, name: s.name })
    spacesByVideo.set(s.video_id, list)
  }
  const received = new Map(parts.map((p) => [p.video_id, Number(p.received)]))

  return videos.map((v) => ({
    id: v.id,
    workspaceId: v.workspace_id,
    title: v.title,
    status: v.status,
    durationMs: v.duration_ms,
    sizeBytes: Number(v.size_bytes),
    receivedBytes: v.status === 'ready' ? Number(v.size_bytes) : (received.get(v.id) ?? 0),
    width: v.width,
    height: v.height,
    owner: ownerById.get(v.owner_id) ?? { id: v.owner_id, name: '', initials: '?' },
    folderId: v.folder_id,
    spaces: spacesByVideo.get(v.id) ?? [],
    thumbnailUrl: v.thumbnail_key ? thumbnailUrl(v.id) : null,
    createdAt: iso(v.created_at)!,
    updatedAt: iso(v.updated_at)!,
    archivedAt: iso(v.archived_at),
    trashedAt: iso(v.trashed_at),
    canEdit: v.owner_id === userId || isAdmin(v.workspace_id),
  }))
}

export async function toFolderDtos(
  db: Db,
  folders: Array<{
    id: string
    name: string
    space_id: string | null
    parent_id: string | null
    created_at: Date | string
  }>,
): Promise<FolderDto[]> {
  if (folders.length === 0) return []
  const counts = await db
    .selectFrom('videos')
    .select(['folder_id', (eb) => eb.fn.countAll<number>().as('n')])
    .where(
      'folder_id',
      'in',
      folders.map((f) => f.id),
    )
    .where('trashed_at', 'is', null)
    .where('archived_at', 'is', null)
    .groupBy('folder_id')
    .execute()
  const byId = new Map(counts.map((c) => [c.folder_id, Number(c.n)]))
  return folders.map((f) => ({
    id: f.id,
    name: f.name,
    spaceId: f.space_id,
    parentId: f.parent_id,
    videoCount: byId.get(f.id) ?? 0,
    createdAt: iso(f.created_at)!,
  }))
}
