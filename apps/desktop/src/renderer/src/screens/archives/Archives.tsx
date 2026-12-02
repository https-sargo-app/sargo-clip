import type { VideoDto } from '@sargo/api'
import { Button, Dialog, IconTrash, Tabs, cx } from '@sargo/ui'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useWorkspace } from '../../session'
import s from '../lists.module.css'
import page from '../bibliotheque/Page.module.css'

type Tab = 'archive' | 'trash'
const TRASH_DAYS = 30
const dateFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' })

/** Jours restants avant l'effacement automatique d'une vidéo de la corbeille. */
export function daysLeft(trashedAt: string, now = Date.now()): number {
  const elapsed = Math.floor((now - new Date(trashedAt).getTime()) / 86_400_000)
  return Math.max(0, TRASH_DAYS - elapsed)
}

function deletedAgo(iso: string, now = Date.now()) {
  const days = Math.floor((now - new Date(iso).getTime()) / 86_400_000)
  return days === 0 ? 'Supprimée aujourd’hui' : `Supprimée il y a ${days} j`
}

/** Écran 15 — Archives et corbeille. */
export function Archives({ tab }: { tab: Tab }) {
  const navigate = useNavigate()
  const ws = useWorkspace()?.id ?? null
  const archived = useAsync(
    () => (ws ? api('videos.list', ws, { state: 'archived' }) : Promise.resolve([])),
    [ws],
  )
  const trashed = useAsync(
    () => (ws ? api('videos.list', ws, { state: 'trashed' }) : Promise.resolve([])),
    [ws],
  )
  const [sel, setSel] = useState<string[]>([])
  const [confirm, setConfirm] = useState<VideoDto[] | null>(null)

  const current = tab === 'archive' ? archived : trashed
  const rows = current.data ?? []
  const selected = rows.filter((v) => sel.includes(v.id))

  const act = async (
    videos: VideoDto[],
    fn: (v: VideoDto) => Promise<unknown>,
    message: string,
    undo?: (v: VideoDto) => Promise<unknown>,
  ) => {
    const ids = new Set(videos.map((v) => v.id))
    current.setData((list) => (list ?? []).filter((v) => !ids.has(v.id)))
    setSel([])
    try {
      await Promise.all(videos.map(fn))
      toast(message, undo ? () => void Promise.all(videos.map(undo)).then(refreshData) : undefined)
    } catch (err) {
      toast(errorMessage(err))
    }
    refreshData()
  }
  const restore = (videos: VideoDto[]) =>
    act(
      videos,
      (v) => api('videos.action', v.id, tab === 'archive' ? 'unarchive' : 'restore'),
      videos.length === 1
        ? `« ${videos[0]!.title} » restaurée dans la bibliothèque`
        : `${videos.length} vidéo(s) restaurée(s)`,
      (v) => api('videos.action', v.id, tab === 'archive' ? 'archive' : 'trash'),
    )
  const toTrash = (videos: VideoDto[]) =>
    act(
      videos,
      (v) => api('videos.action', v.id, 'trash'),
      videos.length === 1
        ? 'Vidéo déplacée dans la corbeille'
        : `${videos.length} vidéo(s) déplacée(s)`,
      (v) => api('videos.action', v.id, 'restore'),
    )
  const purge = (videos: VideoDto[]) =>
    act(
      videos,
      (v) => api('videos.delete', v.id),
      videos.length === 1
        ? 'Vidéo supprimée définitivement'
        : `${videos.length} vidéo(s) supprimée(s) définitivement`,
    )

  return (
    <div className={s.page} style={{ maxWidth: 1040 }}>
      <div className={s.head}>
        <div className={s.titles}>
          <span className={s.eyebrow}>Ma bibliothèque</span>
          <h1 className={s.h1}>{tab === 'archive' ? 'Archives' : 'Corbeille'}</h1>
        </div>
        {tab === 'trash' && rows.length > 0 && (
          <Button variant="secondary" className={s.dangerText} onClick={() => setConfirm(rows)}>
            Vider la corbeille
          </Button>
        )}
      </div>
      <Tabs
        label="Archives et corbeille"
        value={tab}
        onChange={(t) => {
          setSel([])
          navigate(t === 'archive' ? routes.archives : routes.corbeille)
        }}
        items={[
          { value: 'archive', label: 'Archives', count: archived.data?.length ?? 0 },
          { value: 'trash', label: 'Corbeille', count: trashed.data?.length ?? 0 },
        ]}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 20 }}>
          <div className={s.info}>
            {tab === 'archive'
              ? 'Une vidéo archivée disparaît de la bibliothèque et son lien ne fonctionne plus, mais elle n’est jamais effacée.'
              : 'Les vidéos restent 30 jours dans la corbeille, puis sont effacées définitivement.'}
          </div>
          {!current.loading && rows.length === 0 ? (
            <div className={s.empty}>
              <span className={s.emptyTitle}>
                {tab === 'archive' ? 'Aucune vidéo archivée' : 'La corbeille est vide'}
              </span>
              <span className={s.emptyText}>
                {tab === 'archive'
                  ? 'Archivez une vidéo depuis son menu « … » pour la ranger sans la supprimer.'
                  : 'Les vidéos supprimées apparaissent ici pendant 30 jours.'}
              </span>
            </div>
          ) : (
            <div className={s.table}>
              <div
                className={s.tableInner}
                role="table"
                aria-label={tab === 'archive' ? 'Vidéos archivées' : 'Vidéos supprimées'}
              >
                <div className={cx(s.tr, s.th)} role="row">
                  <span role="columnheader">
                    <span className="sc-sr">Sélection</span>
                  </span>
                  <span role="columnheader">Vidéo</span>
                  <span role="columnheader">{tab === 'archive' ? 'Archivée' : 'Supprimée'}</span>
                  <span role="columnheader">Par</span>
                  <span role="columnheader">
                    <span className="sc-sr">Actions</span>
                  </span>
                </div>
                {rows.map((v) => {
                  const isSel = sel.includes(v.id)
                  const left = v.trashedAt ? daysLeft(v.trashedAt) : 0
                  return (
                    <div key={v.id} role="row" className={cx(s.tr, isSel && s.trSelected)}>
                      <label role="cell">
                        <span className="sc-sr">Sélectionner « {v.title} »</span>
                        <input
                          type="checkbox"
                          className={s.check}
                          checked={isSel}
                          onChange={() =>
                            setSel((x) => (isSel ? x.filter((i) => i !== v.id) : [...x, v.id]))
                          }
                        />
                      </label>
                      <span role="cell" className={s.videoCell}>
                        {v.thumbnailUrl ? (
                          <img className={s.miniThumb} src={v.thumbnailUrl} alt="" />
                        ) : (
                          <span className={s.miniThumb} />
                        )}
                        <span className={s.ellipsis}>{v.title}</span>
                      </span>
                      <span role="cell" className={s.whenCell}>
                        <span>
                          {tab === 'archive'
                            ? `Archivée le ${dateFmt.format(new Date(v.archivedAt!))}`
                            : deletedAgo(v.trashedAt!)}
                        </span>
                        <span className={cx(s.warn, tab === 'trash' && left < 7 && s.warnSoon)}>
                          {tab === 'archive'
                            ? 'Lien désactivé pour les clients'
                            : `Effacée dans ${left} jours`}
                        </span>
                      </span>
                      <span role="cell" className={s.by}>
                        {v.owner.name}
                      </span>
                      <span role="cell" className={s.rowActions}>
                        <Button variant="secondary" size="sm" onClick={() => void restore([v])}>
                          Restaurer
                        </Button>
                        {tab === 'trash' ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className={s.dangerText}
                            onClick={() => setConfirm([v])}
                          >
                            Supprimer
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" onClick={() => void toTrash([v])}>
                            Corbeille
                          </Button>
                        )}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </Tabs>

      {selected.length > 0 && (
        <div role="toolbar" aria-label="Actions groupées" className={page.bulk}>
          <span className={`${page.bulkCount} sc-num`}>{selected.length} sélectionnée(s)</span>
          <span aria-hidden="true" className={page.bulkSep} />
          <Button size="sm" className={page.bulkBtn} onClick={() => void restore(selected)}>
            Restaurer
          </Button>
          <Button
            size="sm"
            className={`${page.bulkBtn} ${page.bulkDanger}`}
            onClick={() => (tab === 'trash' ? setConfirm(selected) : void toTrash(selected))}
          >
            {tab === 'trash' ? 'Supprimer définitivement' : 'Mettre à la corbeille'}
          </Button>
        </div>
      )}

      <Dialog
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        role="alertdialog"
        tone="danger"
        icon={<IconTrash size={18} />}
        title={
          confirm && confirm.length === 1
            ? `Supprimer définitivement « ${confirm[0]!.title} » ?`
            : `Supprimer définitivement ${confirm?.length ?? 0} vidéos ?`
        }
        description="Cette action est irréversible : la vidéo et ses fichiers seront effacés du serveur."
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              Annuler
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                const videos = confirm ?? []
                setConfirm(null)
                void purge(videos)
              }}
            >
              Supprimer définitivement
            </Button>
          </>
        }
      />
    </div>
  )
}
