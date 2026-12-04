import { describe, expect, it } from 'vitest'
import {
  autoZooms,
  clampCenter,
  nearestScale,
  normalizeZooms,
  scaleLabel,
  toVideoPoint,
  zoomAt,
  zoomExpr,
  type Zoom,
} from './zoom'

const zoom = (start: number, end: number, x = 0.5, y = 0.5, scale = 1.5): Zoom => ({
  id: 'z',
  start,
  end,
  x,
  y,
  scale,
})

describe('zooms sur les clics', () => {
  it('regroupe les clics proches, un zoom par groupe', () => {
    const list = autoZooms(
      [
        { t: 2000, x: 0.2, y: 0.3 },
        { t: 2800, x: 0.3, y: 0.3 },
        { t: 9000, x: 0.9, y: 0.95 },
      ],
      12_000,
    )
    expect(list).toHaveLength(2)
    expect(list[0]).toMatchObject({ id: 'z1', start: 1500, end: 4300, scale: 1.5 })
    expect(list[0]!.x).toBeCloseTo(1 / 3)
    expect(list[0]!.y).toBeCloseTo(1 / 3)
    // Près du bord : le cadre reste dans l'image.
    expect(list[1]).toMatchObject({ start: 8500, end: 10_500 })
    expect(list[1]!.x).toBeCloseTo(2 / 3)
    expect(list[1]!.y).toBeCloseTo(2 / 3)
  })

  it('fusionne les zooms qui se chevauchent, borne à la vidéo', () => {
    const list = autoZooms(
      [
        { t: 300, x: 0.5, y: 0.5 },
        { t: 2300, x: 0.5, y: 0.5 },
        { t: 50_000, x: 0.5, y: 0.5 },
      ],
      3000,
    )
    expect(list).toEqual([{ id: 'z1', start: 0, end: 3000, x: 0.5, y: 0.5, scale: 1.5 }])
    expect(autoZooms([], 3000)).toEqual([])
  })

  it('courbe : montée, palier, descente', () => {
    const z = zoom(1000, 3000, 0.6, 0.4, 2)
    expect(zoomAt([z], 500)).toEqual({ scale: 1, x: 0.5, y: 0.5 })
    expect(zoomAt([z], 1200).scale).toBeCloseTo(1.5)
    const hold = zoomAt([z], 2000)
    expect(hold.scale).toBe(2)
    expect(hold.x).toBeCloseTo(0.6)
    expect(hold.y).toBeCloseTo(0.4)
    expect(zoomAt([z], 3000).scale).toBe(1)
  })

  it('niveaux, centre borné, coordonnées de la vidéo', () => {
    expect(nearestScale(1.7)).toBe(1.5)
    expect(nearestScale(9)).toBe(2)
    expect(scaleLabel(1.25)).toBe('×1,25')
    expect(clampCenter(0, 1, 2)).toEqual({ x: 0.25, y: 0.75 })
    expect(toVideoPoint({ x: 0.5, y: 0.5 }, null)).toEqual({ x: 0.5, y: 0.5 })
    expect(toVideoPoint({ x: 0, y: 1 }, { x: 0.1, y: 0.2, width: 0.8, height: 0.6 })).toEqual({
      x: 0.1,
      y: 0.8,
    })
  })

  it('normalise : tri, sans chevauchement, bornes', () => {
    const list = normalizeZooms(
      [zoom(5000, 9000, 0, 0, 1.4), zoom(1000, 6000), zoom(20_000, 30_000)],
      10_000,
    )
    expect(list.map((z) => [z.start, z.end, z.scale])).toEqual([
      [1000, 6000, 1.5],
      [6000, 9000, 1.5],
    ])
    expect(list[1]).toMatchObject({ x: 1 / 3, y: 1 / 3 })
  })

  it('expressions ffmpeg en temps source', () => {
    expect(zoomExpr([])).toEqual({ z: '1', x: '0', y: '0' })
    const e = zoomExpr([zoom(1000, 3000, 0.6, 0.4, 2)])
    expect(e.z).toBe('1+(1-cos(PI*min(clip((it-1)/0.4\\,0\\,1)\\,clip((3-it)/0.4\\,0\\,1))))/2*1')
    expect(e.x).toContain('iw*(0.5+')
    expect(e.x).toContain('*0.1-0.5/zoom)')
    expect(e.y).toContain('*-0.1-0.5/zoom)')
  })
})
