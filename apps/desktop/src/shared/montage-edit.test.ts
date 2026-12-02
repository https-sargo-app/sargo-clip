import { describe, expect, it } from 'vitest'
import {
  appendClip,
  clipAt,
  clipSpans,
  paragraphs,
  removeClip,
  samePlan,
  splitAt,
  toggleWord,
  trimClip,
} from './montage-edit'
import { initialPlan, planSegments, segmentsDuration, type Track } from './transcript'

const w = (id: string, text: string, start: number, end: number) => ({ id, text, start, end })
const tracks: Record<string, Track> = {
  self: {
    words: [
      w('a', ' Bonjour', 500, 900),
      w('b', ' euh', 1000, 1300),
      w('c', ' tous.', 1400, 1800),
      w('d', ' Ensuite', 4000, 4400),
      w('e', ' voilà.', 4500, 5000),
    ],
    lines: [],
  },
}

describe('montage : clips', () => {
  it('scinde au bon endroit, refuse près d’un bord, et supprime', () => {
    const plan = initialPlan(10_000)
    const segs = planSegments(plan, tracks)
    expect(splitAt(plan, segs, 500)).toBeNull()
    const r = splitAt(plan, segs, 4000)!
    expect(r.plan.clips.map((c) => [c.start, c.end])).toEqual([
      [0, 4000],
      [4000, 10_000],
    ])
    expect(r.selected).toBe(r.plan.clips[1]!.id)
    const s2 = planSegments(r.plan, tracks)
    expect(clipSpans(r.plan, s2).map((x) => x.duration)).toEqual([4000, 6000])
    expect(clipAt(r.plan, s2, 4500)).toEqual({ index: 1, offset: 500 })
    const removed = removeClip(r.plan, r.plan.clips[0]!.id)!
    expect(segmentsDuration(planSegments(removed, tracks))).toBe(6000)
    expect(removeClip(removed, removed.clips[0]!.id)).toBeNull()
    expect(samePlan(plan, r.plan)).toBe(false)
  })

  it('rogne dans les limites de la source et ajoute un clip à la fin', () => {
    const plan = initialPlan(10_000)
    const id = plan.clips[0]!.id
    expect(trimClip(plan, id, 'start', -50, { self: 10_000 }).clips[0]!.start).toBe(0)
    expect(trimClip(plan, id, 'end', 99_999, { self: 10_000 }).clips[0]!.end).toBe(10_000)
    expect(trimClip(plan, id, 'end', 200, { self: 10_000 }).clips[0]!.end).toBe(1000)
    const add = appendClip(plan, 'k1', { videoId: 'v2', title: 'Autre', durationMs: 3000 })
    expect(add.plan.clips.at(-1)).toMatchObject({ track: 'k1', start: 0, end: 3000 })
    expect(add.plan.sources['k1']?.title).toBe('Autre')
    expect(removeClip(add.plan, add.selected)!.sources).toEqual({})
  })
})

describe('montage : par la transcription', () => {
  it('liste mots, mots parasites et silences, et suit les coupes', () => {
    let plan = { ...initialPlan(6000), cutFillers: true }
    const [p] = paragraphs(plan, tracks, planSegments(plan, tracks))
    expect(
      p!.tokens.map((t) => (t.kind === 'word' ? `${t.text}${t.cut ? '×' : ''}` : `[${t.seconds}]`)),
    ).toEqual(['Bonjour', 'euh×', 'tous.', '[2]', 'Ensuite', 'voilà.'])
    expect(p!.outStart).toBe(500)
    plan = toggleWord(plan, 'self', 'a')
    const [q] = paragraphs(plan, tracks, planSegments(plan, tracks))
    expect(q!.tokens[0]).toMatchObject({ kind: 'word', cut: true })
    expect(q!.outStart).toBe(700)
    expect(toggleWord(plan, 'self', 'a').cutWords).toEqual([])
  })
})
