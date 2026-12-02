import type { VideoDto } from '@sargo/api'
import {
  Avatar,
  Button,
  CardLink,
  IconChevronDown,
  IconFolder,
  IconGrid,
  IconList,
  IconPlus,
  Seg,
  Tabs,
  cx,
} from '@sargo/ui'
import { useState, type DragEvent } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { formatDuration } from '../../../../shared/recorder'
import { api } from '../../api'
import { toast } from '../../components/toast'
import { useVideoActions } from '../../components/useVideoActions'
import { EmptyState, VideoCard, VideoGrid } from '../../components/VideoCard'
import { useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useWorkspace } from '../../session'
import page from '../bibliotheque/Page.module.css'
import s from './Espaces.module.css'
import { MembershipButton, SpaceAvatar } from './spaceUi'

/** Écran 11 — Dossier / espace : vidéos partagées, sous-dossiers, membres, import. */
export function Espace() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const folderId = params.get('dossier')
  const workspace = useWorkspace()
  const detail = useAsync(() => api('spaces.get', id), [id])
  const [tab, setTab] = useState<'videos' | 'members'>('videos')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [dropping, setDropping] = useState(false)
  const { dialogs, actions, bulk } = useVideoActions({
    workspaceId: workspace?.id ?? null,
    folders: [],
    spaces: [],
    spaceId: id,
    update: (fn) => detail.setData((d) => (d ? { ...d, videos: fn(d.videos) } : d)),
  })

  const d = detail.data
  if (detail.error)
    return (
      <div className={page.page}>
        <div role="alert" className={page.error}>
          {detail.error}
        </div>
      </div>
    )
  if (!d) return null
  const { space, members, folders } = d
  const member = space.membership === 'member' || space.membership === 'manager' || space.isDefault
  const visible = space.kind === 'open' || member
  const folder = folders.find((f) => f.id === folderId) ?? null
  const videos = folder ? d.videos.filter((v) => v.folderId === folder.id) : d.videos

  const importFiles = async (files: File[] | null) => {
    const res = files
      ? await window.sargo.uploads.importFiles(files, space.id)
      : await window.sargo.uploads.pick(space.id)
    if (res.queued > 0)
      toast(
        res.queued > 1
          ? `${res.queued} vidéos en cours d’envoi`
          : 'Vidéo en cours d’envoi vers l’espace',
      )
    if (res.rejected.length > 0) toast(`Format non pris en charge : ${res.rejected.join(', ')}`)
  }
  const dropProps = member
    ? {
        onDragOver: (e: DragEvent) => {
          if (e.dataTransfer.types.includes('Files')) {
            e.preventDefault()
            setDropping(true)
          }
        },
        onDragLeave: () => setDropping(false),
        onDrop: (e: DragEvent) => {
          e.preventDefault()
          setDropping(false)
          void importFiles([...e.dataTransfer.files])
        },
      }
    : {}

  return (
    <div className={cx(page.page, dropping && s.dropping)} {...dropProps}>
      <div className={page.head}>
        <div className={page.titles}>
          <nav aria-label="Fil d’Ariane" className={s.crumbs}>
            <a href={`#${routes.espaces}`}>Espaces</a>
            <IconChevronDown size={14} className={s.crumbChevron} />
            {folder ? (
              <a href={`#${routes.espace(space.id)}`}>{space.name}</a>
            ) : (
              <span aria-current="page" style={{ color: 'var(--sc-color-ink)' }}>
                {space.name}
              </span>
            )}
            {folder && (
              <>
                <IconChevronDown size={14} className={s.crumbChevron} />
                <span aria-current="page" style={{ color: 'var(--sc-color-ink)' }}>
                  {folder.name}
                </span>
              </>
            )}
          </nav>
          <div className={s.titleRow}>
            <SpaceAvatar space={space} size={36} />
            <h1 className={page.h1}>{folder?.name ?? space.name}</h1>
          </div>
          {space.description && <p className={s.lead}>{space.description}</p>}
        </div>
        <div className={page.actions} style={{ alignItems: 'center' }}>
          <span className={s.members} aria-label={`${members.length} membre(s)`}>
            {members.slice(0, 4).map((m) => (
              <Avatar
                key={m.id}
                name={m.name}
                initials={m.initials}
                size={28}
                decorative
                className={s.memberRing}
              />
            ))}
          </span>
          {member && !folder && (
            <Button variant="secondary" onClick={bulk.newFolder}>
              Nouveau dossier
            </Button>
          )}
          {!space.isDefault && <MembershipButton space={space} onChange={() => detail.reload()} />}
        </div>
      </div>

      {!visible ? (
        <div className={s.locked}>
          <strong>Espace fermé</strong>
          <span className={s.lead}>Seules les personnes invitées voient son contenu.</span>
          <MembershipButton space={space} onChange={() => detail.reload()} />
        </div>
      ) : (
        <Tabs
          label="Contenu de l’espace"
          value={tab}
          onChange={setTab}
          items={[
            { value: 'videos', label: 'Vidéos', count: videos.length },
            { value: 'members', label: 'Membres', count: members.length },
          ]}
          trailing={
            tab === 'videos' ? (
              <Seg
                label="Affichage"
                value={view}
                onChange={setView}
                options={[
                  { value: 'grid', label: '', ariaLabel: 'Grille', icon: <IconGrid size={14} /> },
                  { value: 'list', label: '', ariaLabel: 'Liste', icon: <IconList size={14} /> },
                ]}
              />
            ) : undefined
          }
        >
          <div className={page.panel} style={{ paddingTop: 24 }}>
            {tab === 'members' ? (
              <ul className={s.memberList}>
                {members.map((m) => (
                  <li key={m.id} className={s.memberRow}>
                    <Avatar name={m.name} initials={m.initials} size={32} decorative />
                    {m.name}
                  </li>
                ))}
              </ul>
            ) : (
              <>
                {!folder && folders.length > 0 && (
                  <section aria-labelledby="h-sub" className={page.section}>
                    <h2 id="h-sub" className={page.h2}>
                      Dossiers
                    </h2>
                    <div className={page.folders}>
                      {folders.map((f) => (
                        <CardLink
                          key={f.id}
                          href={`#${routes.espace(space.id)}?dossier=${f.id}`}
                          className={page.folder}
                        >
                          <IconFolder size={20} />
                          <span className={page.folderText}>
                            <span className={page.folderName}>{f.name}</span>
                            <span className={page.folderMeta}>
                              {f.videoCount} vidéo{f.videoCount > 1 ? 's' : ''}
                            </span>
                          </span>
                        </CardLink>
                      ))}
                    </div>
                  </section>
                )}
                <section aria-labelledby="h-vid" className={page.section}>
                  <h2 id="h-vid" className={page.h2}>
                    Vidéos
                  </h2>
                  {view === 'grid' ? (
                    <VideoGrid>
                      {videos.map((v) => (
                        <VideoCard
                          key={v.id}
                          video={v}
                          actions={
                            v.canEdit
                              ? {
                                  rename: actions.rename,
                                  archive: actions.archive,
                                  trash: actions.trash,
                                }
                              : undefined
                          }
                        />
                      ))}
                      {member && (
                        <button
                          type="button"
                          className={s.importTile}
                          onClick={() => void importFiles(null)}
                        >
                          <span className={s.importIcon} aria-hidden="true">
                            <IconPlus />
                          </span>
                          Importer une vidéo
                          <span className={s.importHint}>
                            ou glissez un fichier .mp4 / .mov ici
                          </span>
                        </button>
                      )}
                    </VideoGrid>
                  ) : videos.length === 0 ? (
                    <EmptyState title="Aucune vidéo dans cet espace" />
                  ) : (
                    <ListView videos={videos} />
                  )}
                </section>
              </>
            )}
          </div>
        </Tabs>
      )}
      {dialogs}
    </div>
  )
}

function ListView({ videos }: { videos: VideoDto[] }) {
  return (
    <div
      className={s.listTable}
      role="table"
      aria-label="Vidéos"
      style={{
        border: '1px solid var(--sc-color-border-soft)',
        borderRadius: 12,
        overflowX: 'auto',
      }}
    >
      <div role="row" className={cx(s.listRow, s.listHead)}>
        <span role="columnheader">Titre</span>
        <span role="columnheader">Auteur</span>
        <span role="columnheader">Durée</span>
      </div>
      {videos.map((v) => (
        <div role="row" key={v.id} className={s.listRow}>
          <a role="cell" href={`#${routes.video(v.id)}`} className={s.listTitle}>
            {v.thumbnailUrl ? (
              <img className={s.listThumb} src={v.thumbnailUrl} alt="" />
            ) : (
              <span className={s.listThumb} />
            )}
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {v.title}
            </span>
          </a>
          <span role="cell" style={{ color: 'var(--sc-color-text-muted)' }}>
            {v.owner.name}
          </span>
          <span role="cell" className="sc-num" style={{ color: 'var(--sc-color-text-muted)' }}>
            {formatDuration(v.durationMs)}
          </span>
        </div>
      ))}
    </div>
  )
}
