import { afterEach, describe, expect, it, vi } from 'vitest'
import { LEVEL_BIN_MS, LevelRecorder, rmsLevel } from './levels'

afterEach(() => vi.useRealTimers())

describe('niveaux du son', () => {
  it('valeur efficace amplifiée, bornée à 1', () => {
    expect(rmsLevel([])).toBe(0)
    expect(rmsLevel([0.1, -0.1])).toBeCloseTo(0.5)
    expect(rmsLevel([1, -1])).toBe(1)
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
