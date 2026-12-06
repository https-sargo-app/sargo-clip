import type { CSSProperties } from 'react'
import { t } from '../../../shared/i18n'
import type { CaptionPosition, CaptionPreset } from '../../../shared/transcript'

/**
 * Préréglages de l'écran 4 (SousTitres.dc.html, onglet Style). Les libellés sont lus à la
 * demande (accesseurs) : la langue n'est connue qu'au démarrage.
 */
export const PRESETS: Record<
  CaptionPreset,
  { label: string; box: CSSProperties; highlight: CSSProperties | null }
> = {
  box: {
    get label() {
      return t('composants.styleClassique')
    },
    box: {
      background: 'rgba(10,10,10,0.82)',
      color: '#FFFFFF',
      padding: '6px 12px',
      borderRadius: 6,
      fontWeight: 500,
    },
    highlight: null,
  },
  outline: {
    get label() {
      return t('composants.styleContour')
    },
    box: {
      color: '#FFFFFF',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      textShadow: '0 0 2px #000, 0 0 2px #000, 0 2px 6px rgba(0,0,0,0.6)',
    },
    highlight: null,
  },
  karaoke: {
    get label() {
      return t('composants.styleMotAMot')
    },
    box: {
      background: 'rgba(10,10,10,0.82)',
      color: '#8A8A8A',
      padding: '6px 12px',
      borderRadius: 6,
      fontWeight: 500,
    },
    highlight: { color: '#FFFFFF' },
  },
  social: {
    get label() {
      return t('composants.styleReseaux')
    },
    box: {
      color: '#FFFFFF',
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '-0.01em',
      textShadow: '0 3px 0 #000, 0 0 8px rgba(0,0,0,0.6)',
    },
    highlight: {
      background: '#FFFFFF',
      color: '#0A0A0A',
      borderRadius: 4,
      padding: '0 4px',
      textShadow: 'none',
    },
  },
  minimal: {
    get label() {
      return t('composants.styleMinimal')
    },
    box: { color: '#FFFFFF', fontWeight: 400, textShadow: '0 1px 3px rgba(0,0,0,0.9)' },
    highlight: null,
  },
  band: {
    get label() {
      return t('composants.styleBandeau')
    },
    box: {
      background: '#FFFFFF',
      color: '#0A0A0A',
      padding: '8px 16px',
      fontWeight: 500,
      width: '100%',
    },
    highlight: null,
  },
}

export const PRESET_ORDER: CaptionPreset[] = [
  'box',
  'outline',
  'karaoke',
  'social',
  'minimal',
  'band',
]

export const POSITIONS: { value: CaptionPosition; label: string }[] = [
  {
    value: 'top',
    get label() {
      return t('composants.positionHaut')
    },
  },
  {
    value: 'middle',
    get label() {
      return t('composants.positionMilieu')
    },
  },
  {
    value: 'bottom',
    get label() {
      return t('composants.positionBas')
    },
  },
]

/** Aperçu réduit d'un préréglage (vignettes de l'onglet Style). */
export function presetSample(p: CaptionPreset): CSSProperties {
  const box = { ...PRESETS[p].box }
  if (p === 'band') {
    box.textAlign = 'center'
    box.padding = '4px 8px'
  } else if (box.padding === '6px 12px') box.padding = '3px 8px'
  return { fontSize: 13, lineHeight: '18px', whiteSpace: 'nowrap', ...box }
}
