import type { CompositionLayout } from '../../../shared/composition'

/*
 * Pistes « insertables » de Chromium (Electron) : lecture image par image d'une piste
 * (MediaStreamTrackProcessor) et piste produite par le code (MediaStreamTrackGenerator).
 * Exposées à la fenêtre par Chromium, mais pas par lib.dom.d.ts.
 */
export interface InsertableStreams {
  MediaStreamTrackProcessor: new (init: { track: MediaStreamTrack }) => {
    readable: ReadableStream<VideoFrame>
  }
  MediaStreamTrackGenerator: new (init: {
    kind: 'video'
  }) => MediaStreamTrack & { writable: WritableStream<VideoFrame> }
}

export type CompositorMessage =
  | {
      type: 'init'
      screen: ReadableStream<VideoFrame>
      camera: ReadableStream<VideoFrame> | null
      output: WritableStream<VideoFrame>
      layout: CompositionLayout
      fps: number
    }
  | { type: 'layout'; layout: CompositionLayout }
  | { type: 'camera'; camera: ReadableStream<VideoFrame> | null }
  /** Image de fond de la bulle (null : aucune). */
  | { type: 'image'; image: ImageBitmap | null }
  /** Clic de souris à surligner, en fractions de la zone filmée. */
  | { type: 'click'; x: number; y: number }
  /** Image du fond derrière la source (null : aucune). */
  | { type: 'backdrop'; image: ImageBitmap | null }
  | { type: 'close' }

export const COMPOSITION_FPS = 30

/** Image enregistrée = écran + bulle caméra, composées dans un worker. */
export interface Compositor {
  /** Piste vidéo composée, à donner au MediaRecorder. */
  readonly track: MediaStreamTrack
  /**
   * Résolue à la première image composée : avant, la piste est vide et un enregistrement
   * démarré trop tôt (sans compte à rebours) donnerait un fichier sans image.
   */
  readonly firstFrame: Promise<void>
  setLayout(layout: CompositionLayout): void
  /** Autre caméra pour la bulle (null : plus de caméra). */
  setCamera(camera: MediaStreamTrack | null): void
  setImage(image: ImageBitmap | null): void
  setBackdrop(image: ImageBitmap | null): void
  click(x: number, y: number): void
  close(): void
}

export type CompositorFactory = (
  screen: MediaStreamTrack,
  camera: MediaStreamTrack | null,
  layout: CompositionLayout,
) => Compositor

export const createCompositor: CompositorFactory = (screen, camera, layout) => {
  const worker = new Worker(new URL('./compositor.worker.ts', import.meta.url), {
    type: 'module',
  })
  const { MediaStreamTrackProcessor: Processor, MediaStreamTrackGenerator: Generator } =
    globalThis as unknown as InsertableStreams
  const output = new Generator({ kind: 'video' })
  const screenFrames = new Processor({ track: screen }).readable
  const cameraFrames = camera ? new Processor({ track: camera }).readable : null
  const init: CompositorMessage = {
    type: 'init',
    screen: screenFrames,
    camera: cameraFrames,
    output: output.writable,
    layout,
    fps: COMPOSITION_FPS,
  }
  const transfer: Transferable[] = [screenFrames, output.writable]
  if (cameraFrames) transfer.push(cameraFrames)
  worker.postMessage(init, transfer)
  const firstFrame = new Promise<void>((resolve) => {
    const onFrame = (e: MessageEvent<{ type?: string }>) => {
      if (e.data?.type !== 'firstFrame') return
      worker.removeEventListener('message', onFrame)
      resolve()
    }
    worker.addEventListener('message', onFrame)
  })

  let closed = false
  return {
    track: output,
    firstFrame,
    setLayout(next) {
      if (!closed) worker.postMessage({ type: 'layout', layout: next } satisfies CompositorMessage)
    },
    setCamera(track) {
      if (closed) return
      const frames = track ? new Processor({ track }).readable : null
      const msg: CompositorMessage = { type: 'camera', camera: frames }
      worker.postMessage(msg, frames ? [frames] : [])
    },
    setImage(image) {
      if (closed) return image?.close()
      const msg: CompositorMessage = { type: 'image', image }
      worker.postMessage(msg, image ? [image] : [])
    },
    click(x, y) {
      if (!closed) worker.postMessage({ type: 'click', x, y } satisfies CompositorMessage)
    },
    setBackdrop(image) {
      if (closed) return image?.close()
      const msg: CompositorMessage = { type: 'backdrop', image }
      worker.postMessage(msg, image ? [image] : [])
    },
    close() {
      if (closed) return
      closed = true
      output.stop()
      worker.postMessage({ type: 'close' } satisfies CompositorMessage)
      // Laisse le worker libérer ses images avant de l'arrêter.
      const stop = setTimeout(() => worker.terminate(), 1000)
      worker.onmessage = (e: MessageEvent<{ type: string }>) => {
        if (e.data?.type !== 'closed') return
        clearTimeout(stop)
        worker.terminate()
      }
    },
  }
}
