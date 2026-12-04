import { describe, expect, it } from 'vitest'
import { formatKey, parseFormat, shareFileName } from './share'

describe('formats de partage (lot 9)', () => {
  it('clé ⇄ format', () => {
    const keys = [
      'original',
      'optimized',
      'original+cc',
      'vertical-center',
      'vertical-fit+cc',
      'square-left',
      'gif-12300',
      'audio',
    ]
    for (const k of keys) expect(formatKey(parseFormat(k)!)).toBe(k)
    expect(formatKey({ kind: 'gif', startMs: 12_345 })).toBe('gif-12300')
    expect(
      formatKey({
        kind: 'video',
        quality: 'original',
        shape: 'square',
        framing: 'fit',
        captions: false,
      }),
    ).toBe('square-fit')
  })

  it('refuse les clés inconnues', () => {
    for (const k of ['', 'mov', 'vertical', 'square-top', 'gif-', 'gif--1', '../x', 42, null])
      expect(parseFormat(k)).toBeNull()
    expect(parseFormat('x'.repeat(41))).toBeNull()
  })

  it('nomme chaque format', () => {
    expect(shareFileName('Démo', 'vertical-center')).toBe('Démo (9x16).mp4')
    expect(shareFileName('Démo', 'square-fit+cc')).toBe('Démo (carré, sous-titres).mp4')
    expect(shareFileName('Démo', 'optimized+cc')).toBe('Démo (720p, sous-titres).mp4')
    expect(shareFileName('Démo', 'gif-0')).toBe('Démo (extrait).gif')
    expect(shareFileName('Démo', 'audio')).toBe('Démo.m4a')
  })
})
