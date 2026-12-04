import { toFramePx, type CompositionLayout } from '../../../shared/composition'
import {
  NO_ASSETS,
  drawBubbleContent,
  shapePath,
  type BubbleAssets,
  type Ctx,
  type FrameSource,
} from './bubbleRender'

export type { FrameSource } from './bubbleRender'

const INK = '#0A0A0A'
const WHITE = '#FFFFFF'

/** Visage de la bulle dans l'image, en pixels, et épaisseur de son anneau blanc. */
export function bubbleBox(layout: CompositionLayout, width: number, height: number) {
  const bubble = layout.bubble
  if (!bubble) return null
  const r = toFramePx(bubble.rect, width, height)
  if (r.width <= 0 || r.height <= 0) return null
  return { ...r, ring: bubble.ring * r.width }
}

/**
 * Dessine une image composée : l'écran (ou la zone) sur toute la surface, puis la bulle
 * caméra (ombre, anneau blanc, forme, filtre, fond, miroir).
 * `camera` absent : fond encre à la place de la vidéo (caméra pas encore prête).
 */
export function drawComposition(
  ctx: Ctx,
  width: number,
  height: number,
  screen: FrameSource,
  camera: FrameSource | null,
  layout: CompositionLayout,
  assets: BubbleAssets = NO_ASSETS,
) {
  if (layout.crop) {
    const c = toFramePx(layout.crop, screen.displayWidth, screen.displayHeight)
    ctx.drawImage(
      screen as unknown as CanvasImageSource,
      c.x,
      c.y,
      c.width,
      c.height,
      0,
      0,
      width,
      height,
    )
  } else {
    ctx.drawImage(screen as unknown as CanvasImageSource, 0, 0, width, height)
  }
  const bubble = layout.bubble
  const box = bubbleBox(layout, width, height)
  if (!bubble || !box) return
  const { x, y, width: w, height: h, ring } = box
  // Échelle des effets : 184 px d'écran pour une bulle de taille par défaut.
  const unit = Math.sqrt(w * h) / 184

  ctx.save()
  ctx.shadowColor = 'rgba(10, 10, 10, 0.35)'
  ctx.shadowBlur = 24 * unit
  ctx.shadowOffsetY = 16 * unit
  ctx.fillStyle = WHITE
  shapePath(ctx, bubble.shape, x, y, w, h, ring)
  ctx.fill()
  ctx.restore()

  ctx.save()
  shapePath(ctx, bubble.shape, x, y, w, h)
  ctx.clip()
  ctx.fillStyle = INK
  ctx.fillRect(x, y, w, h)
  if (camera) drawBubbleContent(ctx, x, y, w, h, camera, bubble, assets)
  ctx.restore()
}

/** Taille de l'image produite : la zone recadrée, ou l'image capturée entière (paires). */
export function outputSize(layout: CompositionLayout, frameW: number, frameH: number) {
  if (!layout.crop) return evenSize(frameW, frameH)
  const c = toFramePx(layout.crop, frameW, frameH)
  return evenSize(Math.round(c.width), Math.round(c.height))
}

/** Dimensions paires (exigées par l'encodeur H.264 lors de la conversion MP4). */
export function evenSize(width: number, height: number) {
  return { width: Math.max(2, width - (width % 2)), height: Math.max(2, height - (height % 2)) }
}
