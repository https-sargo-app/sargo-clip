import { describe, expect, it } from 'vitest'
import { BUBBLE_PX } from '../shared/recorder'
import { BUBBLE_TOOLBAR, SHADOW_PAD, bubbleBounds, bubbleFace } from './layout'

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
