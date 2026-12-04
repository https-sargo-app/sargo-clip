import { EMPTY_LAYOUT, type CompositionLayout } from '../../../shared/composition'
import { drawComposition, outputSize } from './draw'
import type { CompositorMessage } from './compositor'

/*
 * Compositeur (worker de la fenêtre cachée de capture). Garde la dernière image de chaque
 * source et produit une image composée à cadence fixe : l'écran n'envoie parfois d'image
 * que lorsqu'il change, la vidéo doit pourtant avancer régulièrement.
 */

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<CompositorMessage>) => void) | null
  postMessage(message: unknown): void
}

let layout: CompositionLayout = EMPTY_LAYOUT
let screen: VideoFrame | null = null
let camera: VideoFrame | null = null
let canvas: OffscreenCanvas | null = null
let ctx: OffscreenCanvasRenderingContext2D | null = null
let writer: WritableStreamDefaultWriter<VideoFrame> | null = null
let timer: ReturnType<typeof setInterval> | null = null
let writing = false
let closed = false
const readers: ReadableStreamDefaultReader<VideoFrame>[] = []

async function pump(stream: ReadableStream<VideoFrame>, keep: (frame: VideoFrame) => void) {
  const reader = stream.getReader()
  readers.push(reader)
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (done || closed) {
        value?.close()
        return
      }
      keep(value)
    }
  } catch {
    // Source arrêtée : la dernière image reste utilisée.
  }
}

function tick() {
  if (closed || writing || !screen || !writer) return
  const { width, height } = outputSize(layout, screen.displayWidth, screen.displayHeight)
  if (!canvas || canvas.width !== width || canvas.height !== height) {
    canvas = new OffscreenCanvas(width, height)
    ctx = canvas.getContext('2d', { alpha: false })
  }
  if (!ctx) return
  drawComposition(ctx, width, height, screen, camera, layout)
  const frame = new VideoFrame(canvas, { timestamp: Math.round(performance.now() * 1000) })
  writing = true
  writer
    .write(frame)
    .catch(() => undefined)
    .finally(() => {
      frame.close()
      writing = false
    })
}

function close() {
  closed = true
  if (timer) clearInterval(timer)
  for (const r of readers) void r.cancel().catch(() => undefined)
  screen?.close()
  camera?.close()
  screen = camera = null
  void writer?.close().catch(() => undefined)
  writer = null
}

scope.onmessage = (event: MessageEvent<CompositorMessage>) => {
  const msg = event.data
  switch (msg.type) {
    case 'init':
      layout = msg.layout
      writer = msg.output.getWriter()
      void pump(msg.screen, (f) => {
        screen?.close()
        screen = f
      })
      if (msg.camera) {
        void pump(msg.camera, (f) => {
          camera?.close()
          camera = f
        })
      }
      timer = setInterval(tick, 1000 / msg.fps)
      return
    case 'layout':
      layout = msg.layout
      return
    case 'close':
      close()
      scope.postMessage({ type: 'closed' })
      return
  }
}
