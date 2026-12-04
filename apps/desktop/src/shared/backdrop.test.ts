import { describe, expect, it } from 'vitest'
import {
  BACKDROP_IMAGES,
  backdropFrame,
  DEFAULT_BACKDROP,
  fillCss,
  fitContent,
  mergeBackdrop,
  parseBackdropFill,
} from './backdrop'
import { DEFAULT_SETTINGS, mergeSettings } from './settings'

describe('fond derrière la source', () => {
  it('valide le remplissage', () => {
    expect(parseBackdropFill({ kind: 'gradient', id: 'papier' })).toEqual({
      kind: 'gradient',
      id: 'papier',
    })
    expect(parseBackdropFill({ kind: 'gradient', id: 'arc-en-ciel' })).toBeNull()
    expect(parseBackdropFill({ kind: 'color', color: '#ff00aa' })).toEqual({
      kind: 'color',
      color: '#FF00AA',
    })
    expect(parseBackdropFill({ kind: 'image', file: 'fond-12.webp' })).toEqual({
      kind: 'image',
      file: 'fond-12.webp',
    })
    // Seules les images copiées dans le profil sont acceptées.
    expect(parseBackdropFill({ kind: 'image', file: '../reglages.json' })).toBeNull()
    expect(parseBackdropFill({ kind: 'image', file: 'bulle-1.png' })).toBeNull()
    // Images fournies avec l'application.
    expect(parseBackdropFill({ kind: 'preset', id: 'nuit' })).toEqual({
      kind: 'preset',
      id: 'nuit',
    })
    expect(parseBackdropFill({ kind: 'preset', id: '../nuit' })).toBeNull()
  })

  it('image fournie en CSS : adresse en couverture, sinon sa couleur moyenne', () => {
    const fill = { kind: 'preset', id: 'peche' } as const
    expect(fillCss(fill)).toBe('#EACFC1')
    expect(fillCss(fill, undefined, (id) => `./assets/${id}.jpg`)).toBe(
      'url("./assets/peche.jpg") center / cover no-repeat, #EACFC1',
    )
    expect(BACKDROP_IMAGES.map((i) => i.label)).toEqual(['Trame', 'Ciel', 'Acier', 'Pêche', 'Nuit'])
    // Fond d'écran du studio : les images fournies sont acceptées.
    expect(mergeSettings(DEFAULT_SETTINGS, { studio: fill }).studio).toEqual(fill)
  })

  it('borne la marge et les coins, garde le reste', () => {
    expect(mergeBackdrop(DEFAULT_BACKDROP, { padding: 99, radius: -3 })).toEqual({
      ...DEFAULT_BACKDROP,
      padding: 20,
      radius: 0,
    })
    expect(mergeBackdrop(DEFAULT_BACKDROP, { fill: { kind: '?' }, padding: 'x' })).toEqual(
      DEFAULT_BACKDROP,
    )
    expect(mergeSettings(DEFAULT_SETTINGS, {}).backdrop).toEqual(DEFAULT_BACKDROP)
    expect(
      mergeSettings(DEFAULT_SETTINGS, { backdrop: { fill: { kind: 'color', color: '#0A0A0A' } } })
        .backdrop.fill,
    ).toEqual({ kind: 'color', color: '#0A0A0A' })
  })

  it('image 16:9 qui contient la source et sa marge', () => {
    // Zone haute : la hauteur décide.
    const tall = backdropFrame(600, 900, 10, 2160)
    expect(tall).toMatchObject({ width: 2002, height: 1126 })
    expect(tall.content.height).toBeCloseTo(900.8)
    // Fenêtre très large : la largeur décide.
    const wide = backdropFrame(1600, 400, 0, 2160)
    expect(wide).toMatchObject({ width: 1600, height: 900 })
    expect(wide.content).toEqual({ x: 0, y: 250, width: 1600, height: 400 })
    // Sans marge, une source 16:9 remplit l'image.
    expect(backdropFrame(1920, 1080, 0, 2160).content).toEqual({
      x: 0,
      y: 0,
      width: 1920,
      height: 1080,
    })
  })

  it('source réduite pour tenir dans l’image', () => {
    expect(fitContent(1280, 720, 1920, 1080, 10)).toEqual({
      x: 128,
      y: 72,
      width: 1024,
      height: 576,
    })
  })
})
