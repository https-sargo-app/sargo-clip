/**
 * Niveaux du son pendant l'enregistrement (forme d'onde du dialogue « Rogner ») : un niveau
 * (0–1) toutes les `LEVEL_BIN_MS` de temps enregistré.
 */

import { MIC_LEVEL_MS } from '../../../shared/mic'

export const LEVEL_BIN_MS = 100
/** Une heure de niveaux au plus. */
const MAX_LEVELS = 36_000

export interface LevelMeter {
  /**
   * Niveau (0–1) des `windowMs` dernières millisecondes : celui du passage le plus fort, pour
   * qu'un son bref entre deux relevés ne soit pas manqué.
   */
  level(windowMs: number): number
  close(): void
}

export type LevelMeterFactory = (track: MediaStreamTrack) => LevelMeter

/** Niveau d'un bloc d'échantillons : valeur efficace, amplifiée (voix ≈ 0,1 → 0,5). */
export function rmsLevel(samples: ArrayLike<number>): number {
  if (samples.length === 0) return 0
  let sum = 0
  for (let i = 0; i < samples.length; i++) sum += samples[i]! * samples[i]!
  return Math.min(1, Math.sqrt(sum / samples.length) * 5)
}

/** Échantillons d'un bloc de mesure (≈ 21 ms à 48 kHz). */
export const LEVEL_BLOCK = 1024

/**
 * Niveau du bloc le plus fort parmi les `span` derniers échantillons (blocs de `block`, en
 * partant de la fin) : un son bref compte, où qu'il tombe dans l'intervalle.
 */
export function peakLevel(samples: Float32Array, span: number, block = LEVEL_BLOCK): number {
  const start = Math.max(0, samples.length - Math.max(block, span))
  let peak = 0
  for (let end = samples.length; end > start; end -= block) {
    peak = Math.max(peak, rmsLevel(samples.subarray(Math.max(start, end - block), end)))
  }
  return peak
}

export const createLevelMeter: LevelMeterFactory = (track) => {
  const ctx = new AudioContext({ latencyHint: 'interactive' })
  const source = ctx.createMediaStreamSource(new MediaStream([track]))
  const analyser = ctx.createAnalyser()
  // Taille maximale (≈ 680 ms à 48 kHz) : couvre l'intervalle entre deux relevés.
  analyser.fftSize = 32768
  source.connect(analyser)
  const buffer = new Float32Array(analyser.fftSize)
  return {
    level(windowMs) {
      analyser.getFloatTimeDomainData(buffer)
      return peakLevel(buffer, Math.round((ctx.sampleRate * windowMs) / 1000))
    },
    close() {
      source.disconnect()
      void ctx.close().catch(() => undefined)
    },
  }
}

/** Relevé régulier des niveaux, seulement quand `active()` (enregistrement hors pause). */
export class LevelRecorder {
  readonly levels: number[] = []
  private timer: ReturnType<typeof setInterval> | null = null

  constructor(
    private readonly meter: LevelMeter | null,
    private readonly active: () => boolean,
  ) {}

  start() {
    this.stop()
    this.timer = setInterval(() => this.sample(), LEVEL_BIN_MS)
  }

  sample() {
    if (!this.active() || this.levels.length >= MAX_LEVELS) return
    this.levels.push(this.meter ? Math.round(this.meter.level(LEVEL_BIN_MS) * 100) / 100 : 0)
  }

  stop() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
  }

  close() {
    this.stop()
    this.meter?.close()
  }
}

/**
 * Lot 10 — niveau du micro seul (sans le son de l'ordinateur), transmis à la barre de
 * contrôle toutes les `MIC_LEVEL_MS` pendant l'enregistrement : vu-mètre et alerte « Micro muet ? ».
 */
export class MicMonitor {
  private timer: ReturnType<typeof setInterval> | null = null

  constructor(
    private readonly meter: LevelMeter,
    private readonly active: () => boolean,
    private readonly send: (level: number) => void,
  ) {}

  start() {
    this.close()
    this.timer = setInterval(() => this.sample(), MIC_LEVEL_MS)
  }

  sample() {
    if (this.active()) this.send(Math.round(this.meter.level(MIC_LEVEL_MS) * 10_000) / 10_000)
  }

  close() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
  }
}

/** Image en cours de la piste vidéo, en JPEG (aperçu du dialogue « Rogner ») ; null sinon. */
export async function snapshot(
  track: MediaStreamTrack,
  maxWidth = 1520,
): Promise<ArrayBuffer | null> {
  try {
    type Grabber = new (t: MediaStreamTrack) => { grabFrame(): Promise<ImageBitmap> }
    const Capture = (globalThis as unknown as { ImageCapture?: Grabber }).ImageCapture
    if (!Capture || typeof OffscreenCanvas === 'undefined') return null
    const bitmap = await new Capture(track).grabFrame()
    const scale = Math.min(1, maxWidth / Math.max(1, bitmap.width))
    const canvas = new OffscreenCanvas(
      Math.max(1, Math.round(bitmap.width * scale)),
      Math.max(1, Math.round(bitmap.height * scale)),
    )
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.82 })
    return await blob.arrayBuffer()
  } catch {
    return null
  }
}
