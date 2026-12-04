import { describe, expect, it } from 'vitest'
import { MIC_LEVEL_MS, micBars, MUTE_AFTER_MS, nextSilence } from './mic'

describe('micro pendant l’enregistrement (lot 10)', () => {
  it('cumule le silence numérique et repart à zéro au premier son', () => {
    let silent = 0
    for (let i = 0; i < MUTE_AFTER_MS / MIC_LEVEL_MS; i++) silent = nextSilence(silent, 0)
    expect(silent).toBe(MUTE_AFTER_MS)
    expect(nextSilence(silent, 0.001)).toBe(MUTE_AFTER_MS + MIC_LEVEL_MS)
    // Pièce calme (souffle à −55 dBFS) : ce n'est pas un micro muet.
    expect(nextSilence(silent, 0.01)).toBe(0)
    expect(nextSilence(0, Number.NaN)).toBe(MIC_LEVEL_MS)
  })

  it('vu-mètre : rien en silence, 3 à 4 barres pour une voix, 5 au plus', () => {
    expect(micBars(0)).toBe(0)
    expect(micBars(0.005)).toBe(0)
    expect(micBars(0.02)).toBe(1)
    expect(micBars(0.5)).toBe(4)
    expect(micBars(1)).toBe(5)
  })
})
