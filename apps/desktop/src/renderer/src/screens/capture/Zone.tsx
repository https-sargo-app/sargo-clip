import { Button } from '@sargo/ui'
import { useEffect, useState } from 'react'
import { MIN_SHAPE_PX } from '../../../../shared/capture'
import { t } from '../../../../shared/i18n'
import { useZoneDrag } from '../../hooks/useZoneDrag'
import s from './Zone.module.css'

/**
 * Capture d'écran — choix de la zone sur l'écran figé (glisser), « Tout l'écran » ou Échap.
 * La zone est envoyée en pixels de la fenêtre, qui couvre exactement l'écran.
 */
export function Zone() {
  const [shot, setShot] = useState<{ url: string } | null>(null)
  const { rect, dragging, handlers } = useZoneDrag(
    MIN_SHAPE_PX,
    (zone) => void window.sargo.shot.select(zone),
  )

  useEffect(() => {
    let alive = true
    void window.sargo.shot.pending().then((p) => {
      if (!alive) return
      if (p) setShot(p)
      else void window.sargo.shot.cancel()
    })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void window.sargo.shot.cancel()
      else if (e.key === 'Enter') void window.sargo.shot.select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      alive = false
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div
      className={s.root}
      {...handlers}
      aria-label={t('capture.choisirZone')}
      role="application"
    >
      {shot && <img className={s.shot} src={shot.url} alt="" />}
      {rect && rect.width > 0 ? (
        <div
          className={s.zone}
          style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }}
        >
          <span className={`${s.size} sc-num`}>
            {Math.round(rect.width)} × {Math.round(rect.height)}
          </span>
        </div>
      ) : (
        <div className={s.dim} />
      )}
      {!dragging && (
        <div className={s.hint} role="status">
          {t('capture.glisserZone')}
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            className={s.hintBtn}
            onClick={() => void window.sargo.shot.select(null)}
          >
            {t('capture.toutEcran')}
          </Button>
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            className={s.hintBtn}
            onClick={() => void window.sargo.shot.cancel()}
          >
            {t('capture.annuler')}
          </Button>
        </div>
      )}
    </div>
  )
}
