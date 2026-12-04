/**
 * Lot 10 — micro pendant l'enregistrement : vu-mètre de la barre de contrôle et alerte
 * « Micro muet ? » quand aucun son n'arrive. Niveaux sur l'échelle de `rmsLevel`
 * (0–1, voix ≈ 0,5).
 */

/** Un niveau du micro toutes les 200 ms vers la barre. */
export const MIC_LEVEL_MS = 200
/**
 * Silence numérique (≈ −70 dBFS) : micro coupé, débranché ou mauvais micro choisi. Une pièce
 * calme, même avec la réduction du bruit, reste au-dessus.
 */
export const MUTE_LEVEL = 0.002
/** Durée de silence avant l'alerte. */
export const MUTE_AFTER_MS = 8000
/** Barres du vu-mètre de la barre de contrôle. */
export const MIC_BARS = 5

/** Silence cumulé après un nouveau niveau (remis à zéro dès qu'un son arrive). */
export function nextSilence(silentMs: number, level: number, stepMs = MIC_LEVEL_MS): number {
  return Number.isFinite(level) && level >= MUTE_LEVEL ? 0 : silentMs + stepMs
}

/** Barres allumées pour un niveau (une voix normale en allume 3 ou 4). */
export function micBars(level: number): number {
  if (!Number.isFinite(level) || level < 0.01) return 0
  return Math.max(1, Math.min(MIC_BARS, Math.ceil((level / 0.7) * MIC_BARS)))
}
