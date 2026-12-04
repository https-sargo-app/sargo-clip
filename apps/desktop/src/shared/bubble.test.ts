import { describe, expect, it } from 'vitest'
import {
  BUBBLE_MAX,
  BUBBLE_MIN,
  DEFAULT_BUBBLE,
  clampBubbleSize,
  faceSize,
  mergeBubble,
  shapeRadius,
} from './bubble'
import { DEFAULT_SETTINGS, mergeSettings } from './settings'

describe('réglages de la bulle', () => {
  it('taille bornée et arrondie au pas du curseur', () => {
    expect(clampBubbleSize(10)).toBe(BUBBLE_MIN)
    expect(clampBubbleSize(9999)).toBe(BUBBLE_MAX)
    expect(clampBubbleSize(201)).toBe(200)
    expect(clampBubbleSize(Number.NaN)).toBe(DEFAULT_BUBBLE.size)
  })

  it('garde les champs valides, ignore les autres', () => {
    const next = mergeBubble(DEFAULT_BUBBLE, {
      size: 300,
      shape: 'portrait',
      filter: 'sepia',
      background: { kind: 'color', color: '#ff0000' },
    })
    expect(next).toEqual({
      size: 300,
      shape: 'portrait',
      filter: 'none',
      background: { kind: 'color', color: '#FF0000' },
    })
    expect(mergeBubble(next, { background: { kind: 'image', file: '../secret.png' } })).toEqual(
      next,
    )
    expect(
      mergeBubble(next, { background: { kind: 'blur', strength: 'light' } }).background,
    ).toEqual({ kind: 'blur', strength: 'light' })
  })

  it('anciens réglages sans bulle : valeurs par défaut', () => {
    expect(mergeSettings(DEFAULT_SETTINGS, { mirrorCamera: true }).bubble).toEqual(DEFAULT_BUBBLE)
    const patched = mergeSettings(DEFAULT_SETTINGS, { bubble: { size: 240 } })
    expect(patched.bubble).toEqual({ ...DEFAULT_BUBBLE, size: 240 })
  })

  it('formes : même surface, 16:9 ou 9:16, dimensions paires', () => {
    expect(faceSize('circle', 184)).toEqual({ width: 184, height: 184 })
    expect(faceSize('landscape', 180)).toEqual({ width: 240, height: 136 })
    expect(faceSize('portrait', 180)).toEqual({ width: 136, height: 240 })
    expect(shapeRadius('circle', 100, 100)).toBe(50)
    expect(shapeRadius('rounded', 100, 100)).toBe(22)
  })
})
