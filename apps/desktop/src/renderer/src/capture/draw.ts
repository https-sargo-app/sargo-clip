import { coverCrop, toFramePx, type CompositionLayout } from '../../../shared/composition'

/** Image source dessinable (VideoFrame dans le worker, canevas dans les tests). */
export interface FrameSource {
  readonly displayWidth: number
  readonly displayHeight: number
}

type Ctx = Pick<
  OffscreenCanvasRenderingContext2D,
  | 'save'
  | 'restore'
  | 'beginPath'
  | 'arc'
  | 'fill'
  | 'clip'
  | 'fillRect'
  | 'drawImage'
  | 'translate'
  | 'scale'
  | 'fillStyle'
  | 'shadowColor'
  | 'shadowBlur'
  | 'shadowOffsetY'
>

const INK = '#0A0A0A'
const WHITE = '#FFFFFF'

/** Disque de la bulle dans l'image : centre et rayon, en pixels. */
export function bubbleCircle(layout: CompositionLayout, width: number, height: number) {
  const bubble = layout.bubble
  if (!bubble) return null
  const r = toFramePx(bubble.rect, width, height)
  const size = Math.min(r.width, r.height)
  if (size <= 0) return null
  return {
    cx: r.x + r.width / 2,
    cy: r.y + r.height / 2,
    radius: size / 2,
    ring: bubble.ring * size,
    mirror: bubble.mirror,
  }
}

/**
 * Dessine une image composée : l'écran sur toute la surface, puis la bulle caméra
 * (ombre, anneau blanc, vidéo recadrée en rond, miroir éventuel).
 * `camera` absent : fond encre à la place de la vidéo (caméra pas encore prête).
 */
export function drawComposition(
  ctx: Ctx,
  width: number,
  height: number,
  screen: FrameSource,
  camera: FrameSource | null,
  layout: CompositionLayout,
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
  const circle = bubbleCircle(layout, width, height)
  if (!circle) return
  const { cx, cy, radius, ring, mirror } = circle
  // Échelle des effets : la bulle mesure `2 * radius` pixels d'image pour 184 px d'écran (taille M).
  const unit = (radius * 2) / 184

  ctx.save()
  ctx.shadowColor = 'rgba(10, 10, 10, 0.35)'
  ctx.shadowBlur = 24 * unit
  ctx.shadowOffsetY = 16 * unit
  ctx.fillStyle = WHITE
  ctx.beginPath()
  ctx.arc(cx, cy, radius + ring, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.clip()
  ctx.fillStyle = INK
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)
  if (camera && camera.displayWidth > 0 && camera.displayHeight > 0) {
    const crop = coverCrop(camera.displayWidth, camera.displayHeight, radius * 2, radius * 2)
    if (mirror) {
      ctx.translate(cx * 2, 0)
      ctx.scale(-1, 1)
    }
    ctx.drawImage(
      camera as unknown as CanvasImageSource,
      crop.x,
      crop.y,
      crop.width,
      crop.height,
      cx - radius,
      cy - radius,
      radius * 2,
      radius * 2,
    )
  }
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
