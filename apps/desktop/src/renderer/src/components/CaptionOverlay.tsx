import type { CSSProperties } from 'react'
import type { CaptionLine, CaptionStyle } from '../../../shared/transcript'
import { PRESETS } from './captions'

const ALIGN = { top: 'flex-start', middle: 'center', bottom: 'flex-end' } as const

/**
 * Sous-titre affiché sur l'image (lecteur, écrans 3 et 4). La taille est exprimée pour une
 * image de 960 px de large et suit la taille réelle du lecteur (plein écran compris).
 */
export function CaptionOverlay({
  line,
  timeMs,
  style,
}: {
  line: CaptionLine | null
  timeMs: number
  style: CaptionStyle
}) {
  if (!line) return null
  const preset = PRESETS[style.preset]
  const words = line.text.split(/\s+/).filter(Boolean)
  const frac = (timeMs - line.start) / Math.max(1, line.end - line.start)
  const hi = Math.min(words.length - 1, Math.floor(frac * words.length))
  const wrap: CSSProperties = {
    position: 'absolute',
    left: '6%',
    right: '6%',
    top: '6%',
    bottom: '7%',
    display: 'flex',
    justifyContent: 'center',
    textAlign: 'center',
    alignItems: ALIGN[style.position],
    pointerEvents: 'none',
  }
  const box: CSSProperties = {
    maxWidth: '100%',
    lineHeight: 1.3,
    fontSize: `calc(${style.size}px * var(--sc-caption-scale, 1))`,
    ...preset.box,
  }
  return (
    <div style={wrap} data-testid="caption">
      <div style={box}>
        {words.map((w, i) => (
          <span key={i}>
            <span style={i === hi && preset.highlight ? preset.highlight : undefined}>
              {w}
            </span>{' '}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Ligne affichée à l'instant `t` (ms). */
export function lineAt<T extends CaptionLine>(lines: T[], t: number): T | null {
  let found: T | null = null
  for (const l of lines) {
    if (l.start > t) break
    if (t <= l.end) found = l
  }
  return found
}
