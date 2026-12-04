import { needsSegmentation } from '../../../shared/bubble'
import type { BubbleAssets, BubbleLook, FrameSource } from './bubbleRender'
import type { Segmenter } from './segmenter'

export type SegmentationState = 'idle' | 'loading' | 'ready' | 'failed'

/**
 * Ressources du rendu de la bulle dans un worker : détourage chargé à la première
 * demande d'un fond, image de fond, canevas de travail.
 */
export class BubbleFx {
  private segmenter: Segmenter | null = null
  private state: SegmentationState = 'idle'
  private image: ImageBitmap | null = null
  private canvas: OffscreenCanvas | null = null

  constructor(
    private readonly load: () => Promise<Segmenter>,
    private readonly onState: (state: SegmentationState) => void = () => undefined,
  ) {}

  setImage(image: ImageBitmap | null) {
    this.image?.close()
    this.image = image
  }

  /** Ressources pour dessiner une bulle de `width`×`height` avec cette apparence. */
  assets(
    camera: FrameSource,
    look: BubbleLook,
    width: number,
    height: number,
    now: number,
  ): BubbleAssets {
    let mask: CanvasImageSource | null = null
    if (needsSegmentation(look.background)) {
      if (this.state === 'idle') this.start()
      if (this.segmenter) mask = this.segmenter.update(camera, width, height, now)
    }
    return {
      mask,
      image: this.image,
      scratch: (w, h) => {
        if (!this.canvas) this.canvas = new OffscreenCanvas(w, h)
        else if (this.canvas.width !== w || this.canvas.height !== h) {
          this.canvas.width = w
          this.canvas.height = h
        }
        return this.canvas
      },
    }
  }

  private start() {
    this.setState('loading')
    this.load().then(
      (segmenter) => {
        if (this.state !== 'loading') return segmenter.close()
        this.segmenter = segmenter
        this.setState('ready')
      },
      (err: unknown) => {
        console.warn('Détourage indisponible :', err)
        this.setState('failed')
      },
    )
  }

  private setState(state: SegmentationState) {
    this.state = state
    this.onState(state)
  }

  close() {
    this.segmenter?.close()
    this.segmenter = null
    this.setImage(null)
    this.state = 'idle'
  }
}
