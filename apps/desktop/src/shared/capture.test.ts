import { describe, expect, it } from 'vitest'
import {
  boxFrom,
  captureTitle,
  cropRect,
  describeAnnotation,
  moveAnnotation,
  nextNumber,
  sanitizeAnnotations,
  type Annotation,
} from './capture'

describe('captures annotées', () => {
  it('ne garde que les annotations bien formées', () => {
    const out = sanitizeAnnotations([
      { id: 'a', kind: 'arrow', color: '#DC2626', x1: 0, y1: 0, x2: 10, y2: 10 },
      { id: 'b', kind: 'rect', color: 'red', x: 0, y: 0, w: 1, h: 1 },
      { id: 'c', kind: 'blur', color: '#0A0A0A', x: 1, y: 2, w: 3, h: 4 },
      { id: 'd', kind: 'text', color: '#2563EB', x: 5, y: 5, text: 'Relancer' },
      { id: 'e', kind: 'num', color: '#CA8A04', x: 5, y: 5, n: 2.4 },
      { id: 'f', kind: 'script', color: '#CA8A04' },
      { id: 'g', kind: 'rect', color: '#CA8A04', x: Infinity, y: 0, w: 1, h: 1 },
      null,
    ])
    expect(out.map((a) => a.id)).toEqual(['a', 'c', 'd', 'e'])
    expect(out[3]).toMatchObject({ n: 2 })
    expect(sanitizeAnnotations('x')).toEqual([])
  })

  it('numéros, rectangles, déplacement, libellés', () => {
    const list: Annotation[] = [
      { id: 'a', kind: 'num', color: '#DC2626', x: 0, y: 0, n: 1 },
      { id: 'b', kind: 'num', color: '#DC2626', x: 0, y: 0, n: 4 },
    ]
    expect(nextNumber(list)).toBe(5)
    expect(nextNumber([])).toBe(1)
    expect(boxFrom(10, 20, 4, 2)).toEqual({ x: 4, y: 2, w: 6, h: 18 })
    expect(
      moveAnnotation(
        { id: 'c', kind: 'arrow', color: '#DC2626', x1: 0, y1: 0, x2: 5, y2: 5 },
        2,
        3,
      ),
    ).toMatchObject({ x1: 2, y1: 3, x2: 7, y2: 8 })
    expect(describeAnnotation(list[1]!).title).toBe('Numéro 4')
    expect(
      describeAnnotation({ id: 'd', kind: 'text', color: '#DC2626', x: 0, y: 0, text: ' ' }).title,
    ).toBe('Texte vide')
    expect(captureTitle(new Date(2026, 11, 3, 9, 41))).toBe('Capture du 3 déc. 2026 à 09:41')
  })

  it('recadrage : pixels de la fenêtre → pixels de l’image, borné', () => {
    expect(cropRect({ x: 10, y: 20, width: 100, height: 50 }, 2, 2880, 1800)).toEqual({
      x: 20,
      y: 40,
      width: 200,
      height: 100,
    })
    expect(cropRect({ x: 1400, y: 0, width: 100, height: 50 }, 2, 2880, 1800)).toEqual({
      x: 2800,
      y: 0,
      width: 80,
      height: 100,
    })
    expect(cropRect(null, 2, 2880, 1800)).toBeNull()
    expect(cropRect({ x: 0, y: 0, width: 3, height: 50 }, 2, 2880, 1800)).toBeNull()
  })
})
