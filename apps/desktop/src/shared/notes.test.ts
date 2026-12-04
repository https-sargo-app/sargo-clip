import { describe, expect, it } from 'vitest'
import { DEFAULT_NOTES, mergeNotes, noteBlocks, scrollSpeed } from './notes'

describe('notes de l’orateur', () => {
  it('les lignes « # » deviennent des titres, les lignes vides séparent les paragraphes', () => {
    const text =
      '# Introduction\nBonjour à tous.\nAujourd’hui :\n\n\n## Démo \r\nOuvrir le projet.\n#\n'
    expect(noteBlocks(text)).toEqual([
      { kind: 'heading', text: 'Introduction' },
      { kind: 'paragraph', text: 'Bonjour à tous.\nAujourd’hui :' },
      { kind: 'heading', text: 'Démo' },
      { kind: 'paragraph', text: 'Ouvrir le projet.' },
    ])
    expect(noteBlocks('')).toEqual([])
  })

  it('valide le texte et la vitesse', () => {
    expect(mergeNotes(DEFAULT_NOTES, { text: 'a', speed: 42 })).toEqual({ text: 'a', speed: 10 })
    expect(mergeNotes(DEFAULT_NOTES, { text: 3, speed: 'vite' })).toEqual(DEFAULT_NOTES)
    expect(mergeNotes(DEFAULT_NOTES, null)).toEqual(DEFAULT_NOTES)
    expect(mergeNotes(DEFAULT_NOTES, { text: 'x'.repeat(200_000) }).text).toHaveLength(100_000)
  })

  it('vitesse du défilement en pixels par seconde', () => {
    expect(scrollSpeed(1)).toBe(12)
    expect(scrollSpeed(10)).toBe(120)
    expect(scrollSpeed(0)).toBe(12)
  })
})
