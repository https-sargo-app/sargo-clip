import { describe, expect, it } from 'vitest'
import { clampNorm, coverCrop, normalizeRect, ringFraction, toFramePx } from './composition'

const display = { x: 0, y: 0, width: 1440, height: 900 }

describe('normalizeRect', () => {
  it('rond de la bulle → fractions de l’écran filmé', () => {
    expect(normalizeRect({ x: 144, y: 450, width: 144, height: 90 }, display)).toEqual({
      x: 0.1,
      y: 0.5,
      width: 0.1,
      height: 0.1,
    })
  })

  it('second écran à droite : coordonnées relatives à cet écran', () => {
    const right = { x: 1440, y: -200, width: 1920, height: 1080 }
    expect(normalizeRect({ x: 1440 + 192, y: -200 + 540, width: 192, height: 108 }, right)).toEqual(
      { x: 0.1, y: 0.5, width: 0.1, height: 0.1 },
    )
  })

  it('à cheval sur le bord : gardée (rognée au dessin) ; hors de l’écran : absente', () => {
    expect(normalizeRect({ x: -50, y: 0, width: 100, height: 100 }, display)?.x).toBeCloseTo(
      -50 / 1440,
    )
    expect(normalizeRect({ x: 1440, y: 0, width: 100, height: 100 }, display)).toBeNull()
    expect(normalizeRect({ x: 0, y: -100, width: 100, height: 100 }, display)).toBeNull()
    expect(
      normalizeRect({ x: 0, y: 0, width: 10, height: 10 }, { ...display, width: 0 }),
    ).toBeNull()
  })
})

describe('toFramePx', () => {
  it('même position quelle que soit la définition (Retina, 720p, 4K)', () => {
    const norm = { x: 0.1, y: 0.5, width: 0.1, height: 0.1 }
    expect(toFramePx(norm, 2880, 1800)).toEqual({ x: 288, y: 900, width: 288, height: 180 })
    expect(toFramePx(norm, 1152, 720)).toEqual({ x: 115.2, y: 360, width: 115.2, height: 72 })
  })
})

describe('coverCrop', () => {
  it('caméra 16:9 dans un rond : bande centrale carrée', () => {
    expect(coverCrop(1280, 720, 200, 200)).toEqual({ x: 280, y: 0, width: 720, height: 720 })
  })
  it('caméra portrait : bande centrale horizontale', () => {
    expect(coverCrop(720, 1280, 200, 200)).toEqual({ x: 0, y: 280, width: 720, height: 720 })
  })
  it('cible paysage', () => {
    expect(coverCrop(640, 640, 320, 180)).toEqual({ x: 0, y: 140, width: 640, height: 360 })
  })
  it('dimensions nulles : rien à dessiner', () => {
    expect(coverCrop(0, 720, 200, 200).width).toBe(0)
  })
})

describe('ringFraction', () => {
  it('anneau de 4 px d’écran', () => {
    expect(ringFraction(184)).toBeCloseTo(4 / 184)
    expect(ringFraction(0)).toBe(0)
  })
})

describe('clampNorm', () => {
  it('borne la zone à l’image', () => {
    expect(clampNorm({ x: -0.1, y: 0.5, width: 0.5, height: 0.8 })).toEqual({
      x: 0,
      y: 0.5,
      width: 0.4,
      height: 0.5,
    })
    expect(clampNorm({ x: 1.2, y: 0, width: 0.5, height: 0.5 })).toBeNull()
  })
})
