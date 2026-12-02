import type { VideoDto } from '@sargo/api'
import { Badge, Button, ButtonLink, IconClock, IconClose, IconPlay, Tabs } from '@sargo/ui'
import { useNavigate } from 'react-router-dom'
import { formatDuration } from '../../../../shared/recorder'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { timeAgo } from '../../format'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import s from '../lists.module.css'

type Tab = 'hist' | 'later'

interface Row {
  video: VideoDto
  group: string
  meta: string
  status: string
  cta: 'Reprendre' | 'Revoir' | 'Lire'
  resumeMs: number
  watchedPct: number
}

const dayFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

/** « Aujourd’hui », « Hier » ou la date. */
export function dayLabel(iso: string, now = new Date()): string {
  const d = new Date(iso)
  const start = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
  const diff = Math.round((start(now) - start(d)) / 86_400_000)
  if (diff === 0) return 'Aujourd’hui'
  if (diff === 1) return 'Hier'
  const label = dayFmt.format(d)
  return label.charAt(0).toUpperCase() + label.slice(1)
}

/** Écran 12 — Historique et « À regarder plus tard ». */
export function Historique({ tab }: { tab: Tab }) {
  const navigate = useNavigate()
  const history = useAsync(() => api('history.list'), [])
  const later = useAsync(() => api('watchLater.list'), [])

  const place = (v: VideoDto) => v.spaces[0]?.name ?? 'Ma bibliothèque'
  const rows: Row[] =
    tab === 'hist'
      ? (history.data ?? []).map((h) => {
          const pct = h.video.durationMs > 0 ? h.positionMs / h.video.durationMs : 0
          const complete = pct >= 0.95
          return {
            video: h.video,
            group: dayLabel(h.watchedAt),
            meta: `${h.video.owner.name} · ${place(h.video)}`,
            status: complete
              ? 'Vue en entier'
              : `Arrêtée à ${formatDuration(h.positionMs)} sur ${formatDuration(h.video.durationMs)}`,
            cta: complete ? 'Revoir' : 'Reprendre',
            resumeMs: complete ? 0 : h.positionMs,
            watchedPct: Math.min(100, pct * 100),
          }
        })
      : (later.data ?? []).map((l) => ({
          video: l.video,
          group: 'Ajoutées récemment',
          meta: `${l.video.owner.name} · ${place(l.video)} · ajoutée ${timeAgo(l.addedAt)}`,
          status: 'Pas encore vue',
          cta: 'Lire',
          resumeMs: 0,
          watchedPct: 0,
        }))
  const groups = [...new Set(rows.map((r) => r.group))]

  const remove = (videoId: string) =>
    void (tab === 'hist' ? api('history.remove', videoId) : api('watchLater.remove', videoId)).then(
      refreshData,
      (err) => toast(errorMessage(err)),
    )
  const loading = tab === 'hist' ? history.loading : later.loading
  const href = (r: Row) => `#${routes.video(r.video.id)}${r.resumeMs ? `?t=${r.resumeMs}` : ''}`

  return (
    <div className={s.page} style={{ maxWidth: 960 }}>
      <div className={s.head}>
        <div className={s.titles}>
          <span className={s.eyebrow}>Ma bibliothèque</span>
          <h1 className={s.h1}>{tab === 'hist' ? 'Historique' : 'À regarder plus tard'}</h1>
        </div>
        {tab === 'hist' && rows.length > 0 && (
          <Button
            variant="secondary"
            onClick={() =>
              void api('history.clear').then(refreshData, (err) => toast(errorMessage(err)))
            }
          >
            Effacer l’historique
          </Button>
        )}
      </div>
      <Tabs
        label="Historique"
        value={tab}
        onChange={(t) => navigate(t === 'hist' ? routes.historique : routes.plusTard)}
        items={[
          { value: 'hist', label: 'Historique', count: history.data?.length ?? 0 },
          { value: 'later', label: 'À regarder plus tard', count: later.data?.length ?? 0 },
        ]}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 20 }}>
          {!loading && rows.length === 0 && (
            <div className={s.empty}>
              <span className={s.emptyIcon} aria-hidden="true">
                <IconClock size={20} />
              </span>
              <span className={s.emptyTitle}>
                {tab === 'hist' ? 'Aucune vidéo vue récemment' : 'Rien à regarder pour l’instant'}
              </span>
              <span className={s.emptyText}>
                {tab === 'hist'
                  ? 'Les vidéos que vous ouvrez apparaissent ici, avec l’endroit où vous vous êtes arrêté.'
                  : 'Ajoutez une vidéo depuis son menu « … » pour la retrouver ici plus tard.'}
              </span>
            </div>
          )}
          {groups.map((g) => (
            <section key={g} className={s.group} aria-label={g}>
              <h2 className={s.groupTitle}>{g}</h2>
              {rows
                .filter((r) => r.group === g)
                .map((r) => (
                  <div key={r.video.id} className={s.row}>
                    <a href={href(r)} className={s.thumb} aria-label={r.video.title}>
                      {r.video.thumbnailUrl && (
                        <img className={s.thumbImg} src={r.video.thumbnailUrl} alt="" />
                      )}
                      <Badge className={s.thumbBadge}>{formatDuration(r.video.durationMs)}</Badge>
                      {r.watchedPct > 0 && (
                        <span
                          className={s.watched}
                          style={{ width: `${r.watchedPct}%` }}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                    <span className={s.rowText}>
                      <a href={href(r)} className={s.rowTitle}>
                        {r.video.title}
                      </a>
                      <span className={s.small}>{r.meta}</span>
                      <span className={s.status}>{r.status}</span>
                    </span>
                    <ButtonLink href={href(r)} variant="secondary" size="sm">
                      <IconPlay size={12} />
                      {r.cta}
                    </ButtonLink>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconOnly
                      aria-label={`Retirer « ${r.video.title} »`}
                      onClick={() => remove(r.video.id)}
                    >
                      <IconClose />
                    </Button>
                  </div>
                ))}
            </section>
          ))}
        </div>
      </Tabs>
    </div>
  )
}
