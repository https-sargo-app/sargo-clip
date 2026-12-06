import type { Rect } from './composition'
import { t } from './i18n'

/**
 * Lot 7 — zoom sur les clics, au montage. Les clics notés pendant l'enregistrement deviennent
 * des zooms proposés (piste « Zooms » du montage), appliqués au rendu par ffmpeg. Calculs purs,
 * partagés par l'aperçu (renderer) et le rendu (processus principal) : même courbe des deux côtés.
 */

/** Clic noté : instant de la vidéo enregistrée (ms) et position en fractions de l'image. */
export interface Click {
  t: number
  x: number
  y: number
}

/** Zoom sur la vidéo d'origine (piste `self`) : temps source en ms, centre en fractions. */
export interface Zoom {
  id: string
  start: number
  end: number
  x: number
  y: number
  scale: number
}

export const ZOOM_SCALES = [1.25, 1.5, 2] as const
export const ZOOM_DEFAULT_SCALE = 1.5
/** Durée de la montée et de la descente. */
export const ZOOM_RAMP_MS = 400
/** Clics plus proches que cela : un seul zoom. */
export const ZOOM_GAP_MS = 1500
export const ZOOM_LEAD_MS = 500
export const ZOOM_HOLD_MS = 1500
export const ZOOM_MIN_MS = 1000
export const ZOOM_MAX_AUTO = 50
export const ZOOM_MAX = 200

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Libellé d'un niveau de zoom (« ×1,5 »). */
export function scaleLabel(scale: number): string {
  return t('commun.niveauZoom', { scale })
}

/** Niveau autorisé le plus proche. */
export function nearestScale(scale: number): number {
  return ZOOM_SCALES.reduce((best, s) => (Math.abs(s - scale) < Math.abs(best - scale) ? s : best))
}

/** Centre tel que le cadre zoomé reste dans l'image. */
export function clampCenter(x: number, y: number, scale: number): { x: number; y: number } {
  const half = 0.5 / Math.max(1, scale)
  return { x: clamp(x, half, 1 - half), y: clamp(y, half, 1 - half) }
}

/**
 * Point de l'écran filmé (fractions) → point de l'image de la vidéo. `content` : place de la
 * source dans l'image, en fractions (fond 16:9 derrière une zone) ; null : toute l'image.
 */
export function toVideoPoint(
  point: { x: number; y: number },
  content: Rect | null,
): { x: number; y: number } {
  if (!content) return point
  return { x: content.x + point.x * content.width, y: content.y + point.y * content.height }
}

/** Zooms proposés à partir des clics (triés, regroupés, sans chevauchement). */
export function autoZooms(
  clicks: readonly Click[],
  durationMs: number,
  makeId: (i: number) => string = (i) => `z${i + 1}`,
): Zoom[] {
  const sorted = clicks
    .filter((c) => Number.isFinite(c.t) && c.t >= 0 && c.t <= durationMs)
    .slice()
    .sort((a, b) => a.t - b.t)
  const groups: Click[][] = []
  for (const c of sorted) {
    const last = groups.at(-1)
    if (last && c.t - last.at(-1)!.t < ZOOM_GAP_MS) last.push(c)
    else groups.push([c])
  }
  const spans: Omit<Zoom, 'id'>[] = []
  for (const g of groups) {
    const start = Math.max(0, g[0]!.t - ZOOM_LEAD_MS)
    const end = Math.min(durationMs, g.at(-1)!.t + ZOOM_HOLD_MS)
    const mean = {
      x: g.reduce((n, c) => n + c.x, 0) / g.length,
      y: g.reduce((n, c) => n + c.y, 0) / g.length,
    }
    const prev = spans.at(-1)
    if (prev && start <= prev.end) {
      // Chevauchement : un seul zoom, centré entre les deux.
      prev.end = Math.max(prev.end, end)
      const c = clampCenter((prev.x + mean.x) / 2, (prev.y + mean.y) / 2, prev.scale)
      prev.x = c.x
      prev.y = c.y
      continue
    }
    if (end - start < ZOOM_MIN_MS) continue
    const c = clampCenter(mean.x, mean.y, ZOOM_DEFAULT_SCALE)
    spans.push({ start, end, x: c.x, y: c.y, scale: ZOOM_DEFAULT_SCALE })
  }
  return spans.slice(0, ZOOM_MAX_AUTO).map((z, i) => ({ id: makeId(i), ...z }))
}

/** Durée de la rampe d'un zoom (au plus la moitié du zoom). */
function rampOf(z: Zoom): number {
  return Math.max(1, Math.min(ZOOM_RAMP_MS, (z.end - z.start) / 2))
}

/** Avancement du zoom (0 → 1 → 0), courbe en cosinus. */
export function zoomProgress(z: Zoom, t: number): number {
  const ramp = rampOf(z)
  const a = Math.min(clamp((t - z.start) / ramp, 0, 1), clamp((z.end - t) / ramp, 0, 1))
  return (1 - Math.cos(Math.PI * a)) / 2
}

/** Cadrage à l'instant `t` (ms source) : niveau et centre (fractions). */
export function zoomAt(zooms: readonly Zoom[], t: number): { scale: number; x: number; y: number } {
  let scale = 1
  let x = 0.5
  let y = 0.5
  for (const z of zooms) {
    const f = zoomProgress(z, t)
    if (f <= 0) continue
    scale += f * (z.scale - 1)
    x += f * (z.x - 0.5)
    y += f * (z.y - 0.5)
  }
  return { scale, x, y }
}

/** Zooms triés, sans chevauchement (le suivant commence au plus tôt à la fin du précédent). */
export function normalizeZooms(zooms: readonly Zoom[], durationMs: number): Zoom[] {
  const out: Zoom[] = []
  for (const z of [...zooms].sort((a, b) => a.start - b.start)) {
    const start = Math.max(0, z.start, out.at(-1)?.end ?? 0)
    const end = Math.min(durationMs, z.end)
    if (end - start < 200) continue
    const scale = nearestScale(z.scale)
    out.push({ ...z, start, end, scale, ...clampCenter(z.x, z.y, scale) })
  }
  return out.slice(0, ZOOM_MAX)
}

const num = (n: number) => String(Math.round(n * 10000) / 10000)

/**
 * Expressions du filtre ffmpeg `zoompan` (`z`, `x`, `y`), en temps source (`it`, secondes).
 * Virgules échappées pour un graphe de filtres.
 */
export function zoomExpr(zooms: readonly Zoom[]): { z: string; x: string; y: string } {
  if (!zooms.length) return { z: '1', x: '0', y: '0' }
  const f = zooms.map((z) => {
    const s = z.start / 1000
    const e = z.end / 1000
    const r = rampOf(z) / 1000
    return `(1-cos(PI*min(clip((it-${num(s)})/${num(r)}\\,0\\,1)\\,clip((${num(e)}-it)/${num(r)}\\,0\\,1))))/2`
  })
  const sum = (k: (z: Zoom) => number) => zooms.map((z, i) => `${f[i]}*${num(k(z))}`).join('+')
  return {
    z: `1+${sum((z) => z.scale - 1)}`,
    x: `iw*(0.5+${sum((z) => z.x - 0.5)}-0.5/zoom)`,
    y: `ih*(0.5+${sum((z) => z.y - 0.5)}-0.5/zoom)`,
  }
}
