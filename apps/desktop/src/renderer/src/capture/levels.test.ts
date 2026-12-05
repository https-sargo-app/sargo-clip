import { afterEach, describe, expect, it, vi } from 'vitest'
import { LEVEL_BIN_MS, LevelRecorder, peakLevel, rmsLevel } from './levels'

afterEach(() => vi.useRealTimers())

describe('niveaux du son', () => {
  it('valeur efficace amplifiée, bornée à 1', () => {
    expect(rmsLevel([])).toBe(0)
    expect(rmsLevel([0.1, -0.1])).toBeCloseTo(0.5)
    expect(rmsLevel([1, -1])).toBe(1)
  })

  it('bloc le plus fort de l’intervalle : un son bref n’est pas manqué', () => {
    // 4 blocs de 4 échantillons ; un « bip » dans le 2e bloc.
    const s = new Float32Array(16)
    s.set([0.1, -0.1, 0.1, -0.1], 4)
    expect(peakLevel(s, 16, 4)).toBeCloseTo(0.5)
    // Le dernier bloc seul (ancienne mesure) le manque.
    expect(peakLevel(s, 4, 4)).toBe(0)
    // Fenêtre plus petite qu'un bloc : au moins un bloc ; plus grande que le tampon : tout le tampon.
    expect(peakLevel(s, 1, 4)).toBe(0)
    expect(peakLevel(s, 1000, 4)).toBeCloseTo(0.5)
    expect(peakLevel(new Float32Array(0), 200)).toBe(0)
  })

  it('relevés seulement pendant l’enregistrement', () => {
    vi.useFakeTimers()
    let active = true
    let closed = false
    const rec = new LevelRecorder(
      { level: () => 0.333, close: () => (closed = true) },
      () => active,
    )
    rec.start()
    vi.advanceTimersByTime(LEVEL_BIN_MS * 3)
    active = false
    vi.advanceTimersByTime(LEVEL_BIN_MS * 5)
    expect(rec.levels).toEqual([0.33, 0.33, 0.33])
    rec.close()
    expect(closed).toBe(true)
    // Sans micro : niveaux nuls.
    const silent = new LevelRecorder(null, () => true)
    silent.sample()
    expect(silent.levels).toEqual([0])
  })
})
