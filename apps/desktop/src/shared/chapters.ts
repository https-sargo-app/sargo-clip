import { t } from './i18n'
import { formatDuration } from './recorder'
import { fromOutput, SELF, toOutput, type Segment } from './transcript'

/**
 * Lot 8 — chapitres, tags et repères. Les chapitres sont placés sur la vidéo d'origine (temps
 * source de la piste `self`, comme les zooms) : un montage les déplace ou les masque sans les
 * perdre, « Revenir à l'original » les retrouve tels quels.
 */

export interface Chapter {
  id: string
  /** Instant de la vidéo d'origine (ms). */
  t: number
  title: string
}

/** Chapitre tel qu'affiché : instant dans la vidéo finale (montage appliqué). */
export interface ShownChapter extends Chapter {
  out: number
}

export const CHAPTER_TITLE_MAX = 100
export const CHAPTERS_MAX = 100
/** Deux chapitres plus proches que cela : le second est ignoré. */
export const CHAPTER_MIN_GAP_MS = 1000
export const TAG_MAX_LENGTH = 32
export const TAGS_MAX = 20

/** Titre d'un repère posé pendant l'enregistrement. */
export const markerTitle = (n: number) => t('commun.repere', { n })

/** Liste reçue de l'extérieur (fenêtres, fichier) → chapitres valides, triés, bornés. */
export function normalizeChapters(raw: unknown, durationMs: number): Chapter[] {
  if (!Array.isArray(raw)) return []
  const list: Chapter[] = []
  for (const c of raw as unknown[]) {
    if (typeof c !== 'object' || c === null) continue
    const { id, t, title } = c as Record<string, unknown>
    if (typeof id !== 'string' || !id || id.length > 64) continue
    if (typeof t !== 'number' || !Number.isFinite(t)) continue
    if (typeof title !== 'string') continue
    list.push({
      id,
      t: Math.round(Math.min(Math.max(0, t), Math.max(0, durationMs))),
      title: title.replace(/\s+/g, ' ').trim().slice(0, CHAPTER_TITLE_MAX),
    })
  }
  list.sort((a, b) => a.t - b.t)
  const out: Chapter[] = []
  const ids = new Set<string>()
  for (const c of list) {
    if (ids.has(c.id)) continue
    const prev = out.at(-1)
    if (prev && c.t - prev.t < CHAPTER_MIN_GAP_MS) continue
    ids.add(c.id)
    out.push(c)
  }
  return out.slice(0, CHAPTERS_MAX)
}

/** Chapitres visibles dans la vidéo finale (ceux d'un passage coupé sont masqués). */
export function shownChapters(chapters: readonly Chapter[], segments: Segment[]): ShownChapter[] {
  return chapters
    .flatMap((c) => {
      const out = toOutput(segments, SELF, c.t)
      return out === null ? [] : [{ ...c, out }]
    })
    .sort((a, b) => a.out - b.out)
}

/** Chapitre en cours à l'instant `out` de la vidéo finale. */
export function chapterAt(chapters: readonly ShownChapter[], out: number): ShownChapter | null {
  let cur: ShownChapter | null = null
  for (const c of chapters) if (c.out <= out + 1) cur = c
  return cur
}

/**
 * Instant de la vidéo d'origine pour un nouveau chapitre placé à `out` dans la vidéo finale.
 * Sur un clip ajouté : début du passage suivant de la vidéo d'origine (sinon fin du précédent).
 */
export function sourceTimeAt(segments: Segment[], out: number): number | null {
  const at = fromOutput(segments, out)
  if (!at) return null
  if (at.track === SELF) return at.t
  const next = segments.find((s) => s.track === SELF && s.outStart >= out)
  if (next) return next.start
  const prev = segments.filter((s) => s.track === SELF && s.outStart < out).at(-1)
  return prev ? prev.end : null
}

/**
 * Texte à coller dans une description (« 0:00 Introduction », un chapitre par ligne). Les
 * plateformes vidéo demandent un premier chapitre à 0:00 : il est ajouté au besoin.
 */
export function chaptersText(chapters: readonly ShownChapter[]): string {
  const lines = chapters.map(
    (c) => `${formatDuration(c.out)} ${c.title || t('commun.chapitreSansTitre')}`,
  )
  if (chapters.length && chapters[0]!.out >= 1000)
    lines.unshift(`0:00 ${t('commun.chapitreIntroduction')}`)
  return lines.join('\n')
}

/** Tag saisi (« #Démo client ») → forme enregistrée (« démo-client ») ; null s'il est vide. */
export function normalizeTag(raw: string): string | null {
  // Minuscules indépendantes de la langue de l'interface : un même tag reste identique.
  const tag = raw
    .trim()
    .replace(/^#+/, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[#,]/g, '')
    .toLowerCase()
    .slice(0, TAG_MAX_LENGTH)
    .replace(/-+$/, '')
  return tag || null
}

/** Tags valides, sans doublon, 20 au plus. */
export function normalizeTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  const out: string[] = []
  for (const t of raw as unknown[]) {
    if (typeof t !== 'string') continue
    const tag = normalizeTag(t)
    if (tag && !out.includes(tag)) out.push(tag)
  }
  return out.slice(0, TAGS_MAX)
}
