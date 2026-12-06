/**
 * Transcription, sous-titres et montage (étape 4) — logique pure, partagée entre
 * le processus principal et les fenêtres. Tous les temps sont en millisecondes.
 *
 * Modèle :
 * - une vidéo a une ou plusieurs « pistes » : `self` (son fichier d'origine) et, après un
 *   montage, une piste par clip ajouté depuis une autre vidéo ;
 * - mots et lignes de sous-titres sont rangés sur l'axe de temps de leur piste ;
 * - le montage est une liste de clips (piste + début + fin) et des coupes (mots, mots
 *   parasites, silences) ; il donne des « segments » qui relient chaque piste au temps
 *   de la vidéo finale. Les sous-titres suivent donc le montage sans être recalculés.
 */

import { t } from './i18n'
import type { Zoom } from './zoom'

export interface Word {
  id: string
  text: string
  start: number
  end: number
}

export interface CaptionLine {
  id: string
  start: number
  end: number
  text: string
  /** Corrigée à la main : son texte n'est plus recalculé à partir des mots. */
  edited?: boolean
}

export interface Track {
  words: Word[]
  lines: CaptionLine[]
}

export const SELF = 'self'

export type CaptionPreset = 'box' | 'outline' | 'karaoke' | 'social' | 'minimal' | 'band'
export type CaptionPosition = 'top' | 'middle' | 'bottom'

export interface CaptionStyle {
  preset: CaptionPreset
  position: CaptionPosition
  /** Taille du texte (px) dans le lecteur, de 14 à 40. */
  size: number
  /** Caractères par rangée (une ligne de sous-titre compte deux rangées). */
  maxChars: number
}

export const DEFAULT_STYLE: CaptionStyle = {
  preset: 'box',
  position: 'bottom',
  size: 22,
  maxChars: 42,
}

/** Transcription d'une vidéo, enregistrée dans le profil de l'application. */
export interface TranscriptDoc {
  version: 1
  /** Code ISO 639-1 (« fr », « en »…). */
  language: string
  /** Langue détectée automatiquement (et non choisie par l'utilisateur). */
  autoLanguage: boolean
  model: string
  createdAt: string
  updatedAt: string
  style: CaptionStyle
  tracks: Record<string, Track>
}

// ——— Mots parasites et silences ———

const FILLERS = new Set([
  'euh',
  'euhh',
  'euuh',
  'heu',
  'heuu',
  'hum',
  'humm',
  'hmm',
  'hm',
  'mmh',
  'mh',
  'bah',
  'uh',
  'um',
  'uhm',
  'erm',
])

/** Texte d'un mot sans ponctuation, en minuscules. */
export function bareWord(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}'’-]+/gu, '')
    .replace(/^['’-]+|['’-]+$/g, '')
}

export function isFiller(text: string): boolean {
  return FILLERS.has(bareWord(text))
}

/** Pause minimale comptée comme un silence. */
export const SILENCE_MIN_MS = 1000
/** Marge gardée de part et d'autre d'un silence coupé, pour ne pas manger les mots. */
export const SILENCE_PAD_MS = 200

export interface Silence {
  start: number
  end: number
}

/** Pauses d'au moins `SILENCE_MIN_MS` entre les mots (y compris avant le premier). */
export function findSilences(words: Word[], durationMs?: number): Silence[] {
  const out: Silence[] = []
  let prev = 0
  for (const w of words) {
    if (w.start - prev >= SILENCE_MIN_MS) out.push({ start: prev, end: w.start })
    prev = Math.max(prev, w.end)
  }
  if (durationMs !== undefined && durationMs - prev >= SILENCE_MIN_MS)
    out.push({ start: prev, end: durationMs })
  return out
}

// ——— Lignes de sous-titres ———

const SENTENCE_END = /[.!?…]["»”)]?$/
const CLAUSE_END = /[,;:]["»”)]?$/
/** Durée maximale d'une ligne de sous-titre. */
export const MAX_LINE_MS = 7000
/** Une pause plus longue ouvre une nouvelle ligne. */
const LINE_GAP_MS = 1200

export function joinWords(words: { text: string }[]): string {
  return words
    .map((w) => w.text)
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Regroupe les mots en lignes de sous-titres : coupure en fin de phrase, sur une pause,
 * au-delà de deux rangées de `maxChars` caractères ou de 7 s, de préférence après une virgule.
 */
export function buildLines(
  words: Word[],
  maxChars: number = DEFAULT_STYLE.maxChars,
): CaptionLine[] {
  const limit = maxChars * 2
  const lines: CaptionLine[] = []
  let cur: Word[] = []
  const flush = () => {
    if (!cur.length) return
    const text = joinWords(cur)
    if (text)
      lines.push({ id: `l${lines.length}`, start: cur[0]!.start, end: cur.at(-1)!.end, text })
    cur = []
  }
  for (const w of words) {
    const last = cur.at(-1)
    if (last) {
      const text = joinWords([...cur, w])
      const tooLong = text.length > limit || w.end - cur[0]!.start > MAX_LINE_MS
      if (w.start - last.end >= LINE_GAP_MS) flush()
      else if (tooLong) {
        // Recule jusqu'à la dernière virgule de la ligne, si elle laisse une ligne assez longue.
        const comma = cur.findLastIndex((x) => CLAUSE_END.test(x.text.trim()))
        if (
          comma >= 0 &&
          comma < cur.length - 1 &&
          joinWords(cur.slice(0, comma + 1)).length >= limit / 3
        ) {
          const rest = cur.slice(comma + 1)
          cur = cur.slice(0, comma + 1)
          flush()
          cur = rest
        } else flush()
      }
    }
    cur.push(w)
    if (SENTENCE_END.test(w.text.trim())) flush()
  }
  flush()
  return lines
}

/** Coupe le texte d'une ligne en deux rangées d'au plus `maxChars` caractères si possible. */
export function wrapCaption(text: string, maxChars: number): string[] {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= maxChars) return [t]
  const words = t.split(' ')
  let best = -1
  let bestScore = Infinity
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ')
    const b = words.slice(i).join(' ')
    const longest = Math.max(a.length, b.length)
    // Rangées équilibrées, de préférence après une ponctuation.
    const score = longest + (longest > maxChars ? 1000 : 0) - (/[,;:.!?…]$/.test(a) ? 8 : 0)
    if (score < bestScore) {
      bestScore = score
      best = i
    }
  }
  if (best < 0) return [t]
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

// ——— Montage ———

export interface Clip {
  id: string
  /** Piste source : `self` ou la clé d'un clip ajouté (voir `EditPlan.sources`). */
  track: string
  start: number
  end: number
}

/** Vidéo ajoutée au montage depuis la bibliothèque (copie interne de son fichier). */
export interface ClipSource {
  videoId: string
  title: string
  durationMs: number
}

export interface EditPlan {
  clips: Clip[]
  /** Mots coupés à la main, sous la forme `piste:idDuMot`. */
  cutWords: string[]
  cutFillers: boolean
  cutSilences: boolean
  sources: Record<string, ClipSource>
  /** Zooms (lot 7) sur la vidéo d'origine, en temps source ; absent : jamais proposés. */
  zooms?: Zoom[]
}

export function initialPlan(durationMs: number): EditPlan {
  return {
    clips: [{ id: 'c0', track: SELF, start: 0, end: durationMs }],
    cutWords: [],
    cutFillers: false,
    cutSilences: false,
    sources: {},
  }
}

export interface Segment {
  track: string
  start: number
  end: number
  /** Position du début du segment dans la vidéo finale. */
  outStart: number
  clipId: string
}

/** Durée minimale d'un morceau gardé (en dessous, il est retiré). */
const MIN_PIECE_MS = 80

function subtract(range: [number, number], cuts: [number, number][]): [number, number][] {
  let pieces: [number, number][] = [range]
  for (const [a, b] of cuts) {
    const next: [number, number][] = []
    for (const [s, e] of pieces) {
      if (b <= s || a >= e) next.push([s, e])
      else {
        if (a > s) next.push([s, a])
        if (b < e) next.push([b, e])
      }
    }
    pieces = next
  }
  return pieces.filter(([s, e]) => e - s >= MIN_PIECE_MS)
}

/** Plages retirées d'une piste par les coupes du montage. */
export function cutRanges(plan: EditPlan, track: string, words: Word[]): [number, number][] {
  const cuts: [number, number][] = []
  const manual = new Set(plan.cutWords)
  for (const w of words) {
    if (manual.has(`${track}:${w.id}`) || (plan.cutFillers && isFiller(w.text)))
      cuts.push([w.start, w.end])
  }
  if (plan.cutSilences)
    for (const s of findSilences(words))
      if (s.end - s.start > 2 * SILENCE_PAD_MS)
        cuts.push([s.start + (s.start === 0 ? 0 : SILENCE_PAD_MS), s.end - SILENCE_PAD_MS])
  return cuts.sort((a, b) => a[0] - b[0])
}

/** Segments de la vidéo finale, dans l'ordre. */
export function planSegments(plan: EditPlan, tracks: Record<string, Track>): Segment[] {
  const out: Segment[] = []
  let t = 0
  const cache = new Map<string, [number, number][]>()
  for (const clip of plan.clips) {
    let cuts = cache.get(clip.track)
    if (!cuts) {
      cuts = cutRanges(plan, clip.track, tracks[clip.track]?.words ?? [])
      cache.set(clip.track, cuts)
    }
    for (const [s, e] of subtract([clip.start, clip.end], cuts)) {
      out.push({ track: clip.track, start: s, end: e, outStart: t, clipId: clip.id })
      t += e - s
    }
  }
  return out
}

export function segmentsDuration(segments: Segment[]): number {
  const last = segments.at(-1)
  return last ? last.outStart + last.end - last.start : 0
}

/** Segments d'une vidéo sans montage. */
export function identitySegments(durationMs: number): Segment[] {
  return [{ track: SELF, start: 0, end: durationMs, outStart: 0, clipId: 'c0' }]
}

/** Temps de la vidéo finale correspondant à un instant d'une piste (null s'il est coupé). */
export function toOutput(segments: Segment[], track: string, t: number): number | null {
  for (const s of segments)
    if (s.track === track && t >= s.start && t <= s.end) return s.outStart + t - s.start
  return null
}

/** Piste et instant d'origine d'un temps de la vidéo finale. */
export function fromOutput(segments: Segment[], t: number): { track: string; t: number } | null {
  if (!segments.length) return null
  for (const s of segments) {
    if (t < s.outStart + s.end - s.start)
      return { track: s.track, t: s.start + Math.max(0, t - s.outStart) }
  }
  const last = segments.at(-1)!
  return { track: last.track, t: last.end }
}

/** Partie visible d'une plage d'une piste dans la vidéo finale. */
export function mapRange(
  segments: Segment[],
  track: string,
  start: number,
  end: number,
): { start: number; end: number } | null {
  let lo = Infinity
  let hi = -Infinity
  for (const s of segments) {
    if (s.track !== track) continue
    const a = Math.max(start, s.start)
    const b = Math.min(end, s.end)
    if (b <= a) continue
    lo = Math.min(lo, s.outStart + a - s.start)
    hi = Math.max(hi, s.outStart + b - s.start)
  }
  return hi > lo ? { start: lo, end: hi } : null
}

/**
 * Position d'un mot dans la vidéo finale (null s'il est coupé). Whisper donne parfois une
 * durée nulle aux mots très courts (« d' », « de ») : ils suivent alors l'instant où ils sont dits.
 */
export function mapWord(
  segments: Segment[],
  track: string,
  w: { start: number; end: number },
): { start: number; end: number } | null {
  if (w.end > w.start) return mapRange(segments, track, w.start, w.end)
  const t = toOutput(segments, track, w.start)
  return t === null ? null : { start: t, end: t }
}

/** Ligne affichée dans la vidéo finale, reliée à sa ligne d'origine. */
export interface OutputLine extends CaptionLine {
  track: string
}

/** Texte d'une ligne non corrigée : ses mots encore présents dans la vidéo finale. */
function visibleText(line: CaptionLine, track: string, words: Word[], segments: Segment[]) {
  if (line.edited) return line.text
  const inLine = words.filter((w) => w.start >= line.start - 1 && w.end <= line.end + 1)
  if (!inLine.length) return line.text
  const kept = inLine.filter((w) => mapWord(segments, track, w))
  return joinWords(kept)
}

/** Sous-titres de la vidéo finale, triés. */
export function outputLines(tracks: Record<string, Track>, segments: Segment[]): OutputLine[] {
  const out: OutputLine[] = []
  for (const [track, data] of Object.entries(tracks)) {
    for (const line of data.lines) {
      const r = mapRange(segments, track, line.start, line.end)
      if (!r) continue
      const text = visibleText(line, track, data.words, segments)
      if (!text.trim()) continue
      out.push({ ...line, track, start: Math.round(r.start), end: Math.round(r.end), text })
    }
  }
  return out.sort((a, b) => a.start - b.start || a.end - b.end)
}

/** Mots de la vidéo finale (recherche, édition par la transcription). */
export function outputWords(
  tracks: Record<string, Track>,
  segments: Segment[],
): (Word & { track: string })[] {
  const out: (Word & { track: string })[] = []
  for (const [track, data] of Object.entries(tracks))
    for (const w of data.words) {
      const r = mapWord(segments, track, w)
      if (r) out.push({ ...w, track, start: Math.round(r.start), end: Math.round(r.end) })
    }
  return out.sort((a, b) => a.start - b.start)
}

// ——— Édition des sous-titres (écran 4) ———

let idCounter = 0
export function newId(prefix: string): string {
  idCounter = (idCounter + 1) % 1_000_000
  return `${prefix}${Date.now().toString(36)}${idCounter.toString(36)}`
}

function updateTrack(
  tracks: Record<string, Track>,
  track: string,
  fn: (lines: CaptionLine[]) => CaptionLine[],
): Record<string, Track> {
  const t = tracks[track] ?? { words: [], lines: [] }
  return { ...tracks, [track]: { ...t, lines: fn(t.lines).sort((a, b) => a.start - b.start) } }
}

export function editLineText(
  tracks: Record<string, Track>,
  ref: { track: string; id: string },
  text: string,
): Record<string, Track> {
  return updateTrack(tracks, ref.track, (lines) =>
    lines.map((l) => (l.id === ref.id ? { ...l, text, edited: true } : l)),
  )
}

export function removeLine(
  tracks: Record<string, Track>,
  ref: { track: string; id: string },
): Record<string, Track> {
  return updateTrack(tracks, ref.track, (lines) => lines.filter((l) => l.id !== ref.id))
}

/**
 * Scinde une ligne en deux au milieu de ses mots ; les temps suivent les mots si la ligne
 * n'a pas été corrigée, sinon le milieu de la ligne.
 */
export function splitLine(
  tracks: Record<string, Track>,
  ref: { track: string; id: string },
  displayed: string,
): Record<string, Track> {
  const data = tracks[ref.track]
  const line = data?.lines.find((l) => l.id === ref.id)
  if (!data || !line) return tracks
  const parts = displayed.trim().split(/\s+/)
  if (parts.length < 2) return tracks
  const half = Math.ceil(parts.length / 2)
  const words = data.words.filter((w) => w.start >= line.start - 1 && w.end <= line.end + 1)
  let mid = Math.round((line.start + line.end) / 2)
  if (!line.edited && words.length >= 2) {
    const k = Math.min(words.length - 1, Math.round((half / parts.length) * words.length))
    mid = words[k]!.start
  }
  const a: CaptionLine = {
    id: newId('l'),
    start: line.start,
    end: mid,
    text: parts.slice(0, half).join(' '),
    edited: true,
  }
  const b: CaptionLine = {
    id: newId('l'),
    start: mid,
    end: line.end,
    text: parts.slice(half).join(' '),
    edited: true,
  }
  return updateTrack(tracks, ref.track, (lines) =>
    lines.flatMap((l) => (l.id === ref.id ? [a, b] : [l])),
  )
}

/** Ajoute une ligne de 4 s à un instant de la vidéo finale. */
export function addLineAt(
  tracks: Record<string, Track>,
  segments: Segment[],
  outT: number,
  text: string,
  id: string = newId('l'),
): { tracks: Record<string, Track>; id: string } {
  const at = fromOutput(segments, outT) ?? { track: SELF, t: outT }
  const seg = segments.find((s) => s.track === at.track && at.t >= s.start && at.t <= s.end)
  const end = Math.min(seg ? seg.end : at.t + 4000, at.t + 4000)
  const line: CaptionLine = { id, start: at.t, end: Math.max(end, at.t + 500), text, edited: true }
  return { tracks: updateTrack(tracks, at.track, (lines) => [...lines, line]), id: line.id }
}

/** Remplace partout (insensible à la casse et aux accents). Renvoie le nombre de remplacements. */
export function replaceAll(
  tracks: Record<string, Track>,
  segments: Segment[],
  search: string,
  replacement: string,
): { tracks: Record<string, Track>; count: number } {
  if (!search.trim()) return { tracks, count: 0 }
  let count = 0
  let next = tracks
  for (const line of outputLines(tracks, segments)) {
    const ranges = findMatches(line.text, search)
    if (!ranges.length) continue
    let text = ''
    let at = 0
    for (const [a, b] of ranges) {
      text += line.text.slice(at, a) + replacement
      at = b
    }
    text += line.text.slice(at)
    count += ranges.length
    next = editLineText(next, line, text)
  }
  return { tracks: next, count }
}

// ——— Recherche ———

/** Minuscules sans accents, longueur conservée caractère par caractère. */
export function fold(text: string): string {
  let out = ''
  for (const ch of text) {
    const base = ch.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    out += base.length === ch.length ? base : ch
  }
  return out.replace(/’/g, "'")
}

/** Positions [début, fin[ des occurrences de `query` dans `text`. */
export function findMatches(text: string, query: string): [number, number][] {
  const q = fold(query.trim())
  if (!q) return []
  const t = fold(text)
  const out: [number, number][] = []
  let i = t.indexOf(q)
  while (i >= 0) {
    out.push([i, i + q.length])
    i = t.indexOf(q, i + q.length)
  }
  return out
}

/** Extrait autour de la première occurrence (≈ `width` caractères). */
export function excerpt(
  text: string,
  range: [number, number],
  width = 90,
): { text: string; highlight: [number, number] } {
  const [a, b] = range
  const room = Math.max(0, width - (b - a))
  let start = Math.max(0, a - Math.floor(room / 2))
  let end = Math.min(text.length, b + (room - (a - start)))
  start = Math.max(0, Math.min(start, end - width))
  if (start > 0) {
    const sp = text.indexOf(' ', start)
    if (sp >= 0 && sp < a) start = sp + 1
  }
  if (end < text.length) {
    const sp = text.lastIndexOf(' ', end)
    if (sp > b) end = sp
  }
  const pre = start > 0 ? '…' : ''
  const post = end < text.length ? '…' : ''
  return {
    text: pre + text.slice(start, end) + post,
    highlight: [a - start + pre.length, b - start + pre.length],
  }
}

// ——— Formats ———

function pad(n: number, w = 2) {
  return String(n).padStart(w, '0')
}

export function srtTime(ms: number): string {
  const t = Math.max(0, Math.round(ms))
  const h = Math.floor(t / 3_600_000)
  const m = Math.floor((t % 3_600_000) / 60_000)
  const s = Math.floor((t % 60_000) / 1000)
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(t % 1000, 3)}`
}

/** Fichier SubRip (.srt), numéroté à partir de 1, texte en deux rangées au plus. */
export function toSrt(lines: CaptionLine[], maxChars: number = DEFAULT_STYLE.maxChars): string {
  const out: string[] = []
  let n = 0
  for (const l of [...lines].sort((a, b) => a.start - b.start)) {
    const text = l.text.replace(/\s+/g, ' ').trim()
    if (!text) continue
    n += 1
    out.push(
      `${n}\n${srtTime(l.start)} --> ${srtTime(Math.max(l.end, l.start + 1))}\n${wrapCaption(text, maxChars).join('\n')}\n`,
    )
  }
  return out.join('\n')
}

/** Texte brut de la transcription (« Copier »). */
export function plainText(lines: CaptionLine[]): string {
  return lines
    .map((l) => l.text.trim())
    .filter(Boolean)
    .join('\n')
}

/** Code de langue → nom affiché. */
export const LANGUAGES: Record<string, string> = {
  get fr() {
    return t('commun.langueFr')
  },
  get en() {
    return t('commun.langueEn')
  },
  get es() {
    return t('commun.langueEs')
  },
  get de() {
    return t('commun.langueDe')
  },
  get it() {
    return t('commun.langueIt')
  },
  get pt() {
    return t('commun.languePt')
  },
  get nl() {
    return t('commun.langueNl')
  },
  get ar() {
    return t('commun.langueAr')
  },
}

export function languageName(code: string): string {
  return LANGUAGES[code] ?? code.toUpperCase()
}

/** Pistes d'une vidéo montée ramenées à une seule (copie d'une vidéo, « Dupliquer »). */
export function flattenTracks(tracks: Record<string, Track>, segments: Segment[]): Track {
  return {
    words: outputWords(tracks, segments).map(({ track: _t, ...w }, i) => ({ ...w, id: `w${i}` })),
    lines: outputLines(tracks, segments).map(({ track: _t, ...l }, i) => ({ ...l, id: `l${i}` })),
  }
}

// ——— État de la transcription (processus principal → fenêtres) ———

export type ModelState = 'absent' | 'downloading' | 'ready' | 'error'

export interface ModelStatus {
  state: ModelState
  /** Octets reçus et taille totale (≈ 250 Mo). */
  received: number
  total: number
  error: string | null
}

export interface JobStatus {
  state: 'queued' | 'running' | 'error'
  /** Avancement de 0 à 1 pendant la transcription. */
  progress: number
  error: string | null
}

export interface TranscriptionStatus {
  model: ModelStatus
  /** Transcriptions en attente, en cours ou échouées, par vidéo. */
  jobs: Record<string, JobStatus>
}
