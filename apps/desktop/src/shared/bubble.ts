/**
 * Bulle caméra : taille, forme, filtre et fond (Réglages de la bulle), calculs purs.
 * Partagé par le processus principal (fenêtre et position de la bulle), la bulle
 * (aperçu) et le compositeur (vidéo) : l'aperçu et la vidéo ont la même géométrie.
 */

import { t } from './i18n'

export type BubbleShape = 'circle' | 'rounded' | 'landscape' | 'portrait'
export type BubbleFilter = 'none' | 'bright' | 'warm' | 'cool' | 'mono'
export type BlurStrength = 'light' | 'strong'

export type BubbleBackground =
  | { kind: 'none' }
  | { kind: 'blur'; strength: BlurStrength }
  | { kind: 'color'; color: string }
  /** Image importée, copiée dans le profil (`fonds/`) sous ce nom. */
  | { kind: 'image'; file: string }

export interface BubbleSettings {
  /** Taille de la bulle en pixels d'écran (côté d'une bulle ronde ou carrée). */
  size: number
  shape: BubbleShape
  filter: BubbleFilter
  background: BubbleBackground
}

export const BUBBLE_MIN = 96
export const BUBBLE_MAX = 480
export const BUBBLE_STEP = 4

export const DEFAULT_BUBBLE: BubbleSettings = {
  size: 184,
  shape: 'circle',
  filter: 'none',
  background: { kind: 'none' },
}

export const BUBBLE_SHAPES: { value: BubbleShape; label: string }[] = [
  {
    value: 'circle',
    get label() {
      return t('commun.formeRond')
    },
  },
  {
    value: 'rounded',
    get label() {
      return t('commun.formeCarre')
    },
  },
  {
    value: 'landscape',
    get label() {
      return t('commun.formePaysage')
    },
  },
  {
    value: 'portrait',
    get label() {
      return t('commun.formePortrait')
    },
  },
]

/**
 * Filtres de couleur : filtre CSS (`ctx.filter`) puis voile coloré en lumière douce
 * (un filtre CSS ne sait pas refroidir une image sans changer la teinte de la peau).
 */
export const BUBBLE_FILTERS: {
  value: BubbleFilter
  label: string
  css: string
  tint: string | null
}[] = [
  {
    value: 'none',
    get label() {
      return t('commun.filtreAucun')
    },
    css: 'none',
    tint: null,
  },
  {
    value: 'bright',
    get label() {
      return t('commun.filtreLumineux')
    },
    css: 'brightness(1.12) contrast(1.05) saturate(1.1)',
    tint: null,
  },
  {
    value: 'warm',
    get label() {
      return t('commun.filtreChaud')
    },
    css: 'saturate(1.08)',
    tint: 'rgba(255, 138, 40, 0.28)',
  },
  {
    value: 'cool',
    get label() {
      return t('commun.filtreFroid')
    },
    css: 'saturate(0.94)',
    tint: 'rgba(40, 120, 255, 0.26)',
  },
  {
    value: 'mono',
    get label() {
      return t('commun.filtreNoirEtBlanc')
    },
    css: 'grayscale(1) contrast(1.08)',
    tint: null,
  },
]

/** Couleurs de fond proposées (une couleur libre reste possible). */
export const BUBBLE_COLORS: { value: string; label: string }[] = [
  {
    value: '#F5F5F5',
    get label() {
      return t('commun.couleurGrisClair')
    },
  },
  {
    value: '#E7E7E7',
    get label() {
      return t('commun.couleurGris')
    },
  },
  {
    value: '#0A0A0A',
    get label() {
      return t('commun.couleurNoir')
    },
  },
]

/** Flou du fond, en pixels pour une bulle de 184 px (taille par défaut). */
export const BLUR_PX: Record<BlurStrength, number> = { light: 6, strong: 16 }

const SHAPES = BUBBLE_SHAPES.map((s) => s.value)
const FILTERS = BUBBLE_FILTERS.map((f) => f.value)
const COLOR = /^#[0-9A-Fa-f]{6}$/
/** Nom d'une image de fond copiée dans le profil (voir `main/bubble-images.ts`). */
export const BACKGROUND_FILE = /^bulle-\d+\.(png|jpe?g|webp)$/

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

export function clampBubbleSize(px: number): number {
  if (!Number.isFinite(px)) return DEFAULT_BUBBLE.size
  const stepped = Math.round(px / BUBBLE_STEP) * BUBBLE_STEP
  return Math.min(BUBBLE_MAX, Math.max(BUBBLE_MIN, stepped))
}

export function parseBackground(v: unknown): BubbleBackground | null {
  if (!isObject(v)) return null
  switch (v['kind']) {
    case 'none':
      return { kind: 'none' }
    case 'blur':
      return v['strength'] === 'light' || v['strength'] === 'strong'
        ? { kind: 'blur', strength: v['strength'] }
        : null
    case 'color':
      return typeof v['color'] === 'string' && COLOR.test(v['color'])
        ? { kind: 'color', color: v['color'].toUpperCase() }
        : null
    case 'image':
      return typeof v['file'] === 'string' && BACKGROUND_FILE.test(v['file'])
        ? { kind: 'image', file: v['file'] }
        : null
    default:
      return null
  }
}

/** Garde les champs valides de `raw`, les autres prennent leur valeur de `base`. */
export function mergeBubble(base: BubbleSettings, raw: unknown): BubbleSettings {
  if (!isObject(raw)) return { ...base }
  const out = { ...base }
  if (typeof raw['size'] === 'number') out.size = clampBubbleSize(raw['size'])
  if (SHAPES.includes(raw['shape'] as BubbleShape)) out.shape = raw['shape'] as BubbleShape
  if (FILTERS.includes(raw['filter'] as BubbleFilter)) out.filter = raw['filter'] as BubbleFilter
  const background = parseBackground(raw['background'])
  if (background) out.background = background
  return out
}

/**
 * Dimensions du visage de la bulle (sans l'anneau blanc), en pixels d'écran. Paysage et
 * portrait (16:9, 9:16) ont la même surface qu'une bulle carrée de la même taille.
 */
export function faceSize(shape: BubbleShape, size: number): { width: number; height: number } {
  const even = (n: number) => Math.round(n / 2) * 2
  if (shape === 'landscape') return { width: even((size * 4) / 3), height: even((size * 3) / 4) }
  if (shape === 'portrait') return { width: even((size * 3) / 4), height: even((size * 4) / 3) }
  return { width: size, height: size }
}

/** Rayon des coins de la bulle (un rond : la moitié du côté). */
export function shapeRadius(shape: BubbleShape, width: number, height: number): number {
  const side = Math.min(width, height)
  if (shape === 'circle') return side / 2
  if (shape === 'rounded') return side * 0.22
  return side * 0.14
}

/** Le fond demande de détourer la personne (segmentation). */
export function needsSegmentation(background: BubbleBackground): boolean {
  return background.kind !== 'none'
}

export function filterOf(value: BubbleFilter) {
  return BUBBLE_FILTERS.find((f) => f.value === value) ?? BUBBLE_FILTERS[0]!
}
