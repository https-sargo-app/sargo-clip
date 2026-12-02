import { Badge, Button, cx, IconCheck, IconChevronDown, IconPlay } from '@sargo/ui'
import { useState } from 'react'
import type { VideoDto } from '../../../../shared/library'
import { formatDuration } from '../../../../shared/recorder'
import { api } from '../../api'
import { toast } from '../../components/toast'
import { timeAgo } from '../../format'
import { useAsync } from '../../hooks/useAsync'
import { importVideos } from '../../library-store'
import { routes } from '../../routes'
import s from './Accueil.module.css'

/** Écran 7 — Accueil (premier lancement : « Bien démarrer »). */
export function Accueil() {
  const recent = useAsync(() => api('videos.recent', 12), [])
  const all = useAsync(() => api('videos.list', { state: 'active' }), [])
  const history = useAsync(() => api('history.list'), [])
  const [open, setOpen] = useState(true)

  const videos = all.data ?? []
  const first = !all.loading && videos.length === 0
  const steps = [
    { label: 'Installer Sargo Clip', help: 'C’est fait, bienvenue !', done: true },
    {
      label: 'Enregistrer une vidéo',
      help: 'Une minute suffit pour commencer',
      done: videos.length > 0,
    },
    {
      label: 'Ranger une vidéo dans un dossier',
      help: 'Pour retrouver vos vidéos facilement',
      done: videos.some((v) => v.folderId !== null),
    },
    {
      label: 'Revoir une vidéo',
      help: 'L’historique garde l’endroit où vous vous êtes arrêté',
      done: (history.data?.length ?? 0) > 0,
    },
  ]
  const doneCount = steps.filter((st) => st.done).length

  const importVideo = async () => {
    const res = await importVideos()
    if (res.imported > 0)
      toast(res.imported > 1 ? `${res.imported} vidéos importées` : 'Vidéo importée')
    if (res.rejected.length > 0) toast(`Format non pris en charge : ${res.rejected.join(', ')}`)
  }

  return (
    <div className={s.page}>
      {first && (
        <section aria-labelledby="h-first" className={s.hero}>
          <h1 id="h-first" className={s.heroTitle}>
            Enregistrez votre première vidéo
          </h1>
          <p className={s.heroText}>
            Montrez votre écran, expliquez à voix haute. Tout reste sur votre ordinateur.
          </p>
          <div className={s.heroActions}>
            <Button
              variant="primary"
              shape="pill"
              onClick={() => void window.sargo.window.openLauncher()}
            >
              <span className={s.recDot} aria-hidden="true" />
              Enregistrer une vidéo
            </Button>
            <Button variant="secondary" shape="pill" onClick={() => void importVideo()}>
              Importer une vidéo
            </Button>
          </div>
        </section>
      )}

      {(recent.data?.length ?? 0) > 0 && (
        <section aria-labelledby="h-recent" className={s.section}>
          <h2 id="h-recent" className={s.h2}>
            Vos dernières vidéos
          </h2>
          <div className={s.grid}>
            {recent.data!.map((v) => (
              <RecentCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}

      {doneCount < steps.length && (
        <section aria-labelledby="h-check" className={s.check}>
          <button
            type="button"
            className={s.checkHead}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span id="h-check" className={s.checkTitle}>
              Bien démarrer
            </span>
            <span className={`${s.checkCount} sc-num`}>
              {doneCount} / {steps.length}
            </span>
            <IconChevronDown size={14} style={{ transform: open ? undefined : 'rotate(180deg)' }} />
          </button>
          <div
            role="progressbar"
            aria-label="Progression"
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={doneCount}
            className={s.bars}
            style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
          >
            {steps.map((st) => (
              <span key={st.label} className={cx(s.bar, st.done && s.barDone)} />
            ))}
          </div>
          {open && (
            <ul className={s.steps}>
              {steps.map((st) => (
                <li key={st.label} className={cx(s.step, st.done && s.stepDone)}>
                  <span className={cx(s.tick, st.done && s.tickDone)} aria-hidden="true">
                    {st.done && <IconCheck size={11} strokeWidth={3} />}
                  </span>
                  <span className={s.stepText}>
                    <span className={s.stepTitle}>
                      {st.label}
                      <span className="sc-sr">{st.done ? ' (fait)' : ' (à faire)'}</span>
                    </span>
                    <span className={s.stepHelp}>{st.help}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}

function RecentCard({ video: v }: { video: VideoDto }) {
  const href = `#${routes.video(v.id)}`
  return (
    <div className={s.card}>
      <a href={href} className={s.thumb}>
        {v.thumbnailUrl && (
          <img className={s.thumbImg} src={v.thumbnailUrl} alt="" loading="lazy" />
        )}
        <span className={s.playDot} aria-hidden="true">
          <IconPlay size={18} style={{ marginLeft: 2 }} />
        </span>
        <Badge className={s.badge}>{formatDuration(v.durationMs)}</Badge>
        <span className="sc-sr">Lire « {v.title} »</span>
      </a>
      <div className={s.body}>
        <span className={s.muted} style={{ fontSize: 12, lineHeight: '16px' }}>
          {timeAgo(v.createdAt)}
        </span>
        <a href={href} className={s.title}>
          {v.title}
        </a>
      </div>
    </div>
  )
}
