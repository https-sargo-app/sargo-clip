import { Button, cx } from '@sargo/ui'
import { useEffect } from 'react'
import { t } from '../../../../shared/i18n'
import { MIN_ZONE_PX } from '../../../../shared/recorder'
import { useZoneDrag } from '../../hooks/useZoneDrag'
import z from '../capture/Zone.module.css'

/**
 * Mode Zone de la barre de lancement : on trace la zone à enregistrer sur l'écran en direct
 * (voile transparent). La zone est envoyée en pixels de la fenêtre, qui couvre l'écran.
 */
export function RecordZone() {
  const { rect, dragging, handlers } = useZoneDrag(
    MIN_ZONE_PX,
    (zone) => void window.sargo.zone.select(zone),
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void window.sargo.zone.select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      className={cx(z.root, z.live)}
      {...handlers}
      aria-label={t('enregistreur.choisirZone')}
      role="application"
    >
      {rect && rect.width > 0 ? (
        <div
          className={z.zone}
          style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }}
        >
          <span className={`${z.size} sc-num`}>
            {Math.round(rect.width)} × {Math.round(rect.height)}
          </span>
        </div>
      ) : (
        <div className={z.dim} />
      )}
      {!dragging && (
        <div className={z.hint} role="status">
          {t('enregistreur.zoneConsigne')}
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            className={z.hintBtn}
            onClick={() => void window.sargo.zone.select(null)}
          >
            {t('enregistreur.annuler')}
          </Button>
        </div>
      )}
    </div>
  )
}

/** Contour de la zone pendant l'enregistrement (fenêtre protégée, ne reçoit pas la souris). */
export function ZoneFrame() {
  return <div className={z.frame} aria-hidden="true" />
}
