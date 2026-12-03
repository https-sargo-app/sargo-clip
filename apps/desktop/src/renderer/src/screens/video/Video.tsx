import {
  Button,
  ButtonLink,
  IconArchive,
  IconBookmark,
  IconFolder,
  IconMenu,
  IconMore,
  IconPencil,
  IconTrash,
  Menu,
  MenuItem,
  MenuSeparator,
} from '@sargo/ui'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import type { VideoDto } from '../../../../shared/library'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { useVideoActions } from '../../components/useVideoActions'
import { timeAgo } from '../../format'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { Player } from './Player'
import s from './Video.module.css'

/** Écran 3 — page vidéo : lecture du fichier local, actions de base. */
export function VideoPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const startMs = Number(params.get('t') ?? 0) || 0
  const navigate = useNavigate()
  const video = useAsync(() => api('videos.get', id), [id])
  const v = video.data
  const folders = useAsync(() => api('folders.list'), [])
  const { actions, dialogs } = useVideoActions({
    folders: folders.data ?? [],
    update: () => navigate(routes.bibliotheque),
  })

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
          {v && <div className={s.byline}>{timeAgo(v.createdAt)}</div>}
        </div>
        {v && (
          <VideoMenu
            video={v}
            onRename={() => actions.rename?.(v)}
            onMove={() => actions.move?.(v)}
            onTrash={() => actions.trash?.(v)}
          />
        )}
      </header>
      <main className={s.main}>
        {video.error && (
          <div role="alert" className={s.notice}>
            {video.error}
          </div>
        )}
        {v && (
          <Player
            key={v.id}
            src={v.videoUrl}
            poster={v.thumbnailUrl}
            durationMs={v.durationMs}
            startMs={startMs}
            onProgress={(ms) => void api('videos.progress', v.id, ms).catch(() => undefined)}
          />
        )}
      </main>
      {dialogs}
    </div>
  )
}

function VideoMenu({
  video: v,
  onRename,
  onMove,
  onTrash,
}: {
  video: VideoDto
  onRename: () => void
  onMove: () => void
  onTrash: () => void
}) {
  const run = (fn: () => Promise<unknown>, message?: string) =>
    void fn().then(
      () => {
        if (message) toast(message)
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
      <MenuItem icon={<IconPencil />} onSelect={onRename}>
        Renommer
      </MenuItem>
      <MenuItem icon={<IconFolder />} onSelect={onMove}>
        Déplacer vers…
      </MenuItem>
      <MenuItem icon={<IconFolder />} onSelect={() => run(() => api('videos.reveal', v.id))}>
        Afficher dans le dossier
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
    </Menu>
  )
}
