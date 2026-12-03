import { BRAND_CREDIT, BRAND_CTA, DOWNLOAD_URL_LABEL } from '../../../../shared/brand'

/**
 * Bandeau « Créé par Sargo Digital » ajouté sous les captures copiées ou téléchargées
 * (décision du 3 déc. 2026). Fond encre, texte blanc, taille proportionnelle à l'image.
 */

const INK = '#0A0A0A'
const WHITE = '#FFFFFF'
const MUTED = '#D4D4D4'
const FAMILY = 'Inter, system-ui, sans-serif'
const MIN_FONT = 7

export interface BrandBandLayout {
  width: number
  height: number
  font: number
  pad: number
  /** Une ligne (crédit · invitation) ou deux lignes si l'image est étroite. */
  lines: 1 | 2
}

const CTA = `${BRAND_CTA} : ${DOWNLOAD_URL_LABEL}`

function measure(ctx: CanvasRenderingContext2D, weight: 400 | 500, size: number, text: string) {
  ctx.font = `${weight} ${size}px ${FAMILY}`
  return ctx.measureText(text).width
}

/** Calcule la mise en page du bandeau pour une image de `width` pixels de large. */
export async function layoutBrandBand(width: number): Promise<BrandBandLayout> {
  await Promise.all([
    document.fonts.load(`400 16px ${FAMILY}`),
    document.fonts.load(`500 16px ${FAMILY}`),
  ]).catch(() => undefined)
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) throw new Error('Canevas indisponible')

  let font = Math.round(Math.min(28, Math.max(11, width * 0.012)))
  for (;;) {
    const pad = Math.round(font * 1.2)
    const dot = font
    const credit = measure(ctx, 500, font, BRAND_CREDIT)
    const cta = measure(ctx, 400, font, CTA)
    const room = width - pad * 2
    if (dot + font * 0.6 + credit + font * 1.5 + cta <= room) {
      return { width, height: Math.round(font * 2.6), font, pad, lines: 1 }
    }
    if (Math.max(dot + font * 0.6 + credit, cta) <= room || font <= MIN_FONT) {
      return { width, height: Math.round(font * 4.2), font, pad, lines: 2 }
    }
    font -= 1
  }
}

/** Dessine le bandeau en `y` (sous l'image), sur toute la largeur. */
export function drawBrandBand(ctx: CanvasRenderingContext2D, y: number, l: BrandBandLayout) {
  const { width, height, font, pad } = l
  ctx.save()
  ctx.fillStyle = INK
  ctx.fillRect(0, y, width, height)
  ctx.textBaseline = 'middle'

  const line1 = l.lines === 1 ? y + height / 2 : y + height * 0.34
  // Pastille de la marque : rond blanc, point encre au centre.
  const r = font / 2
  ctx.fillStyle = WHITE
  ctx.beginPath()
  ctx.arc(pad + r, line1, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = INK
  ctx.beginPath()
  ctx.arc(pad + r, line1, r * 0.4, 0, Math.PI * 2)
  ctx.fill()

  const textX = pad + font * 1.6
  ctx.fillStyle = WHITE
  ctx.font = `500 ${font}px ${FAMILY}`
  ctx.fillText(BRAND_CREDIT, textX, line1)

  ctx.fillStyle = MUTED
  ctx.font = `400 ${font}px ${FAMILY}`
  if (l.lines === 1) {
    ctx.textAlign = 'right'
    ctx.fillText(CTA, width - pad, line1)
  } else {
    ctx.fillText(CTA, pad, y + height * 0.68)
  }
  ctx.restore()
}
