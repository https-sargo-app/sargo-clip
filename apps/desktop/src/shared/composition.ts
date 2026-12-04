/**
 * Composition de l'image enregistrée (écran + bulle caméra), calculs purs.
 * Les rectangles sont exprimés en fractions (0–1) de l'image : indépendants de la
 * définition choisie et du facteur d'échelle de l'écran.
 */

import type { DrawingLayout } from './drawing'

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

import type { BackdropFill } from './backdrop'
import type { BubbleBackground, BubbleFilter, BubbleShape } from './bubble'

/** Rectangle en fractions de l'image (0–1). */
export type NormRect = Rect

export interface BubbleLayout {
  /** Visage de la bulle (sans l'anneau blanc). */
  rect: NormRect
  mirror: boolean
  shape: BubbleShape
  /** Épaisseur de l'anneau blanc, en fraction de la largeur de la bulle. */
  ring: number
  filter: BubbleFilter
  background: BubbleBackground
}

export interface CompositionLayout {
  /**
   * Partie de l'image capturée à garder (mode zone), en fractions de cette image ;
   * null : l'image entière. Le rectangle de la bulle est relatif à cette partie.
   */
  crop: NormRect | null
  /** Bulle caméra à incruster ; null : pas de caméra dans l'image. */
  bubble: BubbleLayout | null
  /**
   * Fond 16:9 derrière la source (fenêtre ou zone) ; absent : la source remplit l'image.
   * La bulle est alors placée par rapport à la source posée sur le fond.
   */
  frame?: FrameLayout | null
  /**
   * Zones floutées (modes écran et zone), en fractions de l'image capturée entière (avant
   * recadrage) : elles restent sur les mêmes pixels de l'écran.
   */
  blurs?: NormRect[]
  /**
   * Dessin à l'écran (modes écran et zone), en fractions de l'image capturée entière,
   * comme les zones floutées.
   */
  drawing?: DrawingLayout
}

export interface FrameLayout {
  fill: BackdropFill
  /** Marge, en % de la hauteur de l'image. */
  padding: number
  /** Coins de la source, en pixels pour une image haute de 1080 px. */
  radius: number
  /** Hauteur maximale de l'image produite (qualité choisie). */
  maxHeight: number
}

export const EMPTY_LAYOUT: CompositionLayout = { crop: null, bubble: null }

/** Rectangle borné à l'image (0–1) ; null s'il n'en reste rien. */
export function clampNorm(r: NormRect): NormRect | null {
  const x = Math.max(0, r.x)
  const y = Math.max(0, r.y)
  const width = Math.min(1, r.x + r.width) - x
  const height = Math.min(1, r.y + r.height) - y
  return width > 0 && height > 0 ? { x, y, width, height } : null
}

/** Épaisseur de l'anneau blanc autour de la bulle, en pixels d'écran (box-shadow 0 0 0 4px). */
export const RING_PX = 4

/**
 * Rectangle d'écran (DIP) → fractions de la zone filmée. Null si la bulle est entièrement
 * hors de la zone ; sinon, les fractions peuvent sortir de 0–1 (bulle à cheval sur le bord),
 * le dessin est alors rogné par l'image.
 */
export function normalizeRect(rect: Rect, area: Rect): NormRect | null {
  if (area.width <= 0 || area.height <= 0) return null
  const outside =
    rect.x + rect.width <= area.x ||
    rect.y + rect.height <= area.y ||
    rect.x >= area.x + area.width ||
    rect.y >= area.y + area.height
  if (outside) return null
  return {
    x: (rect.x - area.x) / area.width,
    y: (rect.y - area.y) / area.height,
    width: rect.width / area.width,
    height: rect.height / area.height,
  }
}

/** Fractions → pixels d'une image `frameW`×`frameH`. */
export function toFramePx(norm: NormRect, frameW: number, frameH: number): Rect {
  return {
    x: norm.x * frameW,
    y: norm.y * frameH,
    width: norm.width * frameW,
    height: norm.height * frameH,
  }
}

/**
 * Partie de l'image source à dessiner pour remplir `dstW`×`dstH` sans déformation
 * (équivalent d'`object-fit: cover`, centré).
 */
export function coverCrop(srcW: number, srcH: number, dstW: number, dstH: number): Rect {
  if (srcW <= 0 || srcH <= 0 || dstW <= 0 || dstH <= 0) return { x: 0, y: 0, width: 0, height: 0 }
  const scale = Math.max(dstW / srcW, dstH / srcH)
  const width = dstW / scale
  const height = dstH / scale
  return { x: (srcW - width) / 2, y: (srcH - height) / 2, width, height }
}

/** Anneau blanc (`RING_PX` pixels d'écran) en fraction d'une bulle large de `faceDip` pixels. */
export function ringFraction(faceDip: number): number {
  return faceDip > 0 ? RING_PX / faceDip : 0
}

/** Point d'écran (DIP) → fractions de la zone filmée ; null s'il est en dehors. */
export function normalizePoint(
  point: { x: number; y: number },
  area: Rect,
): { x: number; y: number } | null {
  if (area.width <= 0 || area.height <= 0) return null
  const x = (point.x - area.x) / area.width
  const y = (point.y - area.y) / area.height
  return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null
}
