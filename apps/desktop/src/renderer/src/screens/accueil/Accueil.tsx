import type { VideoDto } from '@sargo/api'
import { Avatar, Badge, Button, cx, IconCheck, IconChevronDown, IconPlay } from '@sargo/ui'
import { useState } from 'react'
import { formatDuration } from '../../../../shared/recorder'
import { api } from '../../api'
import { toast } from '../../components/toast'
import { timeAgo } from '../../format'
import { useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useWorkspace } from '../../session'
import s from './Accueil.module.css'

/** Écran 7 — Accueil (premier lancement : « Bien démarrer »). */
export function Accueil() {
  const workspace = useWorkspace()
  const ws = workspace?.id ?? null
  const feed = useAsync(() => (ws ? api('videos.feed', ws) : Promise.resolve([])), [ws])
  const mine = useAsync(
    () => (ws ? api('videos.list', ws, { state: 'active' }) : Promise.resolve([])),
    [ws],
  )
  const [open, setOpen] = useState(true)

  const hasVideo = (mine.data?.length ?? 0) > 0
  const first = !mine.loading && !hasVideo
  const steps = [
    { label: 'Créer votre compte', help: 'C’est fait, bienvenue !', done: true },
    { label: 'Enregistrer une vidéo', help: 'Une minute suffit pour commencer', done: hasVideo },
    {
      label: 'Partager dans un espace',
      help: 'Pour que vos collègues la retrouvent',
      done: (mine.data ?? []).some((v) => v.spaces.length > 0),
    },
    {
      label: 'Inviter votre équipe',
      help: 'Pour commenter et réagir ensemble',
      done: (workspace?.memberCount ?? 1) > 1,
    },
  ]
  const doneCount = steps.filter((st) => st.done).length

  const importVideo = async () => {
    const res = await window.sargo.uploads.pick(null)
    if (res.queued > 0)
      toast(res.queued > 1 ? `${res.queued} vidéos en cours d’envoi` : 'Vidéo en cours d’envoi')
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
            Montrez votre écran, expliquez à voix haute, partagez-la avec votre équipe.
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

      {(feed.data?.length ?? 0) > 0 && (
        <section aria-labelledby="h-feed" className={s.section}>
          <h2 id="h-feed" className={s.h2}>
            Récemment dans {workspace?.name}
          </h2>
          <div className={s.grid}>
            {feed.data!.map((v) => (
              <FeedCard key={v.id} video={v} />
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

function FeedCard({ video: v }: { video: VideoDto }) {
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
        <div className={s.meta}>
          <Avatar name={v.owner.name} initials={v.owner.initials} size={28} decorative />
          <span className={s.metaText}>
            <span>
              <span className={s.author}>{v.owner.name}</span>
              <span className={s.muted}> · {timeAgo(v.createdAt)}</span>
            </span>
            <span className={s.muted}>{v.spaces[0]?.name ?? 'Ma bibliothèque'}</span>
          </span>
        </div>
        <a href={href} className={s.title}>
          {v.title}
        </a>
      </div>
    </div>
  )
}
