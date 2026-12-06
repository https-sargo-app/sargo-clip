import { Button, IconClose } from '@sargo/ui'
import { useEffect, useState } from 'react'
import { MAX_BLUR_ZONES, MIN_BLUR_PX, type BlurZone } from '../../../../shared/blur'
import type { ZoneRect } from '../../../../shared/capture'
import { t } from '../../../../shared/i18n'
import { useZoneDrag } from '../../hooks/useZoneDrag'
import z from '../capture/Zone.module.css'
import s from './Blur.module.css'

/** Zones de l'écran affiché par cette fenêtre (qui le couvre), en pixels de la fenêtre. */
function useLocalZones(): [ZoneRect[], (rects: ZoneRect[]) => void] {
  const api = window.sargo
  const [rects, setRects] = useState<ZoneRect[]>([])
  useEffect(() => {
    const toLocal = (zones: BlurZone[]) =>
      zones
        .map((zone) => ({
          x: zone.rect.x - window.screenX,
          y: zone.rect.y - window.screenY,
          width: zone.rect.width,
          height: zone.rect.height,
        }))
        .filter((r) => r.x < window.innerWidth && r.y < window.innerHeight)
    void api.blur.get().then((zones) => setRects(toLocal(zones)))
    return api.blur.onChange((zones) => setRects(toLocal(zones)))
  }, [api])
  return [rects, setRects]
}

/**
 * Écran 2 — « Flou » : on trace sur l'écran en direct les zones à masquer dans la vidéo
 * (modes Écran et Zone). Plusieurs zones possibles ; chacune peut être retirée.
 */
export function BlurPick() {
  const api = window.sargo
  const [rects, setRects] = useLocalZones()
  const full = rects.length >= MAX_BLUR_ZONES
  const { rect, dragging, handlers } = useZoneDrag(MIN_BLUR_PX, (r) => {
    if (!full) setRects([...rects, r])
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void api.blur.select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api])

  return (
    <main aria-labelledby="blur-title">
      <h1 id="blur-title" className="sc-sr">
        {t('enregistreur.flouTitre')}
      </h1>
      <div
        className={`${z.root} ${z.live} ${s.pick}`}
        {...handlers}
        aria-label={t('enregistreur.flouChoisirZones')}
        role="application"
      >
        <div className={z.dim} />
        {rects.map((r, i) => (
          <div
            key={`${r.x},${r.y},${i}`}
            className={s.zone}
            style={{ left: r.x, top: r.y, width: r.width, height: r.height }}
          >
            <span className={s.badge}>{t('enregistreur.zoneFloutee')}</span>
            <button
              type="button"
              className={s.remove}
              aria-label={t('enregistreur.retirerZoneFloutee', { number: i + 1 })}
              onClick={() => setRects(rects.filter((_, j) => j !== i))}
            >
              <IconClose size={12} strokeWidth={2} />
            </button>
          </div>
        ))}
        {dragging && rect && rect.width > 0 && (
          <div
            className={s.drawing}
            style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }}
          />
        )}
        {!dragging && (
          <div className={z.hint} role="status">
            {full
              ? t('enregistreur.flouMaximum', { count: MAX_BLUR_ZONES })
              : t('enregistreur.flouConsigne')}
            {rects.length > 0 && (
              <Button
                size="sm"
                shape="pill"
                variant="ghost"
                className={z.hintBtn}
                onClick={() => setRects([])}
              >
                {t('enregistreur.toutEffacer')}
              </Button>
            )}
            <Button
              size="sm"
              shape="pill"
              variant="ghost"
              className={z.hintBtn}
              onClick={() => void api.blur.select(null)}
            >
              {t('enregistreur.annuler')}
            </Button>
            <Button
              size="sm"
              shape="pill"
              className={s.done}
              onClick={() => void api.blur.select(rects)}
            >
              {t('enregistreur.termine')}
            </Button>
          </div>
        )}
      </div>
    </main>
  )
}

/** Contour des zones floutées pendant l'enregistrement (fenêtre protégée, sans souris). */
export function BlurFrame() {
  const [rects] = useLocalZones()
  return (
    <div className={s.frameRoot} aria-hidden="true">
      {rects.map((r, i) => (
        <div
          key={i}
          className={s.outline}
          style={{ left: r.x, top: r.y, width: r.width, height: r.height }}
        >
          <span className={s.badge}>{t('enregistreur.zoneFloutee')}</span>
        </div>
      ))}
    </div>
  )
}
