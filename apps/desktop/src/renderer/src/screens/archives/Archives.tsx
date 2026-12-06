import { Button, Dialog, IconTrash, Tabs, cx } from '@sargo/ui'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { dateFormat, t } from '../../../../shared/i18n'
import type { VideoDto } from '../../../../shared/library'
import { formatDuration } from '../../../../shared/recorder'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import s from '../lists.module.css'
import page from '../bibliotheque/Page.module.css'

type Tab = 'archive' | 'trash'
const TRASH_DAYS = 30

/** Jours restants avant l'effacement automatique d'une vidéo de la corbeille. */
export function daysLeft(trashedAt: string, now = Date.now()): number {
  const elapsed = Math.floor((now - new Date(trashedAt).getTime()) / 86_400_000)
  return Math.max(0, TRASH_DAYS - elapsed)
}

function deletedAgo(iso: string, now = Date.now()) {
  const days = Math.floor((now - new Date(iso).getTime()) / 86_400_000)
  return days === 0
    ? t('archives.supprimeeAujourdhui')
    : t('archives.supprimeeIlYa', { count: days })
}

/** Écran 15 — Archives et corbeille. */
export function Archives({ tab }: { tab: Tab }) {
  const navigate = useNavigate()
  const archived = useAsync(() => api('videos.list', { state: 'archived' }), [])
  const trashed = useAsync(() => api('videos.list', { state: 'trashed' }), [])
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
        ? t('archives.restauree', { title: videos[0]!.title })
        : t('archives.restaurees', { count: videos.length }),
      (v) => api('videos.action', v.id, tab === 'archive' ? 'archive' : 'trash'),
    )
  const toTrash = (videos: VideoDto[]) =>
    act(
      videos,
      (v) => api('videos.action', v.id, 'trash'),
      videos.length === 1
        ? t('archives.deplaceeCorbeille')
        : t('archives.deplacees', { count: videos.length }),
      (v) => api('videos.action', v.id, 'restore'),
    )
  const purge = (videos: VideoDto[]) =>
    act(
      videos,
      (v) => api('videos.delete', v.id),
      videos.length === 1
        ? t('archives.supprimeeDefinitivement')
        : t('archives.supprimeesDefinitivement', { count: videos.length }),
    )

  return (
    <div className={s.page} style={{ maxWidth: 1040 }}>
      <div className={s.head}>
        <div className={s.titles}>
          <span className={s.eyebrow}>{t('archives.maBibliotheque')}</span>
          <h1 className={s.h1}>
            {tab === 'archive' ? t('archives.archives') : t('archives.corbeille')}
          </h1>
        </div>
        {tab === 'trash' && rows.length > 0 && (
          <Button variant="secondary" className={s.dangerText} onClick={() => setConfirm(rows)}>
            {t('archives.viderCorbeille')}
          </Button>
        )}
      </div>
      <Tabs
        label={t('archives.onglets')}
        value={tab}
        onChange={(next) => {
          setSel([])
          navigate(next === 'archive' ? routes.archives : routes.corbeille)
        }}
        items={[
          { value: 'archive', label: t('archives.archives'), count: archived.data?.length ?? 0 },
          { value: 'trash', label: t('archives.corbeille'), count: trashed.data?.length ?? 0 },
        ]}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 20 }}>
          <div className={s.info}>
            {tab === 'archive' ? t('archives.infoArchives') : t('archives.infoCorbeille')}
          </div>
          {!current.loading && rows.length === 0 ? (
            <div className={s.empty}>
              <span className={s.emptyTitle}>
                {tab === 'archive'
                  ? t('archives.videArchivesTitre')
                  : t('archives.videCorbeilleTitre')}
              </span>
              <span className={s.emptyText}>
                {tab === 'archive'
                  ? t('archives.videArchivesTexte')
                  : t('archives.videCorbeilleTexte')}
              </span>
            </div>
          ) : (
            <div className={s.table}>
              <div
                className={s.tableInner}
                role="table"
                aria-label={
                  tab === 'archive' ? t('archives.tableauArchives') : t('archives.tableauCorbeille')
                }
              >
                <div className={cx(s.tr, s.th)} role="row">
                  <span role="columnheader">
                    <span className="sc-sr">{t('archives.colonneSelection')}</span>
                  </span>
                  <span role="columnheader">{t('archives.colonneVideo')}</span>
                  <span role="columnheader">
                    {tab === 'archive'
                      ? t('archives.colonneArchivee')
                      : t('archives.colonneSupprimee')}
                  </span>
                  <span role="columnheader">{t('archives.colonneDuree')}</span>
                  <span role="columnheader">
                    <span className="sc-sr">{t('archives.colonneActions')}</span>
                  </span>
                </div>
                {rows.map((v) => {
                  const isSel = sel.includes(v.id)
                  const left = v.trashedAt ? daysLeft(v.trashedAt) : 0
                  return (
                    <div key={v.id} role="row" className={cx(s.tr, isSel && s.trSelected)}>
                      <label role="cell">
                        <span className="sc-sr">
                          {t('archives.selectionner', { title: v.title })}
                        </span>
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
                            ? t('archives.archiveeLe', {
                                date: dateFormat({ day: 'numeric', month: 'short' }).format(
                                  new Date(v.archivedAt!),
                                ),
                              })
                            : deletedAgo(v.trashedAt!)}
                        </span>
                        <span className={cx(s.warn, tab === 'trash' && left < 7 && s.warnSoon)}>
                          {tab === 'archive'
                            ? t('archives.lienDesactive')
                            : t('archives.effaceeDans', { count: left })}
                        </span>
                      </span>
                      <span role="cell" className={s.by}>
                        {formatDuration(v.durationMs)}
                      </span>
                      <span role="cell" className={s.rowActions}>
                        <Button variant="secondary" size="sm" onClick={() => void restore([v])}>
                          {t('archives.restaurer')}
                        </Button>
                        {tab === 'trash' ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className={s.dangerText}
                            onClick={() => setConfirm([v])}
                          >
                            {t('archives.supprimer')}
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" onClick={() => void toTrash([v])}>
                            {t('archives.corbeille')}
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
        <div role="toolbar" aria-label={t('archives.actionsGroupees')} className={page.bulk}>
          <span className={`${page.bulkCount} sc-num`}>
            {t('archives.selectionnees', { count: selected.length })}
          </span>
          <span aria-hidden="true" className={page.bulkSep} />
          <Button size="sm" className={page.bulkBtn} onClick={() => void restore(selected)}>
            {t('archives.restaurer')}
          </Button>
          <Button
            size="sm"
            className={`${page.bulkBtn} ${page.bulkDanger}`}
            onClick={() => (tab === 'trash' ? setConfirm(selected) : void toTrash(selected))}
          >
            {tab === 'trash'
              ? t('archives.supprimerDefinitivement')
              : t('archives.mettreCorbeille')}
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
            ? t('archives.confirmerUne', { title: confirm[0]!.title })
            : t('archives.confirmerPlusieurs', { count: confirm?.length ?? 0 })
        }
        description={t('archives.confirmerDescription')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              {t('archives.annuler')}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                const videos = confirm ?? []
                setConfirm(null)
                void purge(videos)
              }}
            >
              {t('archives.supprimerDefinitivement')}
            </Button>
          </>
        }
      />
    </div>
  )
}
