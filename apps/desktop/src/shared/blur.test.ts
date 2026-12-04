import { describe, expect, it } from 'vitest'
import { blurRects, blurSummary, zonesFromWindow } from './blur'

const bounds = { x: 1920, y: 0, width: 1000, height: 500 }

describe('zones floutées', () => {
  it('fractions de l’écran enregistré, rognées à l’écran', () => {
    const zones = [
      { displayId: 2, rect: { x: 2020, y: 50, width: 200, height: 100 } },
      { displayId: 2, rect: { x: 2820, y: 450, width: 200, height: 100 } },
      { displayId: 1, rect: { x: 0, y: 0, width: 100, height: 100 } },
    ]
    const round = (r: { x: number; y: number; width: number; height: number }) =>
      Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Math.round(v * 1000) / 1000]))
    expect(blurRects(zones, 2, bounds).map(round)).toEqual([
      { x: 0.1, y: 0.1, width: 0.2, height: 0.2 },
      { x: 0.9, y: 0.9, width: 0.1, height: 0.1 },
    ])
    expect(blurRects(zones, 3, bounds)).toEqual([])
  })

  it('rectangles de la fenêtre → zones de l’écran', () => {
    expect(
      zonesFromWindow(
        [
          { x: 10.4, y: 20, width: 100, height: 50 },
          { x: 900, y: 400, width: 300, height: 300 },
          { x: 0, y: 0, width: 8, height: 100 },
        ],
        2,
        bounds,
      ),
    ).toEqual([
      { displayId: 2, rect: { x: 1930, y: 20, width: 100, height: 50 } },
      { displayId: 2, rect: { x: 2820, y: 400, width: 100, height: 100 } },
    ])
  })

  it('libellé du menu', () => {
    expect(blurSummary(0)).toBe('Aucune')
    expect(blurSummary(1)).toBe('1 zone')
    expect(blurSummary(3)).toBe('3 zones')
  })
})
