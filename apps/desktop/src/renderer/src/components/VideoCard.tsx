import {
  Badge,
  Button,
  cx,
  IconArchive,
  IconCopy,
  IconFolder,
  IconFolderMove,
  IconMore,
  IconPencil,
  IconPlay,
  IconShare,
  IconTrash,
  Menu,
  MenuItem,
  MenuSeparator,
} from '@sargo/ui'
import type { ReactNode } from 'react'
import { t } from '../../../shared/i18n'
import type { VideoDto } from '../../../shared/library'
import { formatDuration } from '../../../shared/recorder'
import { timeAgo } from '../format'
import { routes } from '../routes'
import s from './VideoCard.module.css'

export interface VideoCardActions {
  share?: (v: VideoDto) => void
  rename?: (v: VideoDto) => void
  move?: (v: VideoDto) => void
  duplicate?: (v: VideoDto) => void
  archive?: (v: VideoDto) => void
  unarchive?: (v: VideoDto) => void
  trash?: (v: VideoDto) => void
  reveal?: (v: VideoDto) => void
}

export interface VideoCardProps {
  video: VideoDto
  actions?: VideoCardActions
  selected?: boolean
  onToggleSelect?: (v: VideoDto) => void
}

/** Carte vidéo de la bibliothèque (Main.dc.html · .vcard). */
export function VideoCard({ video: v, actions = {}, selected, onToggleSelect }: VideoCardProps) {
  const href = `#${routes.video(v.id)}`
  const hasMenu = Object.keys(actions).length > 0

  return (
    <div className={s.card} data-selected={selected || undefined}>
      <a href={href} className={s.thumbLink} aria-label={v.title}>
        <div className={s.thumb}>
          {v.thumbnailUrl && (
            <img className={s.thumbImg} src={v.thumbnailUrl} alt="" loading="lazy" />
          )}
          <div className={s.play} aria-hidden="true">
            <span className={s.playCircle}>
              <IconPlay size={16} style={{ marginLeft: 2 }} />
            </span>
          </div>
          <div className={s.badges}>
            <Badge>{formatDuration(v.durationMs)}</Badge>
          </div>
        </div>
      </a>
      <a href={href} className={s.title}>
        {v.title}
      </a>
      <div className={s.meta}>
        <span className={s.ago}>{timeAgo(v.createdAt)}</span>
      </div>
      {onToggleSelect && (
        <label className={cx(s.hover, s.select)}>
          <input
            className={s.check}
            type="checkbox"
            checked={!!selected}
            onChange={() => onToggleSelect(v)}
          />
          <span className="sc-sr">{t('composants.selectionnerVideo', { title: v.title })}</span>
        </label>
      )}
      {hasMenu && (
        <div className={cx(s.hover, s.menu)}>
          <Menu
            label={t('composants.actions')}
            trigger={(props) => (
              <Button
                variant="secondary"
                size="sm"
                shape="pill"
                iconOnly
                aria-label={t('composants.actionsPour', { title: v.title })}
                className={s.menuBtn}
                {...props}
              >
                <IconMore size={14} />
              </Button>
            )}
          >
            {actions.share && (
              <MenuItem icon={<IconShare />} onSelect={() => actions.share!(v)}>
                {t('composants.partager')}
              </MenuItem>
            )}
            {actions.rename && (
              <MenuItem icon={<IconPencil />} onSelect={() => actions.rename!(v)}>
                {t('composants.renommer')}
              </MenuItem>
            )}
            {actions.move && (
              <MenuItem icon={<IconFolderMove />} onSelect={() => actions.move!(v)}>
                {t('composants.deplacerVers')}
              </MenuItem>
            )}
            {actions.duplicate && (
              <MenuItem icon={<IconCopy />} onSelect={() => actions.duplicate!(v)}>
                {t('composants.dupliquer')}
              </MenuItem>
            )}
            {actions.reveal && (
              <MenuItem icon={<IconFolder />} onSelect={() => actions.reveal!(v)}>
                {t('composants.afficherDansDossier')}
              </MenuItem>
            )}
            <MenuSeparator />
            {v.archivedAt
              ? actions.unarchive && (
                  <MenuItem icon={<IconArchive />} onSelect={() => actions.unarchive!(v)}>
                    {t('composants.desarchiver')}
                  </MenuItem>
                )
              : actions.archive && (
                  <MenuItem icon={<IconArchive />} onSelect={() => actions.archive!(v)}>
                    {t('composants.archiver')}
                  </MenuItem>
                )}
            {actions.trash && (
              <MenuItem danger icon={<IconTrash />} onSelect={() => actions.trash!(v)}>
                {t('composants.supprimer')}
              </MenuItem>
            )}
          </Menu>
        </div>
      )}
    </div>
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
