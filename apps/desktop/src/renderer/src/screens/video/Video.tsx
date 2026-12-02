import {
  Avatar,
  Button,
  ButtonLink,
  IconArchive,
  IconBookmark,
  IconMenu,
  IconMore,
  IconPencil,
  IconTrash,
  Menu,
  MenuItem,
  MenuSeparator,
} from '@sargo/ui'
import { useNavigate, useParams, useSearchParams, Navigate } from 'react-router-dom'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { useUploadProgress } from '../../components/VideoCard'
import { useVideoActions } from '../../components/useVideoActions'
import { timeAgo } from '../../format'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useMe, useWorkspace } from '../../session'
import { Player } from './Player'
import s from './Video.module.css'
import type { VideoDto } from '@sargo/api'

/** Écran 3 — page vidéo (étape 2 : lecture depuis le serveur, actions de base). */
export function VideoPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const startMs = Number(params.get('t') ?? 0) || 0
  const me = useMe()
  const workspace = useWorkspace()
  const navigate = useNavigate()
  const video = useAsync(() => api('videos.get', id), [id])
  const v = video.data
  const playback = useAsync(
    () => (v?.status === 'ready' ? api('videos.playback', id) : Promise.resolve(null)),
    [id, v?.status],
  )
  const folders = useAsync(
    () => (workspace ? api('folders.list', workspace.id) : Promise.resolve([])),
    [workspace?.id],
  )
  const { actions, dialogs } = useVideoActions({
    workspaceId: workspace?.id ?? null,
    folders: folders.data ?? [],
    spaces: [],
    update: () => navigate(routes.bibliotheque),
  })

  if (me === null) return <Navigate key={id} to={routes.connexion} replace />

  return (
    <div className={s.page}>
      <header className={s.header}>
        <ButtonLink
          href={`#${routes.bibliotheque}`}
          variant="ghost"
          iconOnly
          aria-label="Ouvrir la bibliothèque"
        >
          <IconMenu size={18} />
        </ButtonLink>
        <a href={`#${routes.accueil}`} className={s.logo} aria-label="Sargo Clip — accueil" />
        <div className={s.titles}>
          <h1 className={s.title}>{v?.title ?? (video.error ? 'Vidéo introuvable' : '')}</h1>
          {v && (
            <div className={s.byline}>
              {v.owner.name} · {timeAgo(v.createdAt)}
            </div>
          )}
        </div>
        {v && (
          <VideoMenu
            video={v}
            onRename={() => actions.rename?.(v)}
            onTrash={() => actions.trash?.(v)}
          />
        )}
        {me && <Avatar name={me.user.name} initials={me.user.initials} tone="ink" decorative />}
      </header>
      <main className={s.main}>
        {video.error && (
          <div role="alert" className={s.notice}>
            {video.error}
          </div>
        )}
        {v && v.status !== 'ready' && <UploadingNotice video={v} />}
        {v && playback.data && (
          <Player
            src={playback.data.videoUrl}
            poster={playback.data.thumbnailUrl}
            durationMs={v.durationMs}
            startMs={startMs}
            onProgress={(ms) => void api('videos.progress', v.id, ms).catch(() => undefined)}
          />
        )}
        {playback.error && (
          <div role="alert" className={s.notice}>
            {playback.error}
          </div>
        )}
      </main>
      {dialogs}
    </div>
  )
}

function UploadingNotice({ video }: { video: VideoDto }) {
  const progress = useUploadProgress(video)
  return (
    <div className={s.player}>
      <div className={s.stage}>
        <div className={s.uploading} role="status">
          Envoi en cours… <span className="sc-num">{progress} %</span>
        </div>
      </div>
    </div>
  )
}

function VideoMenu({
  video: v,
  onRename,
  onTrash,
}: {
  video: VideoDto
  onRename: () => void
  onTrash: () => void
}) {
  const run = (fn: () => Promise<unknown>, message: string) =>
    void fn().then(
      () => {
        toast(message)
        refreshData()
      },
      (err) => toast(errorMessage(err)),
    )
  return (
    <Menu
      label="Plus d’actions"
      trigger={(props) => (
        <Button variant="ghost" iconOnly aria-label="Plus d’actions" {...props}>
          <IconMore size={18} />
        </Button>
      )}
    >
      <MenuItem
        icon={<IconBookmark />}
        onSelect={() =>
          run(() => api('watchLater.add', v.id), 'Ajoutée à « À regarder plus tard »')
        }
      >
        À regarder plus tard
      </MenuItem>
      {v.canEdit && (
        <>
          <MenuItem icon={<IconPencil />} onSelect={onRename}>
            Renommer
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            icon={<IconArchive />}
            onSelect={() =>
              v.archivedAt
                ? run(() => api('videos.action', v.id, 'unarchive'), 'Vidéo désarchivée')
                : run(() => api('videos.action', v.id, 'archive'), 'Vidéo archivée')
            }
          >
            {v.archivedAt ? 'Désarchiver' : 'Archiver'}
          </MenuItem>
          <MenuItem danger icon={<IconTrash />} onSelect={onTrash}>
            Supprimer
          </MenuItem>
        </>
      )}
    </Menu>
  )
}
