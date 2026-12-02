import type { ColumnType, Generated, Insertable, Selectable } from 'kysely'

type Timestamp = ColumnType<Date, Date | string | undefined, Date | string>
type NullableTimestamp = ColumnType<
  Date | null,
  Date | string | null | undefined,
  Date | string | null
>

export interface UsersTable {
  id: Generated<string>
  email: string
  password_hash: string
  first_name: string
  last_name: string
  created_at: Timestamp
}

export interface SessionsTable {
  id: Generated<string>
  user_id: string
  token_hash: string
  created_at: Timestamp
  last_used_at: Timestamp
  expires_at: Timestamp
}

export interface WorkspacesTable {
  id: Generated<string>
  name: string
  created_at: Timestamp
}

export interface MembershipsTable {
  workspace_id: string
  user_id: string
  role: 'owner' | 'admin' | 'member'
  created_at: Timestamp
}

export interface SpacesTable {
  id: Generated<string>
  workspace_id: string
  name: string
  description: Generated<string>
  kind: 'open' | 'closed'
  is_default: Generated<boolean>
  created_by: string | null
  created_at: Timestamp
}

export interface SpaceMembersTable {
  space_id: string
  user_id: string
  role: 'manager' | 'member'
  joined_at: Timestamp
}

export interface SpaceRequestsTable {
  space_id: string
  user_id: string
  created_at: Timestamp
}

export interface FoldersTable {
  id: Generated<string>
  workspace_id: string
  owner_id: string
  space_id: string | null
  parent_id: string | null
  name: string
  created_at: Timestamp
}

export interface VideosTable {
  id: Generated<string>
  workspace_id: string
  owner_id: string
  folder_id: string | null
  title: string
  status: 'uploading' | 'ready'
  duration_ms: number
  size_bytes: number
  mime_type: string
  width: number | null
  height: number | null
  storage_key: string
  thumbnail_key: string | null
  upload_id: string | null
  archived_at: NullableTimestamp
  trashed_at: NullableTimestamp
  created_at: Timestamp
  updated_at: Timestamp
}

export interface VideoPartsTable {
  video_id: string
  part_number: number
  etag: string
  size_bytes: number
}

export interface VideoSpacesTable {
  video_id: string
  space_id: string
  shared_by: string | null
  shared_at: Timestamp
}

export interface WatchHistoryTable {
  user_id: string
  video_id: string
  position_ms: number
  updated_at: Timestamp
}

export interface WatchLaterTable {
  user_id: string
  video_id: string
  added_at: Timestamp
}

export interface Database {
  users: UsersTable
  sessions: SessionsTable
  workspaces: WorkspacesTable
  memberships: MembershipsTable
  spaces: SpacesTable
  space_members: SpaceMembersTable
  space_requests: SpaceRequestsTable
  folders: FoldersTable
  videos: VideosTable
  video_parts: VideoPartsTable
  video_spaces: VideoSpacesTable
  watch_history: WatchHistoryTable
  watch_later: WatchLaterTable
}

export type User = Selectable<UsersTable>
export type Video = Selectable<VideosTable>
export type NewVideo = Insertable<VideosTable>
