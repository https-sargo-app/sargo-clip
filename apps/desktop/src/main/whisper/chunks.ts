/** Découpage du son (16 kHz mono) en fenêtres d'au plus 30 s pour Whisper. */

export const SAMPLE_RATE = 16_000
/** Longueur maximale d'une fenêtre (Whisper lit 30 s à la fois). */
const MAX_WINDOW_S = 29
/** On coupe au moment le plus calme entre 18 s et 29 s, pour ne pas couper un mot. */
const MIN_WINDOW_S = 18
const FRAME = SAMPLE_RATE / 10 // 100 ms

/** Volume moyen (RMS) d'une portion du signal. */
export function rms(audio: Float32Array, start: number, end: number): number {
  let sum = 0
  const n = Math.max(1, end - start)
  for (let i = start; i < end; i++) sum += audio[i]! * audio[i]!
  return Math.sqrt(sum / n)
}

export interface Window {
  start: number
  end: number
}

/** Fenêtres consécutives couvrant tout le signal (indices en échantillons). */
export function splitWindows(audio: Float32Array): Window[] {
  const out: Window[] = []
  const max = MAX_WINDOW_S * SAMPLE_RATE
  const min = MIN_WINDOW_S * SAMPLE_RATE
  let start = 0
  while (start < audio.length) {
    if (audio.length - start <= max) {
      out.push({ start, end: audio.length })
      break
    }
    let best = start + max
    let bestRms = Infinity
    for (let at = start + min; at + FRAME <= start + max; at += FRAME) {
      const v = rms(audio, at, at + FRAME)
      if (v < bestRms) {
        bestRms = v
        best = at + FRAME / 2
      }
    }
    out.push({ start, end: best })
    start = best
  }
  return out
}

/** En dessous de ce volume, une fenêtre est considérée comme silencieuse (pas de transcription). */
export const SILENT_RMS = 0.003
