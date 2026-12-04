import {
  Button,
  ButtonLink,
  IconArchive,
  IconBookmark,
  IconFolder,
  IconMenu,
  IconMore,
  IconPencil,
  IconShare,
  IconTrash,
  Menu,
  MenuItem,
  MenuSeparator,
} from '@sargo/ui'
import { useMemo, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import type { VideoDto } from '../../../../shared/library'
import { shownChapters } from '../../../../shared/chapters'
import { identitySegments, outputLines, planSegments } from '../../../../shared/transcript'
import { api, errorMessage } from '../../api'
import { ShareDialog } from '../../components/ShareDialog'
import { toast } from '../../components/toast'
import { useVideoActions } from '../../components/useVideoActions'
import { timeAgo } from '../../format'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { Player, type PlayerHandle } from './Player'
import { VideoDetails } from './VideoDetails'
import { VideoPanel } from './VideoPanel'
import s from './Video.module.css'

/** Écran 3 — page vidéo : lecture du fichier local, actions de base. */
export function VideoPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const startMs = Number(params.get('t') ?? 0) || 0
  const navigate = useNavigate()
  // « Vidéo prête » → « Partager » ouvre la page avec le dialogue déjà affiché.
  const [sharing, setSharing] = useState(params.get('partager') === '1')
  const video = useAsync(() => api('videos.get', id), [id])
  const v = video.data
  const folders = useAsync(() => api('folders.list'), [])
  const captions = useAsync(() => api('captions.get', id), [id])
  const c = captions.data
  // Passages de la vidéo finale (montage appliqué) : sous-titres et chapitres y sont placés.
  const segments = useMemo(
    () => (c ? (c.plan ? planSegments(c.plan, c.tracks) : identitySegments(c.durationMs)) : null),
    [c],
  )
  const lines = useMemo(() => (c && segments ? outputLines(c.tracks, segments) : []), [c, segments])
  const chapters = useMemo(
    () => (v && segments ? shownChapters(v.chapters, segments) : []),
    [v, segments],
  )
  const player = useRef<PlayerHandle>(null)
  const [timeMs, setTimeMs] = useState(startMs)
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
          <Button variant="primary" shape="pill" size="sm" onClick={() => setSharing(true)}>
            <IconShare size={14} />
            Partager
          </Button>
        )}
        {v && (
          <VideoMenu
            video={v}
            onRename={() => actions.rename?.(v)}
            onMove={() => actions.move?.(v)}
            onTrash={() => actions.trash?.(v)}
          />
        )}
      </header>
      <div className={s.body}>
        <main className={s.main}>
          {video.error && (
            <div role="alert" className={s.notice}>
              {video.error}
            </div>
          )}
          {v && (
            <Player
              ref={player}
              key={`${v.id}:${v.updatedAt}`}
              captions={c ? { lines, style: c.style } : null}
              chapters={chapters}
              onTime={setTimeMs}
              src={v.videoUrl}
              poster={v.thumbnailUrl}
              durationMs={v.durationMs}
              startMs={startMs}
              onProgress={(ms) => void api('videos.progress', v.id, ms).catch(() => undefined)}
            />
          )}
          {v && (
            <VideoDetails
              video={v}
              chapters={chapters}
              segments={segments}
              timeMs={timeMs}
              onSeek={(ms) => player.current?.seek(ms)}
            />
          )}
        </main>
        {v && (
          <VideoPanel
            videoId={v.id}
            captions={c}
            lines={lines}
            timeMs={timeMs}
            onSeek={(ms) => player.current?.seek(ms)}
          />
        )}
      </div>
      {dialogs}
      {sharing && v && (
        <ShareDialog key={v.id} video={v} atMs={timeMs} onClose={() => setSharing(false)} />
      )}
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
