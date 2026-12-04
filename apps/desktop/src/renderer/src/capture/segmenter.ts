import { ImageSegmenter } from '@mediapipe/tasks-vision'
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_module_internal.js?url'
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_module_internal.wasm?url'
import modelAssetPath from '../assets/selfie_segmenter.tflite?url'
import { coverCrop } from '../../../shared/composition'
import type { FrameSource } from './bubbleRender'

/*
 * Détourage de la personne filmée (MediaPipe, modèle « selfie segmenter », Apache 2.0).
 * Le moteur WebAssembly et le modèle sont livrés avec l'application : rien n'est
 * téléchargé. Utilisé dans les workers (compositeur et aperçu de la bulle).
 */

/** Côté le plus long de l'image analysée (le modèle travaille en 256 × 256). */
const INPUT_PX = 256
/** Cadence du détourage : le dernier masque sert entre deux analyses. */
const SEGMENT_FPS = 15

export interface Segmenter {
  /**
   * Masque de la personne pour la caméra recadrée au format `width`×`height`
   * (alpha : 1 = personne). Recalculé au plus `SEGMENT_FPS` fois par seconde.
   */
  update(camera: FrameSource, width: number, height: number, now: number): OffscreenCanvas | null
  close(): void
}

export async function createSegmenter(): Promise<Segmenter> {
  const segmenter = await ImageSegmenter.createFromOptions(
    { wasmLoaderPath, wasmBinaryPath },
    {
      baseOptions: { modelAssetPath, delegate: 'CPU' },
      runningMode: 'VIDEO',
      outputConfidenceMasks: true,
      outputCategoryMask: false,
    },
  )
  let input: OffscreenCanvas | null = null
  let mask: OffscreenCanvas | null = null
  let pixels: ImageData | null = null
  let last = -Infinity
  let timestamp = 0

  return {
    update(camera, width, height, now) {
      if (camera.displayWidth <= 0 || camera.displayHeight <= 0) return mask
      const scale = INPUT_PX / Math.max(width, height)
      const iw = Math.max(16, Math.round(width * scale))
      const ih = Math.max(16, Math.round(height * scale))
      const resized = !mask || mask.width !== iw || mask.height !== ih
      if (!resized && now - last < 1000 / SEGMENT_FPS) return mask
      last = now
      if (!input || input.width !== iw || input.height !== ih) input = new OffscreenCanvas(iw, ih)
      const ictx = input.getContext('2d', { willReadFrequently: false })
      if (!ictx) return mask
      const crop = coverCrop(camera.displayWidth, camera.displayHeight, iw, ih)
      ictx.drawImage(
        camera as unknown as CanvasImageSource,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        iw,
        ih,
      )
      timestamp = Math.max(timestamp + 1, Math.round(now))
      segmenter.segmentForVideo(input, timestamp, (result) => {
        const confidence = result.confidenceMasks?.[0]
        if (!confidence) return
        const values = confidence.getAsFloat32Array()
        const mw = confidence.width
        const mh = confidence.height
        if (!pixels || pixels.width !== mw || pixels.height !== mh) pixels = new ImageData(mw, mh)
        const data = pixels.data
        for (let i = 0; i < values.length; i++) data[i * 4 + 3] = Math.round(values[i]! * 255)
        if (!mask || mask.width !== mw || mask.height !== mh) mask = new OffscreenCanvas(mw, mh)
        mask.getContext('2d')?.putImageData(pixels, 0, 0)
      })
      return mask
    },
    close() {
      segmenter.close()
    },
  }
}
