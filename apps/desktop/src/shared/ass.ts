import { upperText } from './i18n'
import { wrapCaption, type CaptionLine, type CaptionStyle } from './transcript'

/**
 * Lot 9 — sous-titres incrustés à l'export : fichier ASS rendu par ffmpeg (libass), avec la
 * police Inter embarquée et le style choisi à l'écran 4 (préréglage, position, taille).
 * Les familles « Inter », « Inter Medium » et « Inter ExtraBold » sont les fichiers de
 * `resources/polices` (une famille par graisse).
 */

/** Couleur ASS (&HAABBGGRR) ; `opacity` de 0 à 1. */
export function assColor(hex: string, opacity = 1): string {
  const h = hex.replace('#', '')
  const [r, g, b] = [h.slice(0, 2), h.slice(2, 4), h.slice(4, 6)]
  const a = Math.round((1 - opacity) * 255)
    .toString(16)
    .padStart(2, '0')
  return `&H${a}${b}${g}${r}`.toUpperCase()
}

/** Instant ASS « h:mm:ss.cc ». */
export function assTime(ms: number): string {
  const cs = Math.max(0, Math.round(ms / 10))
  const h = Math.floor(cs / 360_000)
  const m = Math.floor((cs % 360_000) / 6000)
  const s = Math.floor((cs % 6000) / 100)
  const c = cs % 100
  const p = (n: number) => String(n).padStart(2, '0')
  return `${h}:${p(m)}:${p(s)}.${p(c)}`
}

/** Texte sans balises ASS (accolades et barres obliques inverses neutralisées). */
const clean = (t: string) => t.replace(/[{}]/g, '').replace(/\\/g, '∖')

interface Look {
  font: string
  color: string
  /** Contour (BorderStyle 1) ou boîte opaque (BorderStyle 3). */
  border: 1 | 3
  /** Couleur du contour ou de la boîte. */
  edge: string
  /** Épaisseur du contour, ou marge de la boîte (px à 540 px de haut). */
  edgeSize: number
  shadow: number
  shadowColor: string
  upper?: boolean
  /** Mot prononcé mis en avant (préréglages « Mot à mot » et « Réseaux »). */
  highlight?: string
}

/** Préréglages de l'écran 4 (renderer/src/components/captions.ts) traduits pour libass. */
const LOOKS: Record<CaptionStyle['preset'], Look> = {
  box: {
    font: 'Inter Medium',
    color: assColor('#FFFFFF'),
    border: 3,
    edge: assColor('#0A0A0A', 0.82),
    edgeSize: 4,
    shadow: 0,
    shadowColor: assColor('#000000', 0),
  },
  outline: {
    font: 'Inter ExtraBold',
    color: assColor('#FFFFFF'),
    border: 1,
    edge: assColor('#000000'),
    edgeSize: 1.2,
    shadow: 1.2,
    shadowColor: assColor('#000000', 0.6),
  },
  karaoke: {
    font: 'Inter Medium',
    color: assColor('#8A8A8A'),
    border: 3,
    edge: assColor('#0A0A0A', 0.82),
    edgeSize: 4,
    shadow: 0,
    shadowColor: assColor('#000000', 0),
    highlight: `{\\c${assColor('#FFFFFF')}}`,
  },
  social: {
    font: 'Inter ExtraBold',
    color: assColor('#FFFFFF'),
    border: 1,
    edge: assColor('#000000'),
    edgeSize: 1,
    shadow: 1.6,
    shadowColor: assColor('#000000'),
    upper: true,
    highlight: `{\\c${assColor('#0A0A0A')}\\3c${assColor('#FFFFFF')}\\bord4\\shad0}`,
  },
  minimal: {
    font: 'Inter',
    color: assColor('#FFFFFF'),
    border: 1,
    edge: assColor('#000000', 0.5),
    edgeSize: 0.5,
    shadow: 0.8,
    shadowColor: assColor('#000000', 0.9),
  },
  band: {
    font: 'Inter Medium',
    color: assColor('#0A0A0A'),
    border: 3,
    edge: assColor('#FFFFFF'),
    edgeSize: 5,
    shadow: 0,
    shadowColor: assColor('#000000', 0),
  },
}

const ALIGNMENT = { bottom: 2, middle: 5, top: 8 } as const

/**
 * Fichier ASS pour une image de `width` × `height`. Taille du texte : celle de l'écran 4
 * (exprimée pour un lecteur de 960 × 540), proportionnelle à la hauteur de l'image.
 */
export function toAss(
  lines: readonly CaptionLine[],
  style: CaptionStyle,
  width: number,
  height: number,
): string {
  const look = LOOKS[style.preset]
  const k = height / 540
  const r = (n: number) => Math.round(n * 10) / 10
  const marginH = Math.round(width * 0.06)
  const marginV = Math.round(height * (style.position === 'top' ? 0.06 : 0.07))
  const styleLine = [
    'Default',
    look.font,
    r(style.size * k),
    look.color,
    look.color,
    look.edge,
    look.shadowColor,
    0,
    0,
    0,
    0,
    100,
    100,
    0,
    0,
    look.border,
    r(look.edgeSize * k),
    r(look.shadow * k),
    ALIGNMENT[style.position],
    marginH,
    marginH,
    marginV,
    1,
  ].join(',')

  const events: string[] = []
  const sorted = [...lines].sort((a, b) => a.start - b.start)
  for (const l of sorted) {
    const raw = clean(l.text.replace(/\s+/g, ' ').trim())
    if (!raw) continue
    const text = look.upper ? upperText(raw) : raw
    const end = Math.max(l.end, l.start + 100)
    const rows = wrapCaption(text, style.maxChars)
    if (!look.highlight) {
      events.push(dialogue(l.start, end, rows.join('\\N')))
      continue
    }
    // Mot à mot : comme le lecteur, la durée de la ligne est partagée entre ses mots.
    const words = rows.map((row) => row.split(' '))
    const count = words.reduce((n, w) => n + w.length, 0)
    const step = (end - l.start) / count
    for (let i = 0; i < count; i++) {
      let n = 0
      const body = words
        .map((row) => row.map((w) => (n++ === i ? `${look.highlight}${w}{\\r}` : w)).join(' '))
        .join('\\N')
      events.push(dialogue(l.start + i * step, l.start + (i + 1) * step, body))
    }
  }

  return [
    '[Script Info]',
    'ScriptType: v4.00+',
    `PlayResX: ${width}`,
    `PlayResY: ${height}`,
    'WrapStyle: 0',
    'ScaledBorderAndShadow: yes',
    '',
    '[V4+ Styles]',
    'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    `Style: ${styleLine}`,
    '',
    '[Events]',
    'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
    ...events,
    '',
  ].join('\n')
}

function dialogue(start: number, end: number, text: string): string {
  return `Dialogue: 0,${assTime(start)},${assTime(end)},Default,,0,0,0,,${text}`
}
