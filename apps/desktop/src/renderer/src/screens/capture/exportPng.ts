import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Annotation, CaptureDto } from '../../../../shared/capture'
import { t } from '../../../../shared/i18n'
import { api } from '../../api'
import { AnnotationSvg } from './AnnotationSvg'
import { drawBrandBand, layoutBrandBand } from './brandBand'

const dataUrls = new Map<string, Promise<string>>()

/** Image d'origine en `data:` (une image dans un SVG rendu comme image doit être intégrée). */
function imageDataUrl(id: string): Promise<string> {
  let p = dataUrls.get(id)
  if (!p) {
    p = api('captures.image', id)
      .then((bytes) => new Blob([bytes], { type: 'image/png' }))
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = () => reject(reader.error ?? new Error(t('capture.lectureImpossible')))
            reader.readAsDataURL(blob)
          }),
      )
    dataUrls.set(id, p)
    p.catch(() => dataUrls.delete(id))
  }
  return p
}

/**
 * Image annotée en PNG, à la taille d'origine ou réduite à `maxWidth` (aperçu de la
 * bibliothèque). `branded` : bandeau « Créé par Sargo Digital » ajouté sous l'image (images
 * copiées ou téléchargées, décision du 3 déc. 2026).
 */
export async function renderCapturePng(
  capture: Pick<CaptureDto, 'id' | 'width' | 'height'>,
  annotations: Annotation[],
  { maxWidth, branded = false }: { maxWidth?: number; branded?: boolean } = {},
): Promise<ArrayBuffer> {
  const href = await imageDataUrl(capture.id)
  const markup = renderToStaticMarkup(
    createElement(AnnotationSvg, {
      width: capture.width,
      height: capture.height,
      href,
      annotations,
    }),
  )
  const svgUrl = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    img.src = svgUrl
    await img.decode()
    const scale = maxWidth ? Math.min(1, maxWidth / capture.width) : 1
    const width = Math.max(1, Math.round(capture.width * scale))
    const height = Math.max(1, Math.round(capture.height * scale))
    const band = branded ? await layoutBrandBand(width) : null
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height + (band?.height ?? 0)
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error(t('capture.canevasIndisponible'))
    ctx.drawImage(img, 0, 0, width, height)
    if (band) drawBrandBand(ctx, height, band)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'))
    if (!blob) throw new Error(t('capture.exportImpossible'))
    return blob.arrayBuffer()
  } finally {
    URL.revokeObjectURL(svgUrl)
  }
}
