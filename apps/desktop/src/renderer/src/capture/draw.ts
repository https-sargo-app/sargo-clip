import {
  backdropFrame,
  fitContent,
  gradientOf,
  imageOf,
  type BackdropFill,
} from '../../../shared/backdrop'
import { ARROW_HEAD, STROKE_WIDTH, arrowHead, type DrawingLayout } from '../../../shared/drawing'
import { clickRipple } from '../../../shared/system'
import {
  coverCrop,
  toFramePx,
  type CompositionLayout,
  type Rect,
} from '../../../shared/composition'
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
/** Fond affiché tant qu'une image de fond n'est pas chargée. */
const PENDING = '#E7E7E7'

type Sized = CanvasImageSource & { width: number; height: number }

/** Taille de la source dans l'image capturée : la zone recadrée, ou l'image entière. */
export function sourceSize(layout: CompositionLayout, frameW: number, frameH: number) {
  if (!layout.crop) return { width: frameW, height: frameH }
  const c = toFramePx(layout.crop, frameW, frameH)
  return { width: Math.round(c.width), height: Math.round(c.height) }
}

/** Place de la source dans l'image produite (toute l'image, sauf avec un fond). */
export function contentRect(
  layout: CompositionLayout,
  width: number,
  height: number,
  frameW: number,
  frameH: number,
): Rect {
  if (!layout.frame) return { x: 0, y: 0, width, height }
  const src = sourceSize(layout, frameW, frameH)
  return fitContent(width, height, src.width, src.height, layout.frame.padding)
}

/** Visage de la bulle dans l'image, en pixels, et épaisseur de son anneau blanc. */
export function bubbleBox(layout: CompositionLayout, area: Rect) {
  const bubble = layout.bubble
  if (!bubble) return null
  const r = toFramePx(bubble.rect, area.width, area.height)
  if (r.width <= 0 || r.height <= 0) return null
  return { ...r, x: area.x + r.x, y: area.y + r.y, ring: bubble.ring * r.width }
}

/** Fond derrière la source : dégradé en diagonale, couleur ou image (recadrée). */
export function drawBackdrop(
  ctx: Ctx,
  width: number,
  height: number,
  fill: BackdropFill,
  image: Sized | null,
) {
  if (
    (fill.kind === 'image' || fill.kind === 'preset') &&
    image &&
    image.width > 0 &&
    image.height > 0
  ) {
    const c = coverCrop(image.width, image.height, width, height)
    // Image agrandie à la taille de la vidéo : interpolation la plus fine (le reste de
    // l'image, dessiné à chaque trame, garde le réglage par défaut).
    const quality = ctx.imageSmoothingQuality
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(image, c.x, c.y, c.width, c.height, 0, 0, width, height)
    ctx.imageSmoothingQuality = quality
    return
  }
  if (fill.kind === 'gradient') {
    const g = gradientOf(fill.id)
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, g.from)
    gradient.addColorStop(1, g.to)
    ctx.fillStyle = gradient
  } else {
    ctx.fillStyle =
      fill.kind === 'color'
        ? fill.color
        : fill.kind === 'preset'
          ? imageOf(fill.id).tint
          : fill.kind === 'image'
            ? PENDING
            : INK
  }
  ctx.fillRect(0, 0, width, height)
}

/**
 * Dessine une image composée : l'écran (ou la zone) sur toute la surface — ou, avec un fond,
 * posé au centre du fond —, puis la bulle caméra (ombre, anneau blanc, forme, filtre, fond,
 * miroir). `camera` absent : fond encre à la place de la vidéo (caméra pas encore prête).
 */
export function drawComposition(
  ctx: Ctx,
  width: number,
  height: number,
  screen: FrameSource,
  camera: FrameSource | null,
  layout: CompositionLayout,
  assets: BubbleAssets = NO_ASSETS,
  backdrop: Sized | null = null,
  clicks: ReadonlyArray<{ x: number; y: number; age: number }> = [],
) {
  const source = screen as unknown as CanvasImageSource
  const c = layout.crop
    ? toFramePx(layout.crop, screen.displayWidth, screen.displayHeight)
    : { x: 0, y: 0, width: screen.displayWidth, height: screen.displayHeight }
  const area = contentRect(layout, width, height, screen.displayWidth, screen.displayHeight)
  const frame = layout.frame
  if (frame) {
    drawBackdrop(ctx, width, height, frame.fill, backdrop)
    const u = height / 1080
    const radius = Math.min(frame.radius * u, area.width / 2, area.height / 2)
    ctx.save()
    ctx.shadowColor = 'rgba(10, 10, 10, 0.28)'
    ctx.shadowBlur = 48 * u
    ctx.shadowOffsetY = 16 * u
    ctx.fillStyle = INK
    ctx.beginPath()
    ctx.roundRect(area.x, area.y, area.width, area.height, radius)
    ctx.fill()
    ctx.restore()
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(area.x, area.y, area.width, area.height, radius)
    ctx.clip()
    ctx.drawImage(source, c.x, c.y, c.width, c.height, area.x, area.y, area.width, area.height)
    ctx.restore()
  } else if (layout.crop) {
    ctx.drawImage(source, c.x, c.y, c.width, c.height, 0, 0, width, height)
  } else {
    ctx.drawImage(source, 0, 0, width, height)
  }
  if (layout.blurs?.length) {
    ctx.save()
    if (frame) {
      const radius = Math.min(frame.radius * (height / 1080), area.width / 2, area.height / 2)
      ctx.beginPath()
      ctx.roundRect(area.x, area.y, area.width, area.height, radius)
      ctx.clip()
    }
    drawBlurs(ctx, source, screen.displayWidth, screen.displayHeight, c, area, layout.blurs)
    ctx.restore()
  }
  if (layout.drawing?.strokes.length) {
    ctx.save()
    // Le dessin reste dans la source (zone recadrée, ou fenêtre posée sur le fond).
    ctx.beginPath()
    if (frame) {
      const radius = Math.min(frame.radius * (height / 1080), area.width / 2, area.height / 2)
      ctx.roundRect(area.x, area.y, area.width, area.height, radius)
    } else ctx.roundRect(area.x, area.y, area.width, area.height, 0)
    ctx.clip()
    drawStrokes(ctx, screen.displayWidth, screen.displayHeight, c, area, layout.drawing)
    ctx.restore()
  }
  drawClicks(ctx, area, clicks)
  const bubble = layout.bubble
  const box = bubbleBox(layout, area)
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

/** Voile des zones floutées (maquette : flou 10 px, gris rgba(229,229,229,0.75), rayon 12 px). */
export const BLUR_TINT = 'rgba(229, 229, 229, 0.75)'

/**
 * Zones floutées : la partie de la source sous chaque zone est redessinée floue, puis voilée.
 * `blurs` est en fractions de l'image capturée (`frameW`×`frameH`) ; `crop` est la partie de
 * cette image dessinée dans `area`.
 */
export function drawBlurs(
  ctx: Ctx,
  source: CanvasImageSource,
  frameW: number,
  frameH: number,
  crop: Rect,
  area: Rect,
  blurs: readonly Rect[],
) {
  if (crop.width <= 0 || crop.height <= 0) return
  const sx = area.width / crop.width
  const sy = area.height / crop.height
  // Échelle de l'écran : les 10 px de la maquette sont des pixels d'un écran haut de 1080 px.
  const u = area.height / 1080
  const blur = Math.max(2, 10 * u)
  for (const b of blurs) {
    const src = toFramePx(b, frameW, frameH)
    const x = area.x + (src.x - crop.x) * sx
    const y = area.y + (src.y - crop.y) * sy
    const w = src.width * sx
    const h = src.height * sy
    if (w <= 0 || h <= 0) continue
    // Source un peu plus grande que la zone : le flou ne mélange pas les bords avec du vide.
    const pad = blur * 2
    const left = Math.max(crop.x, src.x - pad / sx)
    const top = Math.max(crop.y, src.y - pad / sy)
    const right = Math.min(crop.x + crop.width, src.x + src.width + pad / sx)
    const bottom = Math.min(crop.y + crop.height, src.y + src.height + pad / sy)
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, Math.min(12 * u, w / 2, h / 2))
    ctx.clip()
    ctx.filter = `blur(${blur.toFixed(1)}px)`
    ctx.drawImage(
      source,
      left,
      top,
      right - left,
      bottom - top,
      area.x + (left - crop.x) * sx,
      area.y + (top - crop.y) * sy,
      (right - left) * sx,
      (bottom - top) * sy,
    )
    ctx.filter = 'none'
    ctx.fillStyle = BLUR_TINT
    ctx.fillRect(x, y, w, h)
    ctx.restore()
  }
}

/**
 * Dessin à l'écran : les tracés (fractions de l'image capturée `frameW`×`frameH`) sont
 * reportés dans `area` selon le recadrage `crop`, comme les zones floutées.
 */
export function drawStrokes(
  ctx: Ctx,
  frameW: number,
  frameH: number,
  crop: Rect,
  area: Rect,
  drawing: DrawingLayout,
) {
  if (crop.width <= 0 || crop.height <= 0) return
  const sx = area.width / crop.width
  const sy = area.height / crop.height
  const at = (p: { x: number; y: number }) => ({
    x: area.x + (p.x * frameW - crop.x) * sx,
    y: area.y + (p.y * frameH - crop.y) * sy,
  })
  const width = Math.max(1, drawing.width * frameH * sy)
  const head = (width * ARROW_HEAD) / STROKE_WIDTH
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.lineWidth = width
  for (const stroke of drawing.strokes) {
    const pts = stroke.points.map(at)
    if (pts.length === 0) continue
    // Trait blanc : liseré sombre pour rester visible sur fond clair (comme le calque).
    const white = stroke.color === '#FFFFFF'
    ctx.shadowColor = white ? 'rgba(10, 10, 10, 0.45)' : 'transparent'
    ctx.shadowBlur = white ? 2 * (width / STROKE_WIDTH) : 0
    ctx.strokeStyle = stroke.color
    ctx.fillStyle = stroke.color
    ctx.beginPath()
    if (pts.length === 1) {
      ctx.ellipse(pts[0]!.x, pts[0]!.y, width / 2, width / 2, 0, 0, Math.PI * 2)
      ctx.fill()
      continue
    }
    ctx.moveTo(pts[0]!.x, pts[0]!.y)
    for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y)
    if (stroke.tool === 'arrow') {
      const to = pts.at(-1)!
      const [a, b] = arrowHead(pts[0]!, to, head)
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(to.x, to.y)
      ctx.lineTo(b.x, b.y)
    }
    ctx.stroke()
  }
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
}

/** Ondes des clics récents, en fractions de la zone filmée (`area`). */
export function drawClicks(
  ctx: Ctx,
  area: Rect,
  clicks: ReadonlyArray<{ x: number; y: number; age: number }>,
) {
  for (const c of clicks) {
    const ripple = clickRipple(c.age)
    if (!ripple) continue
    const x = area.x + c.x * area.width
    const y = area.y + c.y * area.height
    const r = ripple.radius * area.height
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(x, y, r, r, 0, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(220, 38, 38, ${(0.3 * ripple.alpha).toFixed(3)})`
    ctx.fill()
    ctx.lineWidth = Math.max(2, area.height / 360)
    ctx.strokeStyle = `rgba(220, 38, 38, ${(0.9 * ripple.alpha).toFixed(3)})`
    ctx.stroke()
    ctx.restore()
  }
}

/**
 * Taille de l'image produite : la zone recadrée, ou l'image capturée entière ; avec un fond,
 * une image 16:9 qui contient la source et sa marge (paires).
 */
export function outputSize(layout: CompositionLayout, frameW: number, frameH: number) {
  const src = sourceSize(layout, frameW, frameH)
  if (layout.frame) {
    const f = backdropFrame(src.width, src.height, layout.frame.padding, layout.frame.maxHeight)
    return { width: f.width, height: f.height }
  }
  return evenSize(src.width, src.height)
}

/** Dimensions paires (exigées par l'encodeur H.264 lors de la conversion MP4). */
export function evenSize(width: number, height: number) {
  return { width: Math.max(2, width - (width % 2)), height: Math.max(2, height - (height % 2)) }
}
