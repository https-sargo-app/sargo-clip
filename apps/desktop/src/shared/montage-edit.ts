/**
 * Opérations de l'écran 5 (Montage.dc.html) sur un plan de montage, sans effet de bord :
 * scinder, supprimer, rogner, ajouter un clip, et transcription découpée en paragraphes.
 */
import {
  findSilences,
  isFiller,
  newId,
  SELF,
  SILENCE_MIN_MS,
  toOutput,
  type ClipSource,
  type EditPlan,
  type Segment,
  type Track,
} from './transcript'

/** Un clip ne peut pas être plus court (scinder, rogner). */
export const MIN_CLIP_MS = 1000

/** Durée de chaque piste source. */
export function trackDurations(plan: EditPlan, selfDurationMs: number): Record<string, number> {
  const out: Record<string, number> = { [SELF]: selfDurationMs }
  for (const [k, s] of Object.entries(plan.sources)) out[k] = s.durationMs
  return out
}

/** Durée gardée de chaque clip dans la vidéo finale, et sa position. */
export function clipSpans(
  plan: EditPlan,
  segments: Segment[],
): { id: string; outStart: number; duration: number }[] {
  const byClip = new Map<string, { outStart: number; duration: number }>()
  for (const s of segments) {
    const cur = byClip.get(s.clipId)
    if (cur) cur.duration += s.end - s.start
    else byClip.set(s.clipId, { outStart: s.outStart, duration: s.end - s.start })
  }
  let t = 0
  return plan.clips.map((c) => {
    const span = byClip.get(c.id)
    const r = { id: c.id, outStart: span?.outStart ?? t, duration: span?.duration ?? 0 }
    t = r.outStart + r.duration
    return r
  })
}

/** Clip lu à l'instant `t` de la vidéo finale, et position dans ce clip. */
export function clipAt(
  plan: EditPlan,
  segments: Segment[],
  t: number,
): { index: number; offset: number } | null {
  const spans = clipSpans(plan, segments)
  for (let i = 0; i < spans.length; i++) {
    const s = spans[i]!
    if (t >= s.outStart && t < s.outStart + s.duration) return { index: i, offset: t - s.outStart }
  }
  return null
}

/** Scinde le clip lu à l'instant `t` (null si trop près d'un bord). */
export function splitAt(
  plan: EditPlan,
  segments: Segment[],
  t: number,
): { plan: EditPlan; selected: string } | null {
  const seg = segments.find((s) => t >= s.outStart && t < s.outStart + s.end - s.start)
  if (!seg) return null
  const i = plan.clips.findIndex((c) => c.id === seg.clipId)
  const clip = plan.clips[i]
  if (!clip) return null
  const at = Math.round(seg.start + (t - seg.outStart))
  if (at - clip.start < MIN_CLIP_MS || clip.end - at < MIN_CLIP_MS) return null
  const left = { ...clip, id: newId('c'), end: at }
  const right = { ...clip, id: newId('c'), start: at }
  const clips = plan.clips.slice()
  clips.splice(i, 1, left, right)
  return { plan: { ...plan, clips }, selected: right.id }
}

/** Retire un clip (le dernier ne peut pas l'être). */
export function removeClip(plan: EditPlan, clipId: string): EditPlan | null {
  if (plan.clips.length <= 1) return null
  const clips = plan.clips.filter((c) => c.id !== clipId)
  if (clips.length === plan.clips.length) return null
  return { ...plan, clips, sources: usedSources(clips, plan.sources) }
}

function usedSources(clips: EditPlan['clips'], sources: Record<string, ClipSource>) {
  const used = new Set(clips.map((c) => c.track))
  return Object.fromEntries(Object.entries(sources).filter(([k]) => used.has(k)))
}

/** Déplace le début (`start`) ou la fin (`end`) d'un clip, dans les limites de sa source. */
export function trimClip(
  plan: EditPlan,
  clipId: string,
  side: 'start' | 'end',
  value: number,
  durations: Record<string, number>,
): EditPlan {
  return {
    ...plan,
    clips: plan.clips.map((c) => {
      if (c.id !== clipId) return c
      const max = durations[c.track] ?? c.end
      const v = Math.round(value)
      return side === 'start'
        ? { ...c, start: Math.max(0, Math.min(v, c.end - MIN_CLIP_MS)) }
        : { ...c, end: Math.min(max, Math.max(v, c.start + MIN_CLIP_MS)) }
    }),
  }
}

/** Ajoute une vidéo de la bibliothèque à la fin du montage. */
export function appendClip(
  plan: EditPlan,
  track: string,
  source: ClipSource,
): { plan: EditPlan; selected: string } {
  const id = newId('c')
  return {
    plan: {
      ...plan,
      clips: [...plan.clips, { id, track, start: 0, end: source.durationMs }],
      sources: { ...plan.sources, [track]: source },
    },
    selected: id,
  }
}

/** Deux plans donnent-ils la même vidéo ? */
export function samePlan(a: EditPlan, b: EditPlan): boolean {
  const norm = (p: EditPlan) =>
    JSON.stringify({
      clips: p.clips.map((c) => [c.track, c.start, c.end]),
      cutWords: [...p.cutWords].sort(),
      cutFillers: p.cutFillers,
      cutSilences: p.cutSilences,
      zooms: (p.zooms ?? []).map((z) => [z.start, z.end, z.x, z.y, z.scale]),
    })
  return norm(a) === norm(b)
}

// ——— Mode « Par la transcription » ———

export type Token =
  | {
      kind: 'word'
      key: string
      wordId: string
      text: string
      filler: boolean
      cut: boolean
      start: number
      track: string
    }
  | { kind: 'silence'; key: string; seconds: number; cut: boolean; start: number; track: string }

export interface Paragraph {
  key: string
  /** Début dans la vidéo finale (null : tout le paragraphe est coupé). */
  outStart: number | null
  tokens: Token[]
}

/** Un paragraphe se termine sur une fin de phrase une fois ce nombre de mots atteint. */
const PARAGRAPH_WORDS = 40

/**
 * Transcription des clips gardés, dans l'ordre du montage : mots (coupés ou non), silences
 * d'au moins une seconde, regroupés en paragraphes.
 */
export function paragraphs(
  plan: EditPlan,
  tracks: Record<string, Track>,
  segments: Segment[],
): Paragraph[] {
  const manual = new Set(plan.cutWords)
  const out: Paragraph[] = []
  for (const clip of plan.clips) {
    const words = tracks[clip.track]?.words ?? []
    const silenceBefore = new Map(findSilences(words).map((x) => [x.end, x]))
    const tokens: Token[] = []
    for (const w of words) {
      if (w.start < clip.start || w.end > clip.end) continue
      const sil = silenceBefore.get(w.start)
      if (sil) {
        const from = Math.max(sil.start, clip.start)
        if (sil.end - from >= SILENCE_MIN_MS)
          tokens.push({
            kind: 'silence',
            key: `${clip.id}:s${sil.start}`,
            seconds: Math.round((sil.end - from) / 1000),
            cut: plan.cutSilences,
            start: from,
            track: clip.track,
          })
      }
      const filler = isFiller(w.text)
      tokens.push({
        kind: 'word',
        key: `${clip.id}:${w.id}`,
        wordId: w.id,
        text: w.text.trim(),
        filler,
        cut: manual.has(`${clip.track}:${w.id}`) || (filler && plan.cutFillers),
        start: w.start,
        track: clip.track,
      })
    }
    let cur: Token[] = []
    let count = 0
    const flush = () => {
      if (!cur.length) return
      out.push({ key: cur[0]!.key, outStart: firstKept(cur, segments), tokens: cur })
      cur = []
      count = 0
    }
    for (const t of tokens) {
      cur.push(t)
      if (t.kind !== 'word') continue
      count++
      if (count >= PARAGRAPH_WORDS && /[.!?…]["»”)]?$/.test(t.text)) flush()
    }
    flush()
  }
  return out
}

function firstKept(tokens: Token[], segments: Segment[]): number | null {
  for (const t of tokens) {
    if (t.kind !== 'word' || t.cut) continue
    const o = toOutput(segments, t.track, t.start)
    if (o !== null) return o
  }
  return null
}

/** Coupe ou rétablit un mot (`piste:idDuMot`). */
export function toggleWord(plan: EditPlan, track: string, wordId: string): EditPlan {
  const key = `${track}:${wordId}`
  const has = plan.cutWords.includes(key)
  return {
    ...plan,
    cutWords: has ? plan.cutWords.filter((k) => k !== key) : [...plan.cutWords, key],
  }
}
