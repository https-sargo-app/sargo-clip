import { describe, expect, it } from 'vitest'
import {
  chapterAt,
  chaptersText,
  markerTitle,
  normalizeChapters,
  normalizeTag,
  normalizeTags,
  shownChapters,
  sourceTimeAt,
} from './chapters'
import { identitySegments, type Segment } from './transcript'

// Vidéo d'origine de 10 s, passage 3–5 s coupé, clip ajouté de 2 s à la fin.
const segments: Segment[] = [
  { track: 'self', start: 0, end: 3000, outStart: 0, clipId: 'c0' },
  { track: 'self', start: 5000, end: 10_000, outStart: 3000, clipId: 'c1' },
  { track: 'k1', start: 0, end: 2000, outStart: 8000, clipId: 'c2' },
]

describe('chapitres', () => {
  it('normalise : champs valides, tri, bornes, écart minimal, doublons', () => {
    const list = normalizeChapters(
      [
        { id: 'b', t: 4000, title: '  Deuxième   partie ' },
        { id: 'a', t: -50, title: 'Début' },
        { id: 'c', t: 4500, title: 'Trop proche' },
        { id: 'a', t: 8000, title: 'Même id' },
        { id: 'd', t: 99_999, title: 'x'.repeat(300) },
        { id: 'e', t: Number.NaN, title: 'NaN' },
        { id: 7, t: 0, title: 'id invalide' },
        null,
      ],
      10_000,
    )
    expect(list.map((c) => [c.id, c.t, c.title.length])).toEqual([
      ['a', 0, 5],
      ['b', 4000, 15],
      ['d', 10_000, 100],
    ])
    expect(list[1]!.title).toBe('Deuxième partie')
    expect(normalizeChapters('nope', 1000)).toEqual([])
  })

  it('suivent le montage : décalés, masqués s’ils sont coupés', () => {
    const shown = shownChapters(
      [
        { id: 'a', t: 1000, title: 'Un' },
        { id: 'b', t: 4000, title: 'Coupé' },
        { id: 'c', t: 6000, title: 'Trois' },
      ],
      segments,
    )
    expect(shown.map((c) => [c.id, c.out])).toEqual([
      ['a', 1000],
      ['c', 4000],
    ])
    expect(chapterAt(shown, 500)).toBeNull()
    expect(chapterAt(shown, 3999)?.id).toBe('c')
    expect(chapterAt(shown, 2000)?.id).toBe('a')
  })

  it('nouveau chapitre : temps d’origine, clip ajouté ramené à la vidéo d’origine', () => {
    expect(sourceTimeAt(segments, 3500)).toBe(5500)
    expect(sourceTimeAt(segments, 9000)).toBe(10_000)
    expect(sourceTimeAt(identitySegments(5000), 1200)).toBe(1200)
    expect(sourceTimeAt([], 0)).toBeNull()
  })

  it('texte à copier : 0:00 ajouté au besoin', () => {
    const shown = shownChapters(
      [
        { id: 'a', t: 21_000, title: 'Trouver les factures' },
        { id: 'b', t: 3_725_000, title: '' },
      ],
      identitySegments(4_000_000),
    )
    expect(chaptersText(shown)).toBe(
      '0:00 Introduction\n0:21 Trouver les factures\n1:02:05 Sans titre',
    )
    expect(chaptersText(shownChapters([{ id: 'a', t: 0, title: 'Début' }], segments))).toBe(
      '0:00 Début',
    )
    expect(chaptersText([])).toBe('')
    expect(markerTitle(2)).toBe('Repère 2')
  })
})

describe('tags', () => {
  it('forme enregistrée : sans #, minuscules, tirets', () => {
    expect(normalizeTag('  #Démo Client ')).toBe('démo-client')
    expect(normalizeTag('###')).toBeNull()
    expect(normalizeTag('a,b#c')).toBe('abc')
    expect(normalizeTag('x'.repeat(40))).toHaveLength(32)
  })

  it('liste : doublons retirés, 20 au plus', () => {
    expect(normalizeTags(['Démo', '#démo', 3, 'Vente'])).toEqual(['démo', 'vente'])
    expect(normalizeTags(Array.from({ length: 30 }, (_, i) => `t${i}`))).toHaveLength(20)
    expect(normalizeTags(null)).toEqual([])
  })
})
