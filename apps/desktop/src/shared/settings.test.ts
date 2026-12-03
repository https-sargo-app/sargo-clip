import { describe, expect, it } from 'vitest'
import { DEFAULT_SETTINGS, formatBytes, mergeSettings, qualityMaxHeight } from './settings'

describe('réglages', () => {
  it('garde les champs valides, remplace les autres par la valeur de base', () => {
    const next = mergeSettings(DEFAULT_SETTINGS, {
      quality: '1080',
      countdown: false,
      archiveRetention: '3',
      transcriptionLanguage: 'EN; rm -rf',
      shareFolder: 42,
      inconnu: true,
    })
    expect(next).toEqual({ ...DEFAULT_SETTINGS, quality: '1080', countdown: false })
    expect(mergeSettings(DEFAULT_SETTINGS, null)).toEqual(DEFAULT_SETTINGS)
    expect(mergeSettings(next, { transcriptionLanguage: 'en', shareFolder: '/x' })).toMatchObject({
      quality: '1080',
      transcriptionLanguage: 'en',
      shareFolder: '/x',
    })
    expect(mergeSettings(next, { transcriptionLanguage: null }).transcriptionLanguage).toBeNull()
  })

  it('qualité → hauteur maximale de capture', () => {
    expect(qualityMaxHeight('720')).toBe(720)
    expect(qualityMaxHeight('1080')).toBe(1080)
    expect(qualityMaxHeight('auto')).toBe(1440)
    expect(qualityMaxHeight('4k')).toBe(2160)
  })

  it('tailles lisibles', () => {
    expect(formatBytes(38e9)).toBe('38 Go')
    expect(formatBytes(1.5e9)).toBe('1,5 Go')
    expect(formatBytes(512e6)).toBe('512 Mo')
    expect(formatBytes(2048)).toBe('2 ko')
  })
})
