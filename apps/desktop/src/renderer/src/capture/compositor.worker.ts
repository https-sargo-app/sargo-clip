import { EMPTY_LAYOUT, type CompositionLayout } from '../../../shared/composition'
import { CLICK_MS } from '../../../shared/system'
import { BubbleFx } from './bubbleFx'
import type { CompositorMessage } from './compositor'
import { bubbleBox, contentRect, drawComposition, outputSize } from './draw'
import { createSegmenter } from './segmenter'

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
/** La première image écrite est signalée (`firstFrame`) : la capture est alors vraiment prête. */
let announced = false
const readers: ReadableStreamDefaultReader<VideoFrame>[] = []
let cameraReader: ReadableStreamDefaultReader<VideoFrame> | null = null
const fx = new BubbleFx(createSegmenter)
let backdrop: ImageBitmap | null = null
/** Clics récents (fractions de la zone filmée, instant du clic). */
let clicks: { x: number; y: number; t: number }[] = []
/**
 * Avec un fond, la taille de l'image est fixée à la première image : une fenêtre
 * redimensionnée se réajuste dans le cadre au lieu de changer la taille de la vidéo.
 */
let locked: { key: string; width: number; height: number } | null = null

function sizeFor(frameW: number, frameH: number) {
  if (!layout.frame) return outputSize(layout, frameW, frameH)
  const key = JSON.stringify([layout.frame.padding, layout.frame.maxHeight, layout.crop])
  if (locked?.key !== key) locked = { key, ...outputSize(layout, frameW, frameH) }
  return locked
}

async function pump(
  stream: ReadableStream<VideoFrame>,
  keep: (frame: VideoFrame) => void,
  onReader?: (reader: ReadableStreamDefaultReader<VideoFrame>) => void,
) {
  const reader = stream.getReader()
  readers.push(reader)
  onReader?.(reader)
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (done || closed || (onReader && reader !== cameraReader)) {
        value?.close()
        return
      }
      keep(value)
    }
  } catch {
    // Source arrêtée : la dernière image reste utilisée.
  }
}

function pumpCamera(stream: ReadableStream<VideoFrame>) {
  void pump(
    stream,
    (f) => {
      camera?.close()
      camera = f
    },
    (reader) => (cameraReader = reader),
  )
}

function tick() {
  if (closed || writing || !screen || !writer) return
  const { width, height } = sizeFor(screen.displayWidth, screen.displayHeight)
  if (!canvas || canvas.width !== width || canvas.height !== height) {
    canvas = new OffscreenCanvas(width, height)
    ctx = canvas.getContext('2d', { alpha: false })
  }
  if (!ctx) return
  const area = contentRect(layout, width, height, screen.displayWidth, screen.displayHeight)
  const box = bubbleBox(layout, area)
  const assets =
    box && camera && layout.bubble
      ? fx.assets(camera, layout.bubble, box.width, box.height, performance.now())
      : undefined
  const now = performance.now()
  clicks = clicks.filter((c) => now - c.t < CLICK_MS)
  const ripples = clicks.map((c) => ({ x: c.x, y: c.y, age: now - c.t }))
  drawComposition(ctx, width, height, screen, camera, layout, assets, backdrop, ripples)
  const frame = new VideoFrame(canvas, { timestamp: Math.round(performance.now() * 1000) })
  writing = true
  writer
    .write(frame)
    .then(() => {
      if (announced) return
      announced = true
      scope.postMessage({ type: 'firstFrame' })
    })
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
  fx.close()
  backdrop?.close()
  backdrop = null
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
      if (msg.camera) pumpCamera(msg.camera)
      timer = setInterval(tick, 1000 / msg.fps)
      return
    case 'layout':
      layout = msg.layout
      return
    case 'camera':
      // Autre caméra choisie pendant l'enregistrement : l'ancienne lecture s'arrête.
      void cameraReader?.cancel().catch(() => undefined)
      cameraReader = null
      if (msg.camera) pumpCamera(msg.camera)
      else {
        camera?.close()
        camera = null
      }
      return
    case 'image':
      fx.setImage(msg.image)
      return
    case 'click':
      clicks.push({ x: msg.x, y: msg.y, t: performance.now() })
      return
    case 'backdrop':
      backdrop?.close()
      backdrop = msg.image
      return
    case 'close':
      close()
      scope.postMessage({ type: 'closed' })
      return
  }
}
