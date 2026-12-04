import { describe, expect, it } from 'vitest'
import { BUBBLE_PX } from '../shared/recorder'
import {
  BUBBLE_TOOLBAR,
  SHADOW_PAD,
  barBounds,
  bubbleBounds,
  bubbleFace,
  defaultBarAnchor,
} from './layout'

describe('bubbleFace', () => {
  it.each(['S', 'M', 'L'] as const)('taille %s : rond carré au bas de la fenêtre', (size) => {
    const px = BUBBLE_PX[size]
    const work = { x: 0, y: 25, width: 1440, height: 875 }
    const bounds = bubbleBounds(work, px)
    const face = bubbleFace(bounds)
    expect(face).toEqual({
      x: bounds.x + SHADOW_PAD,
      y: bounds.y + SHADOW_PAD + BUBBLE_TOOLBAR,
      width: px,
      height: px,
    })
    // Marge de 24 px avec le bas et la gauche de la zone de travail (écran 2).
    expect(face.x).toBe(24)
    expect(face.y + face.height).toBe(work.y + work.height - 24)
  })
})

describe('barre de lancement', () => {
  const area = { x: 0, y: 25, width: 1440, height: 800 }
  it('centrée en bas, à 32 px du bord, grandit vers le haut', () => {
    const anchor = defaultBarAnchor(area)
    expect(anchor).toEqual({ centerX: 720, bottom: 825 - 32 + SHADOW_PAD })
    const bar = barBounds(anchor, 600, 104, area)
    expect(bar).toEqual({ x: 420, y: 817 - 104, width: 600, height: 104 })
    const open = barBounds(anchor, 600, 404, area)
    expect(open.y + open.height).toBe(bar.y + bar.height)
  })
  it('déplacée hors de l’écran : ramenée dans l’écran', () => {
    const bar = barBounds({ centerX: 1500, bottom: 2000 }, 600, 104, area)
    expect(bar.x).toBe(1440 + SHADOW_PAD - 600)
    expect(bar.y + bar.height).toBe(825 + SHADOW_PAD)
  })
})
