import { describe, expect, it } from 'vitest'
import { cutMs, cutsOf, keptRanges, mergeCuts, recordedToFinal, trimEnd, waveBars } from './trim'

describe('rognage de la fin', () => {
  it('fusionne les coupes qui se touchent', () => {
    expect(
      mergeCuts([
        { fromMs: 5000, toMs: 6000 },
        { fromMs: 1000, toMs: 2000 },
        { fromMs: 2000, toMs: 3000 },
        { fromMs: 4000, toMs: 4000 },
      ]),
    ).toEqual([
      { fromMs: 1000, toMs: 3000 },
      { fromMs: 5000, toMs: 6000 },
    ])
  })

  it('retire la fin de la prise', () => {
    expect(trimEnd([], 10_000, 3000)).toEqual([{ fromMs: 7000, toMs: 10_000 }])
  })

  it('saute les passages déjà retirés', () => {
    // 0–10 s enregistrées, 7–10 s rognées ; puis 4 s de plus (10–14 s) et 6 s rognées :
    // 10–14 s, puis 2 s gardées avant 7 s (5–7 s).
    const first = trimEnd([], 10_000, 3000)
    expect(trimEnd(first, 14_000, 6000)).toEqual([{ fromMs: 5000, toMs: 14_000 }])
    expect(
      cutsOf([
        { atMs: 10_000, ms: 3000 },
        { atMs: 14_000, ms: 6000 },
      ]),
    ).toEqual([{ fromMs: 5000, toMs: 14_000 }])
  })

  it('ne retire pas plus que la prise', () => {
    expect(trimEnd([], 2000, 5000)).toEqual([{ fromMs: 0, toMs: 2000 }])
    expect(cutMs(trimEnd([{ fromMs: 500, toMs: 1000 }], 2000, 9000))).toBe(2000)
  })

  it('passages gardés, en secondes', () => {
    expect(keptRanges([], 4000)).toEqual([[0, 4]])
    expect(
      keptRanges(
        [
          { fromMs: 1000, toMs: 2000 },
          { fromMs: 3000, toMs: 4000 },
        ],
        4000,
      ),
    ).toEqual([
      [0, 1],
      [2, 3],
    ])
    expect(keptRanges([{ fromMs: 0, toMs: 4000 }], 4000)).toEqual([])
  })

  it('forme d’onde des seuls passages gardés', () => {
    const levels = [0.1, 0.2, 0.9, 0.9, 0.5, 0.4]
    // Chaque niveau couvre 1 s ; 2–4 s retirées.
    expect(waveBars(levels, 1000, [{ fromMs: 2000, toMs: 4000 }], 2)).toEqual([20, 50])
    expect(waveBars([], 100, [], 3)).toEqual([0, 0, 0])
    expect(waveBars([0.3], 100, [], 2)).toEqual([30, 30])
  })
})

describe('temps de la vidéo finale', () => {
  it('retire les instants rognés et décale les suivants', () => {
    const cuts = [
      { fromMs: 1000, toMs: 2000 },
      { fromMs: 5000, toMs: 5500 },
    ]
    expect(recordedToFinal(cuts, 500)).toBe(500)
    expect(recordedToFinal(cuts, 1500)).toBeNull()
    expect(recordedToFinal(cuts, 2000)).toBe(1000)
    expect(recordedToFinal(cuts, 6000)).toBe(4500)
    expect(recordedToFinal([], 6000)).toBe(6000)
  })
})
