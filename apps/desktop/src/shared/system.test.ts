import { describe, expect, it } from 'vitest'
import { normalizePoint } from './composition'
import { DEFAULT_SETTINGS, mergeSettings } from './settings'
import { CLICK_MS, CLICK_RADIUS, clickRipple, systemCapabilities } from './system'

describe('fonctions du système', () => {
  it('son de l’ordinateur : Windows et macOS 13 et plus ; icônes : Windows et macOS', () => {
    expect(systemCapabilities('win32', '10.0.22631')).toMatchObject({
      systemAudio: true,
      clicks: true,
      desktopIcons: true,
    })
    expect(systemCapabilities('darwin', '22.6.0').systemAudio).toBe(true)
    expect(systemCapabilities('darwin', '21.6.0')).toMatchObject({
      systemAudio: false,
      desktopIcons: true,
    })
    expect(systemCapabilities('linux', '6.8.0')).toMatchObject({
      systemAudio: false,
      clicks: true,
      desktopIcons: false,
    })
  })

  it('réglages : désactivés par défaut, booléens seulement', () => {
    expect(DEFAULT_SETTINGS).toMatchObject({
      systemAudio: false,
      highlightClicks: false,
      hideDesktopIcons: false,
    })
    expect(
      mergeSettings(DEFAULT_SETTINGS, {
        systemAudio: true,
        highlightClicks: 'oui',
        hideDesktopIcons: true,
      }),
    ).toMatchObject({ systemAudio: true, highlightClicks: false, hideDesktopIcons: true })
  })

  it('onde d’un clic : grandit puis s’efface', () => {
    const start = clickRipple(0)!
    const mid = clickRipple(CLICK_MS / 2)!
    expect(start.alpha).toBe(1)
    expect(mid.radius).toBeGreaterThan(start.radius)
    expect(mid.alpha).toBeCloseTo(0.5)
    expect(clickRipple(CLICK_MS - 1)!.radius).toBeCloseTo(CLICK_RADIUS, 4)
    expect(clickRipple(CLICK_MS)).toBeNull()
    expect(clickRipple(-1)).toBeNull()
  })

  it('clic → fractions de la zone filmée, ignoré en dehors', () => {
    const zone = { x: 200, y: 150, width: 800, height: 500 }
    expect(normalizePoint({ x: 600, y: 400 }, zone)).toEqual({ x: 0.5, y: 0.5 })
    expect(normalizePoint({ x: 100, y: 400 }, zone)).toBeNull()
    expect(normalizePoint({ x: 600, y: 651 }, zone)).toBeNull()
  })
})
