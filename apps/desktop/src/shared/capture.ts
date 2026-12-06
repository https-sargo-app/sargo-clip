/**
 * Captures d'écran annotées (écran 13, Capture.dc.html). L'image d'origine reste intacte ;
 * les annotations sont des formes vectorielles en coordonnées de l'image (pixels), appliquées
 * à l'export (« Copier l'image », « Télécharger .png »).
 */

import { dateFormat, t } from './i18n'

export type AnnotationTool = 'arrow' | 'rect' | 'text' | 'num' | 'blur' | 'mark'
export type Tool = 'select' | AnnotationTool

/** Couleurs proposées (rouge, bleu, jaune, noir). */
export const CAPTURE_COLORS = [
  {
    get name() {
      return t('commun.couleurCaptureRouge')
    },
    hex: '#DC2626',
  },
  {
    get name() {
      return t('commun.couleurCaptureBleu')
    },
    hex: '#2563EB',
  },
  {
    get name() {
      return t('commun.couleurCaptureJaune')
    },
    hex: '#CA8A04',
  },
  {
    get name() {
      return t('commun.couleurCaptureNoir')
    },
    hex: '#0A0A0A',
  },
] as const

interface Base {
  id: string
  color: string
}
export interface ArrowAnnotation extends Base {
  kind: 'arrow'
  x1: number
  y1: number
  x2: number
  y2: number
}
export interface BoxAnnotation extends Base {
  kind: 'rect' | 'blur' | 'mark'
  x: number
  y: number
  w: number
  h: number
}
export interface TextAnnotation extends Base {
  kind: 'text'
  x: number
  y: number
  text: string
}
export interface NumberAnnotation extends Base {
  kind: 'num'
  x: number
  y: number
  n: number
}
export type Annotation = ArrowAnnotation | BoxAnnotation | TextAnnotation | NumberAnnotation

export interface CaptureDto {
  id: string
  title: string
  width: number
  height: number
  createdAt: string
  updatedAt: string
  annotations: Annotation[]
  /** Image d'origine (`sargo-media://capture/<id>`). */
  imageUrl: string
  /** Aperçu annoté (miniature de la bibliothèque), s'il a été généré. */
  previewUrl: string | null
}

export interface CaptureSaveBody {
  title?: string
  annotations?: Annotation[]
  /** Aperçu PNG annoté (miniature de la bibliothèque). */
  preview?: ArrayBuffer
}

/** Rectangle de la zone choisie, en pixels de la fenêtre de sélection (null : tout l'écran). */
export interface ZoneRect {
  x: number
  y: number
  width: number
  height: number
}

/** Rectangle reçu par IPC : quatre nombres finis, largeur et hauteur positives. */
export function isZoneRect(v: unknown): v is ZoneRect {
  if (typeof v !== 'object' || v === null) return false
  const r = v as Record<string, unknown>
  const nums = [r['x'], r['y'], r['width'], r['height']]
  return (
    nums.every((n) => typeof n === 'number' && Number.isFinite(n)) &&
    (r['width'] as number) > 0 &&
    (r['height'] as number) > 0
  )
}

/** Libellés des outils (lus à l'affichage : textes dans la langue courante). */
export const TOOL_LABELS: Record<Tool, string> = {
  get select() {
    return t('commun.outilSelection')
  },
  get arrow() {
    return t('commun.outilFleche')
  },
  get rect() {
    return t('commun.outilCadre')
  },
  get text() {
    return t('commun.outilTexte')
  },
  get num() {
    return t('commun.outilNumero')
  },
  get blur() {
    return t('commun.outilFlou')
  },
  get mark() {
    return t('commun.outilSurligner')
  },
}

/** Taille minimale d'une forme dessinée (en dessous : clic sans glisser). */
export const MIN_SHAPE_PX = 6

const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const isColor = (v: unknown): v is string => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)

/** Garde les annotations bien formées (données venant d'une fenêtre). */
export function sanitizeAnnotations(raw: unknown): Annotation[] {
  if (!Array.isArray(raw)) return []
  const out: Annotation[] = []
  for (const a of raw.slice(0, 500) as Record<string, unknown>[]) {
    if (!a || typeof a !== 'object' || typeof a['id'] !== 'string' || !isColor(a['color'])) continue
    const base = { id: a['id'].slice(0, 64), color: a['color'] }
    const k = a['kind']
    if (k === 'arrow' && [a['x1'], a['y1'], a['x2'], a['y2']].every(finite))
      out.push({ ...base, kind: k, x1: +a['x1']!, y1: +a['y1']!, x2: +a['x2']!, y2: +a['y2']! })
    else if (
      (k === 'rect' || k === 'blur' || k === 'mark') &&
      [a['x'], a['y'], a['w'], a['h']].every(finite)
    )
      out.push({ ...base, kind: k, x: +a['x']!, y: +a['y']!, w: +a['w']!, h: +a['h']! })
    else if (k === 'text' && finite(a['x']) && finite(a['y']) && typeof a['text'] === 'string')
      out.push({ ...base, kind: k, x: a['x'], y: a['y'], text: a['text'].slice(0, 500) })
    else if (k === 'num' && finite(a['x']) && finite(a['y']) && finite(a['n']))
      out.push({ ...base, kind: k, x: a['x'], y: a['y'], n: Math.round(a['n']) })
  }
  return out
}

/** Numéro suivant pour l'outil « Numéro ». */
export function nextNumber(annotations: Annotation[]): number {
  return annotations.reduce((m, a) => (a.kind === 'num' ? Math.max(m, a.n) : m), 0) + 1
}

/** Rectangle normalisé (largeur et hauteur positives) à partir de deux coins. */
export function boxFrom(x1: number, y1: number, x2: number, y2: number) {
  return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) }
}

/** Déplace une annotation. */
export function moveAnnotation<A extends Annotation>(a: A, dx: number, dy: number): A {
  if (a.kind === 'arrow')
    return { ...a, x1: a.x1 + dx, y1: a.y1 + dy, x2: a.x2 + dx, y2: a.y2 + dy }
  return { ...a, x: a.x + dx, y: a.y + dy }
}

/** Texte de la liste « Annotations » (titre et précision). */
export function describeAnnotation(a: Annotation): { title: string; detail: string } {
  switch (a.kind) {
    case 'arrow':
      return { title: t('commun.annotationFleche'), detail: t('commun.annotationFleche') }
    case 'rect':
      return { title: t('commun.annotationCadre'), detail: t('commun.annotationRectangle') }
    case 'mark':
      return { title: t('commun.annotationSurlignage'), detail: t('commun.annotationSurligneur') }
    case 'blur':
      return { title: t('commun.annotationZoneMasquee'), detail: t('commun.annotationFlouDetail') }
    case 'text':
      return {
        title: a.text.trim() || t('commun.annotationTexteVide'),
        detail: t('commun.annotationTexte'),
      }
    case 'num':
      return {
        title: t('commun.annotationNumeroTitre', { n: a.n }),
        detail: t('commun.annotationNumero'),
      }
  }
}

/** Titre par défaut : « Capture du 3 déc. 2026 à 09:41 ». */
export function captureTitle(date: Date): string {
  const day = dateFormat({ day: 'numeric', month: 'short', year: 'numeric' })
  const time = dateFormat({ hour: '2-digit', minute: '2-digit' })
  return t('commun.titreCapture', { date: day.format(date), time: time.format(date) })
}

/** Rectangle de recadrage en pixels de l'image, borné à l'image (null : image entière). */
export function cropRect(
  zone: ZoneRect | null,
  scale: number,
  imageWidth: number,
  imageHeight: number,
): { x: number; y: number; width: number; height: number } | null {
  if (!zone || zone.width < MIN_SHAPE_PX || zone.height < MIN_SHAPE_PX) return null
  const x = Math.max(0, Math.round(zone.x * scale))
  const y = Math.max(0, Math.round(zone.y * scale))
  const width = Math.min(imageWidth - x, Math.round(zone.width * scale))
  const height = Math.min(imageHeight - y, Math.round(zone.height * scale))
  return width > 0 && height > 0 ? { x, y, width, height } : null
}
