/**
 * « Revenir en arrière et rogner » pendant l'enregistrement (écran 2) : la fin de la prise est
 * retirée de la vidéo, mais reste dans le fichier WebM jusqu'à l'arrêt (rognage récupérable).
 * Calculs purs, en millisecondes de temps enregistré (pauses exclues, comme dans le WebM).
 */

/** Passage retiré de la vidéo, en temps enregistré. */
export interface Cut {
  fromMs: number
  toMs: number
}

/** Un rognage : `ms` de contenu gardé retirés depuis la fin de la prise, à `atMs`. */
export interface Trim {
  atMs: number
  ms: number
}

/** Coupes triées, fusionnées quand elles se touchent ou se chevauchent. */
export function mergeCuts(cuts: readonly Cut[]): Cut[] {
  const sorted = cuts
    .filter((c) => c.toMs > c.fromMs)
    .map((c) => ({ fromMs: Math.max(0, c.fromMs), toMs: c.toMs }))
    .sort((a, b) => a.fromMs - b.fromMs)
  const out: Cut[] = []
  for (const c of sorted) {
    const last = out.at(-1)
    if (last && c.fromMs <= last.toMs) last.toMs = Math.max(last.toMs, c.toMs)
    else out.push({ ...c })
  }
  return out
}

/** Durée totale retirée. */
export function cutMs(cuts: readonly Cut[]): number {
  return mergeCuts(cuts).reduce((sum, c) => sum + c.toMs - c.fromMs, 0)
}

/**
 * Retire les `ms` dernières millisecondes de contenu gardé d'une prise longue de `endMs`
 * (en sautant les passages déjà retirés).
 */
export function trimEnd(cuts: readonly Cut[], endMs: number, ms: number): Cut[] {
  const merged = mergeCuts(cuts).filter((c) => c.fromMs < endMs)
  let remaining = Math.max(0, ms)
  let t = Math.max(0, endMs)
  const added: Cut[] = []
  for (let i = merged.length - 1; i >= -1 && remaining > 0; i--) {
    const floor = i >= 0 ? Math.min(merged[i]!.toMs, t) : 0
    const take = Math.min(remaining, t - floor)
    if (take > 0) added.push({ fromMs: t - take, toMs: t })
    remaining -= take
    if (i >= 0) t = merged[i]!.fromMs
  }
  return mergeCuts([...merged, ...added])
}

/** Coupes résultant d'une suite de rognages (dans l'ordre où ils ont été faits). */
export function cutsOf(trims: readonly Trim[]): Cut[] {
  return trims.reduce<Cut[]>((cuts, t) => trimEnd(cuts, t.atMs, t.ms), [])
}

/**
 * Instant de la vidéo finale correspondant à `t` (temps enregistré) : null si ce passage a été
 * rogné, sinon décalé de tout ce qui a été retiré avant.
 */
export function recordedToFinal(cuts: readonly Cut[], t: number): number | null {
  let removed = 0
  for (const c of mergeCuts(cuts)) {
    if (t < c.fromMs) break
    if (t < c.toMs) return null
    removed += c.toMs - c.fromMs
  }
  return t - removed
}

/** Passages gardés d'une prise longue de `totalMs`, en secondes (conversion ffmpeg). */
export function keptRanges(cuts: readonly Cut[], totalMs: number): [number, number][] {
  const out: [number, number][] = []
  let t = 0
  for (const c of mergeCuts(cuts)) {
    if (c.fromMs > t) out.push([t / 1000, Math.min(c.fromMs, totalMs) / 1000])
    t = Math.max(t, c.toMs)
  }
  if (t < totalMs) out.push([t / 1000, totalMs / 1000])
  return out.filter(([a, b]) => b > a)
}

/**
 * Barres de la forme d'onde du dialogue « Rogner » : niveaux du son (0–1, un par `binMs` de
 * temps enregistré) des seuls passages gardés, regroupés en `bars` barres (hauteur en %).
 */
export function waveBars(
  levels: readonly number[],
  binMs: number,
  cuts: readonly Cut[],
  bars: number,
): number[] {
  const merged = mergeCuts(cuts)
  const kept = levels.filter((_, i) => {
    const t = (i + 0.5) * binMs
    return !merged.some((c) => t >= c.fromMs && t < c.toMs)
  })
  return Array.from({ length: bars }, (_, b) => {
    if (kept.length === 0) return 0
    const from = Math.floor((b * kept.length) / bars)
    const to = Math.max(from + 1, Math.floor(((b + 1) * kept.length) / bars))
    const slice = kept.slice(from, Math.min(to, kept.length))
    const peak = slice.length ? Math.max(...slice) : 0
    return Math.round(Math.min(1, Math.max(0, peak)) * 100)
  })
}
