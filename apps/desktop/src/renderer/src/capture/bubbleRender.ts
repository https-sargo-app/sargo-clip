import {
  BLUR_PX,
  DEFAULT_BUBBLE,
  filterOf,
  needsSegmentation,
  shapeRadius,
  type BubbleBackground,
  type BubbleFilter,
  type BubbleShape,
} from '../../../shared/bubble'
import { coverCrop } from '../../../shared/composition'

/*
 * Rendu de la bulle caméra, commun à l'aperçu (fenêtre de la bulle) et à la vidéo
 * (compositeur) : forme, filtre, fond (flou, couleur, image) derrière la personne détourée.
 */

/** Image source dessinable (VideoFrame dans les workers, objet factice dans les tests). */
export interface FrameSource {
  readonly displayWidth: number
  readonly displayHeight: number
}

/** Apparence de la bulle (hors taille et position). */
export interface BubbleLook {
  mirror: boolean
  filter: BubbleFilter
  background: BubbleBackground
}

export const DEFAULT_LOOK: BubbleLook = {
  mirror: false,
  filter: DEFAULT_BUBBLE.filter,
  background: DEFAULT_BUBBLE.background,
}

/** Ressources du rendu : masque de la personne, image de fond, canevas de travail. */
export interface BubbleAssets {
  /**
   * Masque de la personne (alpha), aligné sur la caméra recadrée au format de la bulle,
   * sans miroir. Null : pas de détourage (fond ignoré).
   */
  mask: CanvasImageSource | null
  image: (CanvasImageSource & { width: number; height: number }) | null
  /** Canevas de travail réutilisé (personne détourée). */
  scratch(width: number, height: number): OffscreenCanvas
}

export const NO_ASSETS: BubbleAssets = {
  mask: null,
  image: null,
  scratch: (w, h) => new OffscreenCanvas(w, h),
}

export type Ctx = Pick<
  OffscreenCanvasRenderingContext2D,
  | 'save'
  | 'restore'
  | 'beginPath'
  | 'ellipse'
  | 'roundRect'
  | 'fill'
  | 'stroke'
  | 'moveTo'
  | 'lineTo'
  | 'lineCap'
  | 'lineJoin'
  | 'imageSmoothingQuality'
  | 'lineWidth'
  | 'strokeStyle'
  | 'clip'
  | 'fillRect'
  | 'drawImage'
  | 'createLinearGradient'
  | 'translate'
  | 'scale'
  | 'fillStyle'
  | 'filter'
  | 'globalCompositeOperation'
  | 'shadowColor'
  | 'shadowBlur'
  | 'shadowOffsetY'
>

/** Contour de la bulle (agrandi de `grow` pixels pour l'anneau blanc). */
export function shapePath(
  ctx: Ctx,
  shape: BubbleShape,
  x: number,
  y: number,
  width: number,
  height: number,
  grow = 0,
) {
  ctx.beginPath()
  if (shape === 'circle') {
    ctx.ellipse(
      x + width / 2,
      y + height / 2,
      width / 2 + grow,
      height / 2 + grow,
      0,
      0,
      Math.PI * 2,
    )
    return
  }
  const radius = shapeRadius(shape, width, height) + grow
  ctx.roundRect(x - grow, y - grow, width + grow * 2, height + grow * 2, radius)
}

/** Rayon du flou de fond pour une bulle de cette surface. */
export function blurRadius(strength: 'light' | 'strong', width: number, height: number): number {
  return (BLUR_PX[strength] * Math.sqrt(width * height)) / DEFAULT_BUBBLE.size
}

function mirrored(ctx: Ctx, x: number, width: number) {
  ctx.translate(x * 2 + width, 0)
  ctx.scale(-1, 1)
}

/**
 * Contenu de la bulle dans le rectangle (x, y, w, h) : caméra recadrée (miroir, filtre),
 * et, avec un masque, fond choisi derrière la personne. Le contour (forme) est appliqué
 * par l'appelant (découpe du canevas, ou CSS pour l'aperçu).
 */
export function drawBubbleContent(
  ctx: Ctx,
  x: number,
  y: number,
  width: number,
  height: number,
  camera: FrameSource,
  look: BubbleLook,
  assets: BubbleAssets,
) {
  if (camera.displayWidth <= 0 || camera.displayHeight <= 0 || width <= 0 || height <= 0) return
  const filter = filterOf(look.filter)
  const crop = coverCrop(camera.displayWidth, camera.displayHeight, width, height)
  const source = camera as unknown as CanvasImageSource
  const bg = look.background
  const mask = needsSegmentation(bg) ? assets.mask : null

  ctx.save()
  if (!mask) {
    if (look.mirror) mirrored(ctx, x, width)
    ctx.filter = filter.css
    ctx.drawImage(source, crop.x, crop.y, crop.width, crop.height, x, y, width, height)
  } else {
    // Fond.
    if (bg.kind === 'blur') {
      const r = blurRadius(bg.strength, width, height)
      ctx.save()
      if (look.mirror) mirrored(ctx, x, width)
      ctx.filter = `${filter.css === 'none' ? '' : `${filter.css} `}blur(${r.toFixed(1)}px)`
      // Image un peu agrandie : le flou n'éclaircit pas les bords.
      const m = r * 2
      ctx.drawImage(
        source,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        x - m,
        y - m,
        width + m * 2,
        height + m * 2,
      )
      ctx.restore()
    } else if (bg.kind === 'color') {
      ctx.fillStyle = bg.color
      ctx.fillRect(x, y, width, height)
    } else if (bg.kind === 'image' && assets.image) {
      const ic = coverCrop(assets.image.width, assets.image.height, width, height)
      ctx.drawImage(assets.image, ic.x, ic.y, ic.width, ic.height, x, y, width, height)
    } else {
      ctx.fillStyle = '#0A0A0A'
      ctx.fillRect(x, y, width, height)
    }
    // Personne détourée, posée sur le fond.
    const w = Math.max(1, Math.ceil(width))
    const h = Math.max(1, Math.ceil(height))
    const person = assets.scratch(w, h)
    const pc = person.getContext('2d') as OffscreenCanvasRenderingContext2D | null
    if (pc) {
      pc.save()
      pc.clearRect(0, 0, w, h)
      pc.filter = filter.css
      pc.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, w, h)
      pc.filter = 'none'
      pc.globalCompositeOperation = 'destination-in'
      pc.drawImage(mask, 0, 0, w, h)
      pc.restore()
      if (look.mirror) mirrored(ctx, x, width)
      ctx.drawImage(person, 0, 0, w, h, x, y, width, height)
    }
  }
  ctx.restore()

  if (filter.tint) {
    ctx.save()
    ctx.globalCompositeOperation = 'soft-light'
    ctx.fillStyle = filter.tint
    ctx.fillRect(x, y, width, height)
    ctx.restore()
  }
}
