import { describe, expect, it } from 'vitest'
import { assColor, assTime, toAss } from './ass'
import { DEFAULT_STYLE, type CaptionLine } from './transcript'

const line = (start: number, end: number, text: string): CaptionLine => ({
  id: `l${start}`,
  start,
  end,
  text,
})

describe('sous-titres ASS (export incrusté)', () => {
  it('couleurs et instants au format ASS', () => {
    expect(assColor('#0A0A0A')).toBe('&H000A0A0A')
    expect(assColor('#FF8000', 0)).toBe('&HFF0080FF')
    expect(assColor('#FFFFFF', 0.5)).toBe('&H80FFFFFF')
    expect(assTime(0)).toBe('0:00:00.00')
    expect(assTime(3_723_456)).toBe('1:02:03.46')
  })

  it('style « Encadré » : Inter Medium, boîte, taille proportionnelle à l’image', () => {
    const ass = toAss([line(1000, 2500, 'Bonjour à tous')], DEFAULT_STYLE, 1920, 1080)
    expect(ass).toContain('PlayResX: 1920')
    expect(ass).toContain('PlayResY: 1080')
    const style = ass
      .split('\n')
      .find((l) => l.startsWith('Style: '))!
      .split(',')
    expect(style[1]).toBe('Inter Medium')
    expect(Number(style[2])).toBe(44) // 22 px à 540 px de haut → 44 px en 1080p
    expect(style[15]).toBe('3') // boîte opaque
    expect(style[18]).toBe('2') // en bas, centré
    expect(ass).toContain('Dialogue: 0,0:00:01.00,0:00:02.50,Default,,0,0,0,,Bonjour à tous')
  })

  it('coupe les lignes longues, neutralise les balises, trie et ignore les lignes vides', () => {
    const ass = toAss(
      [
        line(5000, 6000, 'Deuxième {\\b1} ligne'),
        line(0, 4000, 'Une phrase assez longue pour tenir sur deux rangées à l’écran'),
        line(4000, 5000, '   '),
      ],
      { ...DEFAULT_STYLE, position: 'top', maxChars: 30 },
      1080,
      1920,
    )
    const events = ass.split('\n').filter((l) => l.startsWith('Dialogue:'))
    expect(events).toHaveLength(2)
    expect(events[0]).toContain('\\N')
    expect(events[1]).toContain('Deuxième ∖b1 ligne')
    expect(ass).toMatch(/,8,65,65,115,1$/m) // en haut, marges 6 %
  })

  it('« Réseaux » : majuscules, Inter ExtraBold et mot prononcé mis en avant', () => {
    const ass = toAss(
      [line(0, 3000, 'un deux trois')],
      { ...DEFAULT_STYLE, preset: 'social' },
      1080,
      1080,
    )
    expect(ass).toContain(',Inter ExtraBold,')
    const events = ass.split('\n').filter((l) => l.startsWith('Dialogue:'))
    expect(events).toHaveLength(3)
    expect(events[0]).toMatch(/0:00:00\.00,0:00:01\.00,.*\{\\c&H000A0A0A.*\}UN\{\\r\} DEUX TROIS$/)
    expect(events[2]).toMatch(/0:00:02\.00,0:00:03\.00,.*UN DEUX \{.*\}TROIS\{\\r\}$/)
  })
})
