import { BubbleFx } from './bubbleFx'
import { DEFAULT_LOOK, drawBubbleContent, type BubbleLook } from './bubbleRender'
import type { BubblePreviewMessage } from './bubblePreview'
import { createSegmenter } from './segmenter'

/*
 * Aperçu de la bulle caméra (worker de la fenêtre de la bulle) : même rendu que la vidéo
 * (filtre, fond, miroir), dessiné dans le canevas de la bulle à chaque image de la caméra.
 * La forme, l'anneau et l'ombre sont appliqués par le CSS de la fenêtre.
 */

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<BubblePreviewMessage>) => void) | null
  postMessage(message: unknown): void
}

let canvas: OffscreenCanvas | null = null
let ctx: OffscreenCanvasRenderingContext2D | null = null
let look: BubbleLook = DEFAULT_LOOK
let size = { width: 0, height: 0 }
let reader: ReadableStreamDefaultReader<VideoFrame> | null = null
let closed = false
const fx = new BubbleFx(createSegmenter, (state) =>
  scope.postMessage({ type: 'segmentation', state }),
)

function draw(frame: VideoFrame) {
  if (!canvas || !ctx || size.width <= 0 || size.height <= 0) return
  if (canvas.width !== size.width || canvas.height !== size.height) {
    canvas.width = size.width
    canvas.height = size.height
  }
  ctx.clearRect(0, 0, size.width, size.height)
  const assets = fx.assets(frame, look, size.width, size.height, performance.now())
  drawBubbleContent(ctx, 0, 0, size.width, size.height, frame, look, assets)
}

async function pump(stream: ReadableStream<VideoFrame>) {
  void reader?.cancel().catch(() => undefined)
  const own = stream.getReader()
  reader = own
  try {
    for (;;) {
      const { value, done } = await own.read()
      if (done || closed || reader !== own) {
        value?.close()
        return
      }
      draw(value)
      value.close()
    }
  } catch {
    // Caméra arrêtée.
  }
}

scope.onmessage = (event: MessageEvent<BubblePreviewMessage>) => {
  const msg = event.data
  switch (msg.type) {
    case 'init':
      canvas = msg.canvas
      ctx = canvas.getContext('2d')
      look = msg.look
      size = msg.size
      return
    case 'camera':
      if (msg.camera) void pump(msg.camera)
      return
    case 'look':
      look = msg.look
      return
    case 'size':
      size = msg.size
      return
    case 'image':
      fx.setImage(msg.image)
      return
    case 'close':
      closed = true
      void reader?.cancel().catch(() => undefined)
      fx.close()
      return
  }
}
