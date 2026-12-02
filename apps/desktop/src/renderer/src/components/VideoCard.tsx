import type { VideoDto } from '@sargo/api'
import {
  Avatar,
  Badge,
  Button,
  cx,
  IconArchive,
  IconChevronDown,
  IconCopy,
  IconFolderMove,
  IconMore,
  IconPencil,
  IconPlay,
  IconTrash,
  Menu,
  MenuItem,
  MenuSeparator,
} from '@sargo/ui'
import type { ReactNode } from 'react'
import { formatDuration } from '../../../shared/recorder'
import { timeAgo } from '../format'
import { routes } from '../routes'
import { useUploads } from '../session'
import s from './VideoCard.module.css'

export interface VideoCardActions {
  rename?: (v: VideoDto) => void
  move?: (v: VideoDto) => void
  duplicate?: (v: VideoDto) => void
  archive?: (v: VideoDto) => void
  unarchive?: (v: VideoDto) => void
  trash?: (v: VideoDto) => void
}

export interface VideoCardProps {
  video: VideoDto
  actions?: VideoCardActions
  selected?: boolean
  onToggleSelect?: (v: VideoDto) => void
  /** Bouton « Non partagée » / espaces, qui ouvre le popover de partage. */
  share?: ReactNode
}

/** Avancement de l'envoi : octets envoyés par cet ordinateur, sinon reçus par le serveur. */
export function useUploadProgress(video: VideoDto): number {
  const uploads = useUploads()
  const local = uploads.find((u) => u.videoId === video.id)
  const sent = local ? local.sentBytes : video.receivedBytes
  return video.sizeBytes > 0 ? Math.min(100, Math.round((sent / video.sizeBytes) * 100)) : 0
}

/** Carte vidéo de la bibliothèque (Main.dc.html · .vcard). */
export function VideoCard({
  video: v,
  actions = {},
  selected,
  onToggleSelect,
  share,
}: VideoCardProps) {
  const progress = useUploadProgress(v)
  const processing = v.status !== 'ready'
  const href = `#${routes.video(v.id)}`
  const menuItems = v.canEdit && Object.keys(actions).length > 0

  return (
    <div className={s.card} data-selected={selected || undefined}>
      <a
        href={processing ? undefined : href}
        className={s.thumbLink}
        aria-label={v.title}
        aria-disabled={processing || undefined}
      >
        <div className={s.thumb}>
          {v.thumbnailUrl && (
            <img className={s.thumbImg} src={v.thumbnailUrl} alt="" loading="lazy" />
          )}
          {processing ? (
            <div className={s.processing}>
              <div className={s.step}>
                <svg
                  className={s.spinner}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" stroke="#E5E5E5" strokeWidth="3" />
                  <path
                    d="M21 12a9 9 0 0 0-9-9"
                    stroke="#0A0A0A"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                Envoi en cours…
              </div>
              <div
                role="progressbar"
                aria-label="Envoi de la vidéo"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className={s.bar}
              >
                <div className={s.barFill} style={{ width: `${progress}%` }} />
              </div>
              <div className={`${s.percent} sc-num`}>{progress} %</div>
            </div>
          ) : (
            <>
              <div className={s.play} aria-hidden="true">
                <span className={s.playCircle}>
                  <IconPlay size={16} style={{ marginLeft: 2 }} />
                </span>
              </div>
              <div className={s.badges}>
                <Badge>{formatDuration(v.durationMs)}</Badge>
              </div>
            </>
          )}
        </div>
      </a>
      <div className={s.meta}>
        <Avatar
          name={v.owner.name}
          initials={v.owner.initials}
          size={24}
          className={s.metaAvatar}
          decorative
        />
        <span className={s.metaText}>
          <span>
            <span className={s.author}>{v.owner.name}</span>
            <span className={s.ago}> · {timeAgo(v.createdAt)}</span>
          </span>
          {share}
        </span>
      </div>
      {processing ? (
        <span className={s.title}>{v.title}</span>
      ) : (
        <a href={href} className={s.title}>
          {v.title}
        </a>
      )}
      {onToggleSelect && (
        <label className={cx(s.hover, s.select)}>
          <input
            className={s.check}
            type="checkbox"
            checked={!!selected}
            onChange={() => onToggleSelect(v)}
          />
          <span className="sc-sr">Sélectionner « {v.title} »</span>
        </label>
      )}
      {menuItems && (
        <div className={cx(s.hover, s.menu)}>
          <Menu
            label="Actions"
            trigger={(props) => (
              <Button
                variant="secondary"
                size="sm"
                shape="pill"
                iconOnly
                aria-label={`Actions pour « ${v.title} »`}
                className={s.menuBtn}
                {...props}
              >
                <IconMore size={14} />
              </Button>
            )}
          >
            {actions.rename && (
              <MenuItem icon={<IconPencil />} onSelect={() => actions.rename!(v)}>
                Renommer
              </MenuItem>
            )}
            {actions.move && (
              <MenuItem icon={<IconFolderMove />} onSelect={() => actions.move!(v)}>
                Déplacer vers…
              </MenuItem>
            )}
            {actions.duplicate && !processing && (
              <MenuItem icon={<IconCopy />} onSelect={() => actions.duplicate!(v)}>
                Dupliquer
              </MenuItem>
            )}
            <MenuSeparator />
            {v.archivedAt
              ? actions.unarchive && (
                  <MenuItem icon={<IconArchive />} onSelect={() => actions.unarchive!(v)}>
                    Désarchiver
                  </MenuItem>
                )
              : actions.archive && (
                  <MenuItem icon={<IconArchive />} onSelect={() => actions.archive!(v)}>
                    Archiver
                  </MenuItem>
                )}
            {actions.trash && (
              <MenuItem danger icon={<IconTrash />} onSelect={() => actions.trash!(v)}>
                Supprimer
              </MenuItem>
            )}
          </Menu>
        </div>
      )}
    </div>
  )
}

/** Libellé du bouton de partage : « Non partagée » ou le nom des espaces. */
export function shareLabel(v: VideoDto): string {
  if (v.spaces.length === 0) return 'Non partagée'
  return v.spaces.length === 1 ? v.spaces[0]!.name : `${v.spaces[0]!.name} +${v.spaces.length - 1}`
}

export function ShareButtonContent({ video }: { video: VideoDto }) {
  return (
    <>
      {shareLabel(video)}
      <IconChevronDown size={12} strokeWidth={2.25} />
    </>
  )
}

export function VideoGrid({ children }: { children: ReactNode }) {
  return <div className={s.grid}>{children}</div>
}

export function EmptyState({
  title,
  text,
  children,
}: {
  title: string
  text?: string
  children?: ReactNode
}) {
  return (
    <div className={s.empty}>
      <div className={s.emptyTitle}>{title}</div>
      {text && <div className={s.emptyText}>{text}</div>}
      {children}
    </div>
  )
}

export { s as videoCardStyles }
