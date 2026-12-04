import { Button, CardLink, Chip, IconClose, IconFolder, Tabs } from '@sargo/ui'
import { useState, type DragEvent } from 'react'
import type { VideoDto } from '../../../../shared/library'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../../api'
import { useVideoActions } from '../../components/useVideoActions'
import { EmptyState, VideoCard, VideoGrid } from '../../components/VideoCard'
import { useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { importVideos } from '../../library-store'
import { toast } from '../../components/toast'
import { CaptureList, captureCount } from '../capture/Captures'
import s from './Page.module.css'

type Tab = 'videos' | 'archive' | 'captures'
const count = (n: number) => `${n} vidéo${n > 1 ? 's' : ''}`

/** Écran 1 — Ma bibliothèque. */
export function Bibliotheque() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() ?? ''
  const folderId = params.get('dossier')
  const tag = params.get('tag') ?? undefined
  const [tab, setTab] = useState<Tab>(params.get('onglet') === 'captures' ? 'captures' : 'videos')
  const [selected, setSelected] = useState<string[]>([])

  const [dropping, setDropping] = useState(false)

  const active = useAsync(
    () => api('videos.list', { state: 'active', q, folderId: folderId ?? undefined, tag }),
    [q, folderId, tag],
  )
  const archived = useAsync(() => api('videos.list', { state: 'archived', q, tag }), [q, tag])
  const tags = useAsync(() => api('tags.list'), [])
  /** Filtre par tag (lot 8) : `?tag=` dans l'adresse, cumulable avec le dossier. */
  const filterTag = (next: string | null) => {
    const p = new URLSearchParams(params)
    if (next) p.set('tag', next)
    else p.delete('tag')
    const qs = p.toString()
    navigate(`${routes.bibliotheque}${qs ? `?${qs}` : ''}`)
  }
  const tagList = [
    ...(tag && !tags.data?.some((t) => t.tag === tag) ? [tag] : []),
    ...(tags.data ?? []).slice(0, 15).map((t) => t.tag),
  ]
  const folders = useAsync(() => api('folders.list'), [])
  const shots = useAsync(() => api('captures.list'), [])

  const current = tab === 'videos' ? active : archived
  const videos = current.data ?? []
  const folder = folders.data?.find((f) => f.id === folderId) ?? null
  const { actions, bulk, dialogs } = useVideoActions({
    folders: folders.data ?? [],
    update: (fn) => current.setData((prev) => fn(prev ?? [])),
  })

  /** Glisser-déposer de fichiers vidéo : import dans la bibliothèque. */
  const drop = {
    onDragOver: (e: DragEvent) => {
      if (!e.dataTransfer.types.includes('Files')) return
      e.preventDefault()
      setDropping(true)
    },
    onDragLeave: () => setDropping(false),
    onDrop: (e: DragEvent) => {
      e.preventDefault()
      setDropping(false)
      void importVideos([...e.dataTransfer.files]).then((res) => {
        if (res.imported > 0)
          toast(res.imported > 1 ? `${res.imported} vidéos importées` : 'Vidéo importée')
        if (res.rejected.length > 0) toast(`Format non pris en charge : ${res.rejected.join(', ')}`)
      })
    },
  }

  const selectedVideos = videos.filter((v) => selected.includes(v.id))
  const toggle = (v: VideoDto) =>
    setSelected((sel) => (sel.includes(v.id) ? sel.filter((x) => x !== v.id) : [...sel, v.id]))
  const clearSel = () => setSelected([])

  const title = folder
    ? folder.name
    : tab === 'archive'
      ? 'Archives'
      : tab === 'captures'
        ? 'Captures d’écran'
        : 'Vidéos'
  const emptyTitle =
    tab === 'archive'
      ? 'Aucune vidéo archivée'
      : q || folder || tag
        ? 'Aucune vidéo trouvée'
        : 'Aucune vidéo pour l’instant'
  const emptyText =
    tab === 'archive'
      ? 'Les vidéos archivées restent accessibles par leur lien, sans encombrer la bibliothèque.'
      : q || folder || tag
        ? 'Essayez un autre filtre ou une autre recherche.'
        : 'Vos enregistrements apparaissent ici dès qu’ils sont terminés. Vous pouvez aussi glisser un fichier vidéo sur cette page.'

  return (
    <div className={s.page} {...drop} data-dropping={dropping || undefined}>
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
            {tab === 'captures' ? captureCount(shots.data?.length ?? 0) : count(videos.length)}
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
          { value: 'captures', label: 'Captures d’écran', count: shots.data?.length ?? 0 },
        ]}
      >
        {tab === 'captures' ? (
          <div className={s.panel} style={{ paddingTop: 4 }}>
            <CaptureList
              captures={shots.data ?? []}
              loading={shots.loading}
              onRemoved={(cid) => shots.setData((list) => (list ?? []).filter((c) => c.id !== cid))}
            />
          </div>
        ) : (
          <div className={s.panel} style={{ paddingTop: 4 }}>
            {current.error && (
              <div role="alert" className={s.error}>
                {current.error}
              </div>
            )}
            {tab === 'videos' && !q && !folder && !tag && (folders.data?.length ?? 0) > 0 && (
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
              {tagList.length > 0 && (
                <div role="group" aria-label="Filtrer par tag" className={s.tagFilter}>
                  {tagList.map((t) => (
                    <Chip
                      key={t}
                      size="sm"
                      pressed={t === tag}
                      onClick={() => filterTag(t === tag ? null : t)}
                    >
                      #{t}
                    </Chip>
                  ))}
                </div>
              )}
              {!current.loading && videos.length === 0 ? (
                <EmptyState title={emptyTitle} text={emptyText}>
                  {(folder || tag) && (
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
                    />
                  ))}
                </VideoGrid>
              )}
            </section>
          </div>
        )}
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
