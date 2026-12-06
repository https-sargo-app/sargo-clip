/**
 * Zones floutées (écran 2, « Flou ») : rectangles de l'écran masqués dans la vidéo, en
 * modes Écran et Zone. Choisies avant l'enregistrement sur l'écran en direct, gardées en
 * mémoire jusqu'à la fermeture de l'application.
 */

import { clampNorm, normalizeRect, type NormRect, type Rect } from './composition'
import { t } from './i18n'
import type { RecordingZone } from './recorder'

export type BlurZone = RecordingZone

/** Plus petit côté d'une zone floutée, en pixels d'écran. */
export const MIN_BLUR_PX = 16
/** Nombre maximal de zones. */
export const MAX_BLUR_ZONES = 8

/** Zones de l'écran `displayId`, en fractions de cet écran (`bounds`, DIP). */
export function blurRects(
  zones: readonly BlurZone[],
  displayId: number | null,
  bounds: Rect,
): NormRect[] {
  return zones
    .filter((z) => z.displayId === displayId)
    .map((z) => {
      const n = normalizeRect(z.rect, bounds)
      return n ? clampNorm(n) : null
    })
    .filter((r): r is NormRect => r !== null)
}

/** Rectangles tracés dans la fenêtre de sélection (pixels de la fenêtre) → zones de l'écran. */
export function zonesFromWindow(
  rects: readonly Rect[],
  displayId: number,
  bounds: Rect,
): BlurZone[] {
  return rects
    .filter((r) => r.width >= MIN_BLUR_PX && r.height >= MIN_BLUR_PX)
    .slice(0, MAX_BLUR_ZONES)
    .map((r) => {
      const x = Math.max(0, Math.round(r.x))
      const y = Math.max(0, Math.round(r.y))
      return {
        displayId,
        rect: {
          x: bounds.x + x,
          y: bounds.y + y,
          width: Math.round(Math.min(r.width, bounds.width - x)),
          height: Math.round(Math.min(r.height, bounds.height - y)),
        },
      }
    })
    .filter((z) => z.rect.width >= MIN_BLUR_PX && z.rect.height >= MIN_BLUR_PX)
}

/** Libellé du menu « … » : « Aucune », « 1 zone », « 3 zones ». */
export function blurSummary(count: number): string {
  if (count === 0) return t('commun.flouAucune')
  return t('commun.flouZones', { count })
}
