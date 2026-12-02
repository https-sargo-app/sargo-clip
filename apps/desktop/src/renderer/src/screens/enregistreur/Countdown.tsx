import { useEffect, useRef } from 'react'
import { COUNTDOWN_SECONDS } from '../../../../shared/recorder'
import { useRecorder } from '../../store'
import s from './Enregistreur.module.css'

const RING = 490 // périmètre arrondi du cercle de 78 px (maquette)

/** Écran 2 — compte à rebours : clic n'importe où = pause, clic sur le cercle = passer, Échap = annuler. */
export function Countdown() {
  const state = useRecorder()
  const api = window.sargo
  const rootRef = useRef<HTMLDivElement>(null)

  const visible = state?.phase === 'countdown'
  useEffect(() => {
    // Focus sur le conteneur (sans anneau) : les raccourcis clavier marchent tout de suite.
    if (visible) rootRef.current?.focus()
  }, [visible])

  useEffect(() => {
    // Échap : annuler · Entrée : passer · Espace : pause (si le focus n'est pas sur un bouton).
    const onKey = (e: KeyboardEvent) => {
      const onButton = (e.target as HTMLElement | null)?.tagName === 'BUTTON'
      if (e.key === 'Escape') void api.recorder.command('cancel')
      else if (e.key === 'Enter' && !onButton) void api.recorder.command('skipCountdown')
      else if (e.key === ' ' && !onButton) {
        e.preventDefault()
        void api.recorder.command('toggleCountdownPause')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api])

  if (!state || state.phase !== 'countdown') return null
  const { remaining, paused } = state.countdown
  const waiting = remaining === 0 && !state.captureReady
  const sub = waiting ? 'Préparation…' : paused ? 'En pause' : 'Passer'

  return (
    <div ref={rootRef} tabIndex={-1} className={s.scrim} aria-describedby="cd-keys">
      <span id="cd-keys" className="sc-sr">
        Entrée pour passer, Espace pour mettre en pause, Échap pour annuler.
      </span>
      <button
        type="button"
        className={s.scrimButton}
        aria-label={
          paused ? 'Reprendre le compte à rebours' : 'Mettre en pause le compte à rebours'
        }
        onClick={() => void api.recorder.command('toggleCountdownPause')}
      />
      <div className={s.cdStack}>
        <button
          type="button"
          className={s.cdCircle}
          aria-label="Passer le compte à rebours"
          onClick={() => void api.recorder.command('skipCountdown')}
        >
          <svg
            className={s.cdRing}
            width="168"
            height="168"
            viewBox="0 0 168 168"
            aria-hidden="true"
          >
            <circle
              cx="84"
              cy="84"
              r="78"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="4"
            />
            <circle
              cx="84"
              cy="84"
              r="78"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={Math.round(RING * (1 - remaining / COUNTDOWN_SECONDS))}
            />
          </svg>
          <span className={`${s.cdCount} sc-num`} role="status" aria-live="assertive">
            {Math.max(remaining, 1)}
          </span>
          <span className={s.cdSub}>{sub}</span>
        </button>
        <div className={s.cdTip}>Continuez, vous pourrez corriger plus tard</div>
      </div>
      <div className={s.cdHint}>
        {paused
          ? 'Cliquez n’importe où pour reprendre'
          : 'Cliquez n’importe où pour mettre le compte à rebours en pause'}
      </div>
    </div>
  )
}
