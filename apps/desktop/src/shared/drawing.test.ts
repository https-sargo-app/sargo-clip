import { describe, expect, it } from 'vitest'
import {
  arrowHead,
  distanceToSegment,
  erase,
  hitsStroke,
  normalizeStrokes,
  parseDrawPatch,
  parseStrokes,
  type Stroke,
} from './drawing'

const line: Stroke = {
  tool: 'pen',
  color: '#DC2626',
  points: [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
  ],
}

describe('dessin à l’écran', () => {
  it('pointe de flèche symétrique, derrière la pointe', () => {
    const [a, b] = arrowHead({ x: 0, y: 0 }, { x: 100, y: 0 }, 10)
    expect(a.x).toBeLessThan(100)
    expect(b.x).toBeCloseTo(a.x)
    expect(a.y).toBeCloseTo(-b.y)
    expect(Math.hypot(100 - a.x, a.y)).toBeCloseTo(10)
  })

  it('distance à un segment', () => {
    expect(distanceToSegment({ x: 50, y: 5 }, { x: 0, y: 0 }, { x: 100, y: 0 })).toBe(5)
    expect(distanceToSegment({ x: 110, y: 0 }, { x: 0, y: 0 }, { x: 100, y: 0 })).toBe(10)
    expect(distanceToSegment({ x: 3, y: 4 }, { x: 0, y: 0 }, { x: 0, y: 0 })).toBe(5)
  })

  it('la gomme retire les tracés touchés', () => {
    expect(hitsStroke(line, { x: 40, y: 8 })).toBe(true)
    expect(hitsStroke(line, { x: 40, y: 30 })).toBe(false)
    const dot: Stroke = { ...line, points: [{ x: 200, y: 200 }] }
    expect(erase([line, dot], { x: 205, y: 200 })).toEqual([line])
  })

  it('ne garde que les outils et couleurs connus', () => {
    expect(parseDrawPatch({ tool: 'arrow', color: '#0A0A0A' })).toEqual({
      tool: 'arrow',
      color: '#0A0A0A',
    })
    expect(parseDrawPatch({ tool: 'laser', color: 'red' })).toEqual({})
    expect(parseDrawPatch(null)).toEqual({})
  })
})

describe('tracés transmis au compositeur', () => {
  it('ne garde que les tracés valides', () => {
    expect(
      parseStrokes([
        line,
        { tool: 'laser', color: '#DC2626', points: [{ x: 1, y: 1 }] },
        { tool: 'pen', color: 'pink', points: [{ x: 1, y: 1 }] },
        { tool: 'pen', color: '#0A0A0A', points: [{ x: NaN, y: 1 }] },
        null,
      ]),
    ).toEqual([line])
    expect(parseStrokes('x')).toEqual([])
  })

  it('en fractions de la fenêtre, épaisseur en fraction de sa hauteur', () => {
    expect(normalizeStrokes([line], 200, 100)).toEqual({
      strokes: [
        {
          ...line,
          points: [
            { x: 0, y: 0 },
            { x: 0.5, y: 0 },
          ],
        },
      ],
      width: 0.04,
    })
    expect(normalizeStrokes([], 200, 100)).toBeNull()
  })
})
