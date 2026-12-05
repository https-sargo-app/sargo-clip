import { describe, expect, it } from 'vitest'
import { faceSize, type BubbleShape } from '../shared/bubble'
import {
  EDGE,
  BUBBLE_TOOLBAR,
  BUBBLE_TOOLBAR_WIDTH,
  SHADOW_PAD,
  barBounds,
  bubbleBounds,
  bubbleFace,
  bubbleFitBounds,
  cameraStageBounds,
  sameRect,
  windowMarkBounds,
  WINDOW_MARK_PAD,
  WINDOW_MARK_TOP,
  CAMERA_STAGE_TOP,
  CAMERA_STAGE_BOTTOM,
  defaultBarAnchor,
  notesBounds,
} from './layout'

describe('fenêtre de la bulle', () => {
  const work = { x: 0, y: 25, width: 1440, height: 875 }
  it.each([
    ['circle', 96],
    ['circle', 184],
    ['rounded', 480],
    ['landscape', 240],
    ['portrait', 240],
  ] as [BubbleShape, number][])(
    '%s %i px : visage à 24 px de la gauche, centré en hauteur avec son panneau',
    (shape, size) => {
      const face = faceSize(shape, size)
      const bounds = bubbleBounds(work, face)
      expect(bounds.width).toBe(Math.max(face.width, BUBBLE_TOOLBAR_WIDTH) + SHADOW_PAD * 2)
      const placed = bubbleFace(bounds, face)
      expect(placed.width).toBe(face.width)
      expect(placed.x).toBeCloseTo(24, 0)
      const block = face.height + BUBBLE_TOOLBAR
      expect(
        Math.abs(placed.y - (work.y + Math.max(24, (work.height - block) / 2))),
      ).toBeLessThanOrEqual(1)
    },
  )

  it('agrandie (panneau ouvert) : le visage ne bouge pas', () => {
    const face = faceSize('circle', 184)
    const bounds = bubbleBounds({ x: 400, y: 0, width: 1000, height: 900 }, face)
    const before = bubbleFace(bounds, face)
    const open = bubbleFitBounds(bounds, { width: bounds.width + 120, height: bounds.height + 300 })
    expect(bubbleFace(open, face)).toEqual(before)
  })

  it('agrandie près du bord : reste dans l’écran', () => {
    const area = { x: 0, y: 0, width: 1000, height: 800 }
    const bounds = { x: -12, y: 300, width: 256, height: 326 }
    const wide = bubbleFitBounds(bounds, { width: 368, height: 600 }, area)
    expect(wide.x).toBe(EDGE - SHADOW_PAD)
    expect(wide.y + wide.height).toBe(800 - EDGE + SHADOW_PAD)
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

describe('fenêtre des notes', () => {
  it('en haut à droite de l’écran, bornée à l’espace disponible', () => {
    expect(notesBounds({ x: 0, y: 25, width: 1440, height: 875 })).toEqual({
      x: 1036,
      y: 49,
      width: 380,
      height: 460,
    })
    expect(notesBounds({ x: 100, y: 0, width: 300, height: 400 })).toEqual({
      x: 124,
      y: 24,
      width: 252,
      height: 352,
    })
  })
})

describe('aperçu du mode Caméra seule', () => {
  it('image 16:9 à la moitié de l’écran, centrée, au-dessus de la barre', () => {
    const area = { x: 0, y: 25, width: 1440, height: 875 }
    const b = cameraStageBounds(area)
    const video = { width: b.width - SHADOW_PAD * 2, height: 0 }
    video.height = b.height - SHADOW_PAD * 2 - CAMERA_STAGE_TOP - CAMERA_STAGE_BOTTOM
    expect(video).toEqual({ width: 720, height: 405 })
    expect(b.x + b.width / 2).toBe(720)
    // La barre (en bas, environ 136 px) reste libre.
    expect(b.y + b.height - SHADOW_PAD).toBeLessThanOrEqual(area.y + area.height - 136)
    expect(b.y + SHADOW_PAD).toBeGreaterThanOrEqual(area.y + EDGE)
  })

  it('960 px de large au plus, même sur un grand écran', () => {
    const b = cameraStageBounds({ x: -2560, y: 0, width: 2560, height: 1415 })
    expect(b.width - SHADOW_PAD * 2).toBe(960)
    expect(b.x).toBe(-2560 + 800 - SHADOW_PAD)
  })
})

describe('repère de la fenêtre choisie', () => {
  it('contour autour de la fenêtre, marge en haut pour son nom', () => {
    const win = { x: 300, y: 120, width: 800, height: 500 }
    const b = windowMarkBounds(win)
    expect(b).toEqual({ x: 292, y: 98, width: 816, height: 530 })
    expect(win.x - b.x).toBe(WINDOW_MARK_PAD)
    expect(win.y - b.y).toBe(WINDOW_MARK_TOP)
    expect(b.y + b.height - (win.y + win.height)).toBe(WINDOW_MARK_PAD)
  })

  it('cadres égaux ou non', () => {
    const a = { x: 1, y: 2, width: 3, height: 4 }
    expect(sameRect(a, { ...a })).toBe(true)
    expect(sameRect(a, { ...a, width: 5 })).toBe(false)
  })
})
