import type { VideoDto } from '@sargo/api'
import { Button, CardLink, IconClose, IconFolder, Tabs } from '@sargo/ui'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../../api'
import { useVideoActions } from '../../components/useVideoActions'
import { EmptyState, VideoCard, VideoGrid } from '../../components/VideoCard'
import { useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useWorkspace } from '../../session'
import s from './Page.module.css'

type Tab = 'videos' | 'archive'
const count = (n: number) => `${n} vidéo${n > 1 ? 's' : ''}`

/** Écran 1 — Ma bibliothèque. */
export function Bibliotheque() {
  const workspace = useWorkspace()
  const ws = workspace?.id ?? null
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() ?? ''
  const folderId = params.get('dossier')
  const [tab, setTab] = useState<Tab>('videos')
  const [selected, setSelected] = useState<string[]>([])

  const active = useAsync(
    () =>
      ws
        ? api('videos.list', ws, { state: 'active', q, folderId: folderId ?? undefined })
        : Promise.resolve([]),
    [ws, q, folderId],
  )
  const archived = useAsync(
    () => (ws ? api('videos.list', ws, { state: 'archived', q }) : Promise.resolve([])),
    [ws, q],
  )
  const folders = useAsync(() => (ws ? api('folders.list', ws) : Promise.resolve([])), [ws])
  const spaces = useAsync(() => (ws ? api('spaces.list', ws) : Promise.resolve([])), [ws])

  const current = tab === 'videos' ? active : archived
  const videos = current.data ?? []
  const folder = folders.data?.find((f) => f.id === folderId) ?? null
  const { actions, bulk, dialogs, share } = useVideoActions({
    workspaceId: ws,
    folders: folders.data ?? [],
    spaces: spaces.data ?? [],
    update: (fn) => current.setData((prev) => fn(prev ?? [])),
  })

  const selectedVideos = videos.filter((v) => selected.includes(v.id))
  const toggle = (v: VideoDto) =>
    setSelected((sel) => (sel.includes(v.id) ? sel.filter((x) => x !== v.id) : [...sel, v.id]))
  const clearSel = () => setSelected([])

  const title = folder ? folder.name : tab === 'archive' ? 'Archives' : 'Vidéos'
  const emptyTitle =
    tab === 'archive'
      ? 'Aucune vidéo archivée'
      : q || folder
        ? 'Aucune vidéo trouvée'
        : 'Aucune vidéo pour l’instant'
  const emptyText =
    tab === 'archive'
      ? 'Les vidéos archivées restent accessibles par leur lien, sans encombrer la bibliothèque.'
      : q || folder
        ? 'Essayez un autre filtre ou une autre recherche.'
        : 'Vos enregistrements apparaissent ici dès la fin de l’envoi.'

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div className={s.titles}>
          <div className={s.eyebrow}>
            {folder ? <a href={`#${routes.bibliotheque}`}>Ma bibliothèque</a> : 'Ma bibliothèque'}
          </div>
          <h1 className={s.h1}>{title}</h1>
        </div>
        <div className={s.actions}>
          <Button variant="secondary" shape="pill" onClick={bulk.newFolder}>
            Nouveau dossier
          </Button>
          <Button
            variant="primary"
            shape="pill"
            onClick={() => void window.sargo.window.openLauncher()}
          >
            Nouvelle vidéo
          </Button>
        </div>
      </div>

      <Tabs
        label="Contenus"
        value={tab}
        onChange={(t) => {
          setTab(t)
          clearSel()
        }}
        trailing={
          <>
            {count(videos.length)}
            <a
              href={`#${routes.corbeille}`}
              style={{ marginLeft: 16, color: 'var(--sc-color-text-muted)' }}
            >
              Corbeille
            </a>
          </>
        }
        items={[
          { value: 'videos', label: 'Vidéos', count: active.data?.length ?? 0 },
          { value: 'archive', label: 'Archives', count: archived.data?.length ?? 0 },
        ]}
      >
        <div className={s.panel} style={{ paddingTop: 4 }}>
          {current.error && (
            <div role="alert" className={s.error}>
              {current.error}
            </div>
          )}
          {tab === 'videos' && !q && !folder && (folders.data?.length ?? 0) > 0 && (
            <section aria-labelledby="h-dossiers" className={s.section}>
              <h2 id="h-dossiers" className={s.h2}>
                Dossiers
              </h2>
              <div className={s.folders}>
                {folders.data!.map((f) => (
                  <CardLink
                    key={f.id}
                    href={`#${routes.bibliotheque}?dossier=${f.id}`}
                    className={s.folder}
                  >
                    <IconFolder size={20} />
                    <span className={s.folderText}>
                      <span className={s.folderName}>{f.name}</span>
                      <span className={s.folderMeta}>{count(f.videoCount)}</span>
                    </span>
                  </CardLink>
                ))}
              </div>
            </section>
          )}
          <section aria-labelledby="h-videos" className={s.section}>
            <h2 id="h-videos" className={s.h2}>
              Vidéos
            </h2>
            {!current.loading && videos.length === 0 ? (
              <EmptyState title={emptyTitle} text={emptyText}>
                {folder && (
                  <Button variant="ghost" size="sm" onClick={() => navigate(routes.bibliotheque)}>
                    Toutes mes vidéos
                  </Button>
                )}
              </EmptyState>
            ) : (
              <VideoGrid>
                {videos.map((v) => (
                  <VideoCard
                    key={v.id}
                    video={v}
                    actions={actions}
                    selected={selected.includes(v.id)}
                    onToggleSelect={toggle}
                    share={share(v)}
                  />
                ))}
              </VideoGrid>
            )}
          </section>
        </div>
      </Tabs>

      {selectedVideos.length > 0 && (
        <div role="toolbar" aria-label="Actions groupées" className={s.bulk}>
          <span className={`${s.bulkCount} sc-num`}>{selectedVideos.length} sélectionnée(s)</span>
          <span aria-hidden="true" className={s.bulkSep} />
          <Button size="sm" className={s.bulkBtn} onClick={() => bulk.move(selectedVideos)}>
            Déplacer
          </Button>
          {tab === 'videos' && (
            <Button
              size="sm"
              className={s.bulkBtn}
              onClick={() => (bulk.archive(selectedVideos), clearSel())}
            >
              Archiver
            </Button>
          )}
          <Button
            size="sm"
            className={`${s.bulkBtn} ${s.bulkDanger}`}
            onClick={() => bulk.trash(selectedVideos)}
          >
            Supprimer
          </Button>
          <span aria-hidden="true" className={s.bulkSep} />
          <button
            type="button"
            className={s.bulkClose}
            aria-label="Annuler la sélection"
            onClick={clearSel}
          >
            <IconClose />
          </button>
        </div>
      )}
      {dialogs}
    </div>
  )
}
