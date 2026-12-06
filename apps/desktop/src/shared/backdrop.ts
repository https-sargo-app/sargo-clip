/**
 * Fond derrière une fenêtre ou une zone enregistrée (menu « … » de la barre) : la source
 * est posée au centre d'une image 16:9, avec une marge et des coins arrondis, sur un
 * dégradé, une couleur ou une image. Calculs purs, partagés par la barre et le compositeur.
 */

import type { Rect } from './composition'
import { t } from './i18n'

export type BackdropGradient = 'craie' | 'papier' | 'ardoise' | 'braise'
/** Images de fond livrées avec l'application (`renderer/src/assets/fonds`, 1920 × 1080). */
export type BackdropImage = 'trame' | 'ciel' | 'acier' | 'peche' | 'nuit'

export type BackdropFill =
  | { kind: 'none' }
  | { kind: 'gradient'; id: BackdropGradient }
  /** Image fournie avec Sargo Clip. */
  | { kind: 'preset'; id: BackdropImage }
  | { kind: 'color'; color: string }
  /** Image importée, copiée dans le profil (`fonds/`) sous ce nom. */
  | { kind: 'image'; file: string }

export interface BackdropSettings {
  fill: BackdropFill
  /** Marge autour de la source, en % de la hauteur de l'image. */
  padding: number
  /** Rayon des coins de la source, en pixels pour une image haute de 1080 px. */
  radius: number
}

export const PADDING_MAX = 20
export const RADIUS_MAX = 48

export const DEFAULT_BACKDROP: BackdropSettings = {
  fill: { kind: 'none' },
  padding: 8,
  radius: 16,
}

/** Fond de bureau du studio par défaut (décision du 4 déc. 2026). */
export const DEFAULT_STUDIO_FILL: BackdropFill = { kind: 'gradient', id: 'braise' }

/**
 * Fond en CSS (aperçus, fond de bureau du studio) ; « aucun » : gris clair. Image fournie :
 * `imageUrl` donne son adresse (fenêtres) ; sans elle, sa couleur moyenne.
 */
export function fillCss(
  fill: BackdropFill,
  none = '#E7E7E7',
  imageUrl?: (id: BackdropImage) => string,
): string {
  if (fill.kind === 'preset') {
    const tint = imageOf(fill.id).tint
    return imageUrl ? `url("${imageUrl(fill.id)}") center / cover no-repeat, ${tint}` : tint
  }
  if (fill.kind === 'gradient') {
    const g = gradientOf(fill.id)
    return `linear-gradient(135deg, ${g.from}, ${g.to})`
  }
  if (fill.kind === 'color') return fill.color
  return none
}

/** Dégradés proposés (couleurs de Sargo Clip et de sa page de téléchargement). */
export const BACKDROP_GRADIENTS: {
  value: BackdropGradient
  label: string
  from: string
  to: string
}[] = [
  {
    value: 'craie',
    get label() {
      return t('commun.fondCraie')
    },
    from: '#FFFFFF',
    to: '#D4D4D4',
  },
  {
    value: 'papier',
    get label() {
      return t('commun.fondPapier')
    },
    from: '#F4F1EA',
    to: '#D9D4C7',
  },
  {
    value: 'ardoise',
    get label() {
      return t('commun.fondArdoise')
    },
    from: '#404040',
    to: '#0A0A0A',
  },
  {
    value: 'braise',
    get label() {
      return t('commun.fondBraise')
    },
    from: '#E5352B',
    to: '#991B1B',
  },
]

/** Images fournies (pivotées au format paysage) et leur couleur moyenne (fond d'attente). */
export const BACKDROP_IMAGES: { value: BackdropImage; label: string; tint: string }[] = [
  {
    value: 'trame',
    get label() {
      return t('commun.fondTrame')
    },
    tint: '#849DB8',
  },
  {
    value: 'ciel',
    get label() {
      return t('commun.fondCiel')
    },
    tint: '#CDDFF2',
  },
  {
    value: 'acier',
    get label() {
      return t('commun.fondAcier')
    },
    tint: '#97ADBF',
  },
  {
    value: 'peche',
    get label() {
      return t('commun.fondPeche')
    },
    tint: '#EACFC1',
  },
  {
    value: 'nuit',
    get label() {
      return t('commun.fondNuit')
    },
    tint: '#20242B',
  },
]

/** Clé d'une image fournie transmise au compositeur (à la place d'un fichier du profil). */
export const PRESET_PREFIX = 'fourni:'

export function imageOf(id: BackdropImage) {
  return BACKDROP_IMAGES.find((g) => g.value === id) ?? BACKDROP_IMAGES[0]!
}

export const BACKDROP_COLORS: { value: string; label: string }[] = [
  {
    value: '#FFFFFF',
    get label() {
      return t('commun.couleurBlanc')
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

/** Nom d'une image de fond copiée dans le profil (voir `main/bubble-images.ts`). */
export const BACKDROP_FILE = /^fond-\d+\.(png|jpe?g|webp)$/

/** Format de l'image produite avec un fond. */
export const BACKDROP_RATIO = 16 / 9

const GRADIENTS = BACKDROP_GRADIENTS.map((g) => g.value)
const IMAGES = BACKDROP_IMAGES.map((g) => g.value)
const COLOR = /^#[0-9A-Fa-f]{6}$/
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null
const clamp = (n: number, max: number) => Math.min(max, Math.max(0, Math.round(n)))

export function parseBackdropFill(v: unknown): BackdropFill | null {
  if (!isObject(v)) return null
  switch (v['kind']) {
    case 'none':
      return { kind: 'none' }
    case 'gradient':
      return GRADIENTS.includes(v['id'] as BackdropGradient)
        ? { kind: 'gradient', id: v['id'] as BackdropGradient }
        : null
    case 'preset':
      return IMAGES.includes(v['id'] as BackdropImage)
        ? { kind: 'preset', id: v['id'] as BackdropImage }
        : null
    case 'color':
      return typeof v['color'] === 'string' && COLOR.test(v['color'])
        ? { kind: 'color', color: v['color'].toUpperCase() }
        : null
    case 'image':
      return typeof v['file'] === 'string' && BACKDROP_FILE.test(v['file'])
        ? { kind: 'image', file: v['file'] }
        : null
    default:
      return null
  }
}

/** Garde les champs valides de `raw`, les autres prennent leur valeur de `base`. */
export function mergeBackdrop(base: BackdropSettings, raw: unknown): BackdropSettings {
  if (!isObject(raw)) return { ...base }
  const out = { ...base }
  const fill = parseBackdropFill(raw['fill'])
  if (fill) out.fill = fill
  if (typeof raw['padding'] === 'number' && Number.isFinite(raw['padding']))
    out.padding = clamp(raw['padding'], PADDING_MAX)
  if (typeof raw['radius'] === 'number' && Number.isFinite(raw['radius']))
    out.radius = clamp(raw['radius'], RADIUS_MAX)
  return out
}

export function gradientOf(id: BackdropGradient) {
  return BACKDROP_GRADIENTS.find((g) => g.value === id) ?? BACKDROP_GRADIENTS[0]!
}

const even = (n: number) => Math.max(2, Math.round(n / 2) * 2)

/**
 * Image 16:9 qui contient la source (`srcW`×`srcH`) à sa taille, plus la marge, sans
 * dépasser `maxHeight` ; `content` : place de la source, centrée, sans déformation.
 */
export function backdropFrame(
  srcW: number,
  srcH: number,
  padding: number,
  maxHeight: number,
): { width: number; height: number; content: Rect } {
  const p = Math.min(PADDING_MAX, Math.max(0, padding)) / 100
  const w = Math.max(1, srcW)
  const h = Math.max(1, srcH)
  // Hauteur telle que la source tienne entière, marge comprise, sans être réduite.
  const needed = Math.max(h / (1 - 2 * p), w / (BACKDROP_RATIO - 2 * p))
  const height = even(Math.min(maxHeight, needed))
  const width = even(height * BACKDROP_RATIO)
  return { width, height, content: fitContent(width, height, w, h, padding) }
}

/** Place de la source (`srcW`×`srcH`) dans une image `width`×`height` : centrée, marge comprise. */
export function fitContent(
  width: number,
  height: number,
  srcW: number,
  srcH: number,
  padding: number,
): Rect {
  const pad = (Math.min(PADDING_MAX, Math.max(0, padding)) / 100) * height
  const w = Math.max(1, srcW)
  const h = Math.max(1, srcH)
  const scale = Math.max(0, Math.min((width - pad * 2) / w, (height - pad * 2) / h))
  const cw = w * scale
  const ch = h * scale
  return { x: (width - cw) / 2, y: (height - ch) / 2, width: cw, height: ch }
}
