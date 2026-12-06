import { Button, IconCheck, IconClose } from '@sargo/ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { TrimPreview } from '../../../../shared/ipc'
import { t } from '../../../../shared/i18n'
import { recordedMs } from '../../../../shared/recorder'
import { cutsOf, waveBars } from '../../../../shared/trim'
import { useNow } from '../../hooks/useNow'
import { useRecorder } from '../../store'
import s from './Trim.module.css'

/** Barres de la forme d'onde (maquette : 80). */
const BARS = 80

/**
 * Écran 2 — « Rogner la fin de l'enregistrement » : voile sur l'écran (protégé de la capture,
 * l'enregistrement est en pause), aperçu, forme d'onde de la prise, durée à retirer. Les
 * passages rognés restent dans le fichier jusqu'à l'arrêt : « Rétablir » les rend.
 */
export function Trim() {
  const api = window.sargo
  const state = useRecorder()
  const [preview, setPreview] = useState<TrimPreview | null>(null)
  const [secs, setSecs] = useState<number | null>(null)
  const [done, setDone] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  // Le dialogue met l'enregistrement en pause : la durée ne bouge plus.
  const now = useNow(state?.phase === 'recording')

  useEffect(() => {
    void api.trim.preview().then(setPreview)
  }, [api])

  useEffect(() => {
    dialogRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void api.trim.close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api])

  const keptSecs = state ? Math.floor(recordedMs(state, now) / 1000) : 0
  const max = Math.max(1, keptSecs)
  const value = Math.min(max, secs ?? Math.min(8, Math.max(1, keptSecs)))
  const bars = useMemo(
    () =>
      preview && state
        ? waveBars(preview.levels, preview.binMs, cutsOf(state.trims), BARS)
        : Array.from({ length: BARS }, () => 0),
    [preview, state],
  )
  const canUndo = (state?.trims.length ?? 0) > 0

  const apply = () => {
    if (value <= 0 || keptSecs <= 0) return
    void api.trim.apply(value * 1000)
    setDone(value)
    setSecs(null)
  }
  const undo = () => {
    void api.trim.undo()
    setDone(null)
  }

  return (
    <div className={s.scrim}>
      {done !== null && (
        <div className={s.toast} role="status">
          <IconCheck size={16} strokeWidth={2.5} />
          <span className="sc-num">{t('enregistreur.secondesRognees', { seconds: done })}</span>
          {canUndo && (
            <button type="button" className={s.toastGhost} onClick={undo}>
              {t('enregistreur.retablir')}
            </button>
          )}
          <button type="button" className={s.toastBtn} onClick={() => void api.trim.close()}>
            {t('enregistreur.reprendreEnregistrement')}
          </button>
        </div>
      )}
      <div
        ref={dialogRef}
        role="dialog"
        aria-label={t('enregistreur.rognerFin')}
        className={s.dialog}
        tabIndex={-1}
      >
        <div className={s.media}>
          {preview?.frame ? (
            <img className={s.frame} src={preview.frame} alt="" />
          ) : (
            <div className={s.frame} aria-hidden="true" />
          )}
          <Button
            variant="ghost"
            iconOnly
            aria-label={t('enregistreur.fermer')}
            className={s.close}
            onClick={() => void api.trim.close()}
          >
            <IconClose size={16} strokeWidth={2} />
          </Button>
        </div>
        <div className={s.body}>
          <div className={s.wave}>
            {bars.map((h, i) => (
              <span key={i} className={s.bar} style={{ height: `${h}%` }} />
            ))}
            <span
              aria-hidden="true"
              className={s.cut}
              style={{ width: `${Math.min(100, (value / max) * 100).toFixed(1)}%` }}
            />
          </div>
          <label className={s.rangeRow}>
            <span className="sc-sr">{t('enregistreur.dureeARogner')}</span>
            <input
              className={s.range}
              type="range"
              min={0}
              max={max}
              step={1}
              value={value}
              aria-valuetext={t('enregistreur.secondes', { seconds: value })}
              onChange={(e) => setSecs(Number(e.target.value))}
            />
          </label>
          <div className={s.actions}>
            <Button size="sm" shape="pill" onClick={() => void api.trim.close()}>
              {t('enregistreur.quitter')}
            </Button>
            <span className={`${s.summary} sc-num`}>
              <span className={s.summaryStrong}>
                {t('enregistreur.secondes', { seconds: value })}
              </span>{' '}
              {t('enregistreur.rognerResume')}
            </span>
            <Button
              size="sm"
              shape="pill"
              variant="primary"
              disabled={value <= 0 || keptSecs <= 0}
              onClick={apply}
            >
              {t('enregistreur.rogner')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
