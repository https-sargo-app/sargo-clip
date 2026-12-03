import type { CaptureCommand } from '../../../shared/ipc'
import { needsScreen, type RecordingSetup } from '../../../shared/recorder'
import { mediaErrorMessage } from '../format'

/** Formats essayés dans l'ordre (VP9 + Opus, sinon VP8). */
const MIME_TYPES = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
/** Un morceau par seconde : au pire une seconde perdue en cas d'arrêt brutal. */
export const TIMESLICE_MS = 1000

export function pickMimeType(isSupported: (t: string) => boolean): string | undefined {
  return MIME_TYPES.find((t) => isSupported(t))
}

/** Débit vidéo selon la définition capturée (≈ 8 Mb/s en 1080p). */
export function videoBitrate(width: number, height: number): number {
  const pixels = Math.max(1, width * height)
  return Math.round(Math.min(16_000_000, Math.max(2_500_000, pixels * 30 * 0.13)))
}

/**
 * Contraintes Chromium pour capturer un écran ou une fenêtre (`desktopCapturer`).
 * L'image est réduite (proportions gardées) pour tenir dans `maxHeight` et la largeur 16:9
 * correspondante.
 */
export function desktopVideoConstraints(sourceId: string, maxHeight = 2160): MediaTrackConstraints {
  return {
    mandatory: {
      chromeMediaSource: 'desktop',
      chromeMediaSourceId: sourceId,
      maxFrameRate: 30,
      maxWidth: Math.round((maxHeight * 16) / 9),
      maxHeight,
    },
  } as unknown as MediaTrackConstraints
}

export interface CaptureBridge {
  ready(): void
  chunk(data: ArrayBuffer): void
  stopped(): void
  failed(message: string): void
  /** La source a disparu (fenêtre fermée, écran débranché) : arrêt propre. */
  sourceEnded(): void
}

/**
 * Détient les flux et le MediaRecorder. Les morceaux sont transmis au processus
 * principal dans l'ordre, puis « stopped » après le dernier.
 */
export class CaptureEngine {
  private stream: MediaStream | null = null
  private sources: MediaStream[] = []
  private recorder: MediaRecorder | null = null
  private sending: Promise<void> = Promise.resolve()
  private generation = 0

  constructor(
    private readonly bridge: CaptureBridge,
    private readonly media: Pick<MediaDevices, 'getUserMedia'> = navigator.mediaDevices,
  ) {}

  async handle(command: CaptureCommand): Promise<void> {
    switch (command.type) {
      case 'prepare':
        return this.prepare(command.setup, command.sourceId, command.maxHeight)
      case 'start':
        return this.start()
      case 'pause':
        if (this.recorder?.state === 'recording') this.recorder.pause()
        return
      case 'resume':
        if (this.recorder?.state === 'paused') this.recorder.resume()
        return
      case 'stop':
        return this.stop()
      case 'discard':
        return this.discard()
    }
  }

  private async prepare(setup: RecordingSetup, sourceId: string | null, maxHeight = 2160) {
    this.discard()
    const generation = ++this.generation
    try {
      const video = needsScreen(setup.mode)
        ? await this.media.getUserMedia({
            audio: false,
            video: desktopVideoConstraints(sourceId ?? '', maxHeight),
          })
        : await this.media.getUserMedia({
            audio: false,
            video: {
              ...(setup.cameraId ? { deviceId: { exact: setup.cameraId } } : {}),
              width: { ideal: Math.round((Math.min(1080, maxHeight) * 16) / 9) },
              height: { ideal: Math.min(1080, maxHeight) },
              frameRate: { ideal: 30 },
            },
          })
      this.sources.push(video)
      const audio =
        setup.micId === 'none'
          ? null
          : await this.media.getUserMedia({
              video: false,
              audio: {
                ...(setup.micId ? { deviceId: { exact: setup.micId } } : {}),
                noiseSuppression: setup.noiseSuppression,
                echoCancellation: true,
                autoGainControl: true,
              },
            })
      if (audio) this.sources.push(audio)
      if (generation !== this.generation) return this.release()
      const tracks = [...video.getVideoTracks(), ...(audio?.getAudioTracks() ?? [])]
      video.getVideoTracks()[0]?.addEventListener('ended', () => {
        if (this.recorder && this.recorder.state !== 'inactive') this.bridge.sourceEnded()
      })
      this.stream = new MediaStream(tracks)
      this.bridge.ready()
    } catch (err) {
      this.release()
      if (generation === this.generation) this.bridge.failed(mediaErrorMessage(err))
    }
  }

  private start() {
    const stream = this.stream
    if (!stream) return this.bridge.failed('L’enregistrement n’a pas pu démarrer.')
    const mimeType = pickMimeType((t) => MediaRecorder.isTypeSupported(t))
    const settings = stream.getVideoTracks()[0]?.getSettings() ?? {}
    const recorder = new MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: videoBitrate(settings.width ?? 1920, settings.height ?? 1080),
      audioBitsPerSecond: 128_000,
    })
    this.sending = Promise.resolve()
    recorder.ondataavailable = (e) => {
      if (e.data.size === 0) return
      this.sending = this.sending.then(async () => this.bridge.chunk(await e.data.arrayBuffer()))
    }
    recorder.onstop = () => {
      void this.sending.then(() => this.bridge.stopped())
      this.release()
    }
    recorder.onerror = () => this.bridge.failed('L’enregistrement a été interrompu.')
    this.recorder = recorder
    recorder.start(TIMESLICE_MS)
  }

  private stop() {
    const recorder = this.recorder
    if (!recorder || recorder.state === 'inactive') return this.bridge.stopped()
    recorder.stop()
  }

  /** Arrête tout sans rien transmettre (annulation, recommencer). */
  private discard() {
    this.generation++
    const recorder = this.recorder
    if (recorder) {
      recorder.ondataavailable = null
      recorder.onstop = null
      recorder.onerror = null
      if (recorder.state !== 'inactive') recorder.stop()
    }
    this.release()
  }

  private release() {
    for (const s of this.sources) s.getTracks().forEach((t) => t.stop())
    this.sources = []
    this.stream = null
    this.recorder = null
  }
}
