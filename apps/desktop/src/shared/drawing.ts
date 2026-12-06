/**
 * « Dessiner à l'écran » pendant l'enregistrement (écran 2) : outils, couleurs et calculs
 * purs des tracés (flèche, gomme). Les tracés sont en pixels de la fenêtre de dessin, qui
 * couvre l'écran enregistré ; le compositeur les reçoit en fractions de cet écran.
 */

import { t } from './i18n'

export type DrawTool = 'pen' | 'arrow' | 'eraser'

export const DRAW_TOOLS: { value: DrawTool; label: string }[] = [
  {
    value: 'pen',
    get label() {
      return t('commun.dessinStylo')
    },
  },
  {
    value: 'arrow',
    get label() {
      return t('commun.dessinFleche')
    },
  },
  {
    value: 'eraser',
    get label() {
      return t('commun.dessinGomme')
    },
  },
]

export const DRAW_COLORS: { value: string; label: string }[] = [
  {
    value: '#DC2626',
    get label() {
      return t('commun.couleurRouge')
    },
  },
  {
    value: '#0A0A0A',
    get label() {
      return t('commun.couleurNoir')
    },
  },
  {
    value: '#FFFFFF',
    get label() {
      return t('commun.couleurBlanc')
    },
  },
]

export interface DrawState {
  /** Dessin en cours (fenêtre de dessin et outils affichés). */
  on: boolean
  tool: DrawTool
  color: string
}

export const DEFAULT_DRAW: DrawState = { on: false, tool: 'pen', color: '#DC2626' }

/** Épaisseur du trait (maquette : 4 px). */
export const STROKE_WIDTH = 4
/** Longueur des branches de la pointe de flèche. */
export const ARROW_HEAD = 18

export interface Point {
  x: number
  y: number
}

export interface Stroke {
  tool: 'pen' | 'arrow'
  color: string
  points: Point[]
}

export function parseDrawPatch(v: unknown): Partial<Pick<DrawState, 'tool' | 'color'>> {
  if (typeof v !== 'object' || v === null) return {}
  const raw = v as Record<string, unknown>
  const out: Partial<Pick<DrawState, 'tool' | 'color'>> = {}
  if (DRAW_TOOLS.some((t) => t.value === raw['tool'])) out.tool = raw['tool'] as DrawTool
  if (DRAW_COLORS.some((c) => c.value === raw['color'])) out.color = raw['color'] as string
  return out
}

/** Les deux branches de la pointe d'une flèche de `from` vers `to`. */
export function arrowHead(from: Point, to: Point, size = ARROW_HEAD): [Point, Point] {
  const angle = Math.atan2(to.y - from.y, to.x - from.x)
  const spread = Math.PI / 7
  const branch = (a: number) => ({
    x: to.x - size * Math.cos(angle - a),
    y: to.y - size * Math.sin(angle - a),
  })
  return [branch(spread), branch(-spread)]
}

/** Distance d'un point au segment [a, b]. */
export function distanceToSegment(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = dx * dx + dy * dy
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len))
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy))
}

/** Le tracé passe à moins de `tolerance` pixels du point (gomme). */
export function hitsStroke(stroke: Stroke, p: Point, tolerance = 12): boolean {
  const pts = stroke.points
  if (pts.length === 1) return Math.hypot(p.x - pts[0]!.x, p.y - pts[0]!.y) <= tolerance
  for (let i = 1; i < pts.length; i++) {
    if (distanceToSegment(p, pts[i - 1]!, pts[i]!) <= tolerance) return true
  }
  return false
}

/** Tracés restants après un passage de la gomme au point `p`. */
export function erase(strokes: readonly Stroke[], p: Point, tolerance = 12): Stroke[] {
  return strokes.filter((s) => !hitsStroke(s, p, tolerance))
}

/** Tracés au plus transmis au compositeur (et points par tracé). */
export const MAX_STROKES = 200
export const MAX_POINTS = 2000

/**
 * Tracés du calque de dessin, pour le compositeur : points en fractions de l'écran
 * enregistré, épaisseur en fraction de sa hauteur. Le dessin entre ainsi dans la vidéo
 * quelle que soit la façon dont le système filme les fenêtres transparentes.
 */
export interface DrawingLayout {
  strokes: Stroke[]
  /** Épaisseur du trait, en fraction de la hauteur de l'écran. */
  width: number
}

const finitePoint = (p: unknown): p is Point =>
  typeof p === 'object' &&
  p !== null &&
  Number.isFinite((p as Point).x) &&
  Number.isFinite((p as Point).y)

/** Tracés reçus du calque (pixels de la fenêtre), validés : outils et couleurs connus. */
export function parseStrokes(v: unknown): Stroke[] {
  if (!Array.isArray(v)) return []
  const out: Stroke[] = []
  for (const raw of v.slice(-MAX_STROKES)) {
    if (typeof raw !== 'object' || raw === null) continue
    const s = raw as Record<string, unknown>
    if (s['tool'] !== 'pen' && s['tool'] !== 'arrow') continue
    if (!DRAW_COLORS.some((c) => c.value === s['color'])) continue
    if (!Array.isArray(s['points'])) continue
    const points = s['points'].slice(0, MAX_POINTS).filter(finitePoint)
    if (points.length === 0) continue
    out.push({
      tool: s['tool'],
      color: s['color'] as string,
      points: points.map((p) => ({ x: p.x, y: p.y })),
    })
  }
  return out
}

/** Tracés en pixels d'une fenêtre `width`×`height` → fractions de cette fenêtre. */
export function normalizeStrokes(
  strokes: readonly Stroke[],
  width: number,
  height: number,
): DrawingLayout | null {
  if (strokes.length === 0 || width <= 0 || height <= 0) return null
  return {
    strokes: strokes.map((s) => ({
      ...s,
      points: s.points.map((p) => ({ x: p.x / width, y: p.y / height })),
    })),
    width: STROKE_WIDTH / height,
  }
}
