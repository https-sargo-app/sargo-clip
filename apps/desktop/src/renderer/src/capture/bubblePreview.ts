import type { BubbleLook } from './bubbleRender'
import type { SegmentationState } from './bubbleFx'
import type { InsertableStreams } from './compositor'

export type BubblePreviewMessage =
  | {
      type: 'init'
      canvas: OffscreenCanvas
      look: BubbleLook
      /** Taille du canevas en pixels physiques. */
      size: { width: number; height: number }
    }
  | { type: 'camera'; camera: ReadableStream<VideoFrame> | null }
  | { type: 'look'; look: BubbleLook }
  | { type: 'size'; size: { width: number; height: number } }
  | { type: 'image'; image: ImageBitmap | null }
  | { type: 'close' }

/** Aperçu de la bulle dessiné par un worker dans le canevas de la fenêtre de la bulle. */
export class BubblePreview {
  private readonly worker: Worker
  private closed = false

  constructor(
    canvas: HTMLCanvasElement,
    look: BubbleLook,
    size: { width: number; height: number },
    onSegmentation: (state: SegmentationState) => void,
  ) {
    this.worker = new Worker(new URL('./bubblePreview.worker.ts', import.meta.url), {
      type: 'module',
    })
    this.worker.onmessage = (e: MessageEvent<{ type: string; state: SegmentationState }>) => {
      if (e.data?.type === 'segmentation') onSegmentation(e.data.state)
    }
    const offscreen = canvas.transferControlToOffscreen()
    this.post({ type: 'init', canvas: offscreen, look, size }, [offscreen])
  }

  private post(msg: BubblePreviewMessage, transfer: Transferable[] = []) {
    if (!this.closed) this.worker.postMessage(msg, transfer)
  }

  setCamera(track: MediaStreamTrack | null) {
    const { MediaStreamTrackProcessor: Processor } = globalThis as unknown as InsertableStreams
    const frames = track ? new Processor({ track }).readable : null
    this.post({ type: 'camera', camera: frames }, frames ? [frames] : [])
  }

  setLook(look: BubbleLook) {
    this.post({ type: 'look', look })
  }

  setSize(size: { width: number; height: number }) {
    this.post({ type: 'size', size })
  }

  setImage(image: ImageBitmap | null) {
    if (this.closed) return image?.close()
    this.post({ type: 'image', image }, image ? [image] : [])
  }

  close() {
    this.post({ type: 'close' })
    this.closed = true
    setTimeout(() => this.worker.terminate(), 500)
  }
}

/** Image de fond de la bulle, lue dans le profil et décodée. */
export async function loadBubbleImage(file: string): Promise<ImageBitmap | null> {
  const data = await window.sargo.bubble.image(file)
  if (!data) return null
  return createImageBitmap(new Blob([data])).catch(() => null)
}
