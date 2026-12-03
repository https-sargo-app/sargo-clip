import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Annotation, CaptureDto } from '../../../../shared/capture'
import { api } from '../../api'
import { AnnotationSvg } from './AnnotationSvg'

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
            reader.onerror = () => reject(reader.error ?? new Error('Lecture impossible'))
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
 * bibliothèque).
 */
export async function renderCapturePng(
  capture: Pick<CaptureDto, 'id' | 'width' | 'height'>,
  annotations: Annotation[],
  maxWidth?: number,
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
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(capture.width * scale))
    canvas.height = Math.max(1, Math.round(capture.height * scale))
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canevas indisponible')
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'))
    if (!blob) throw new Error('Export impossible')
    return blob.arrayBuffer()
  } finally {
    URL.revokeObjectURL(svgUrl)
  }
}
