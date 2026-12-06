import { PRESET_PREFIX } from '../../../shared/backdrop'
import { EMPTY_LAYOUT, type CompositionLayout } from '../../../shared/composition'
import { t } from '../../../shared/i18n'
import type { CaptureCommand } from '../../../shared/ipc'
import { needsComposition, needsScreen, type RecordingSetup } from '../../../shared/recorder'
import { mediaErrorMessage } from '../format'
import { createAudioMixer, type AudioMix, type AudioMixer } from './audioMix'
import { createCompositor, type Compositor, type CompositorFactory } from './compositor'
import {
  LEVEL_BIN_MS,
  LevelRecorder,
  MicMonitor,
  createLevelMeter,
  snapshot,
  type LevelMeter,
  type LevelMeterFactory,
} from './levels'

/** Formats essayés dans l'ordre (VP9 + Opus, sinon VP8). */
const MIME_TYPES = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
/** Un morceau par seconde : au pire une seconde perdue en cas d'arrêt brutal. */
export const TIMESLICE_MS = 1000
/** Attente maximale de la première image composée avant de se dire prêt. */
export const FIRST_FRAME_MS = 5000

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
  /** Image de fond (bulle ou cadre, fichier du profil), décodée ; null si illisible. */
  loadImage?(file: string): Promise<ImageBitmap | null>
  /** Aperçu pour « Rogner » : image en cours (JPEG) et niveaux du son depuis le début. */
  preview?(frame: ArrayBuffer | null, levels: number[], binMs: number): void
  /** Niveau du micro seul (lot 10), toutes les 200 ms pendant l'enregistrement. */
  micLevel?(level: number): void
}

/** Caméra filmée dans la bulle : la plus grande des tailles de bulle reste nette. */
export const BUBBLE_CAMERA: MediaTrackConstraints = {
  width: { ideal: 1280 },
  height: { ideal: 720 },
  frameRate: { ideal: 30 },
}

/**
 * Détient les flux et le MediaRecorder. Écran + caméra : la bulle caméra est incrustée
 * dans l'image par le compositeur (la fenêtre de la bulle, elle, n'est pas filmée). Les morceaux sont transmis au processus
 * principal dans l'ordre, puis « stopped » après le dernier.
 */
export class CaptureEngine {
  private stream: MediaStream | null = null
  private sources: MediaStream[] = []
  private recorder: MediaRecorder | null = null
  private sending: Promise<void> = Promise.resolve()
  private generation = 0
  private compositor: Compositor | null = null
  private layout: CompositionLayout = EMPTY_LAYOUT
  /** Caméra de la bulle (composition) et image de fond transmise au compositeur. */
  private camera: MediaStream | null = null
  private imageFile: string | null = null
  private backdropFile: string | null = null
  /** Définition de l'image capturée (débit vidéo). */
  private size = { width: 1920, height: 1080 }
  /** Micro et son de l'ordinateur mélangés. */
  private mix: AudioMix | null = null
  /** Niveaux du son de la prise (forme d'onde du dialogue « Rogner »). */
  private levels: LevelRecorder | null = null
  /** Piste du micro et suivi de son niveau (barre de contrôle). */
  private micTrack: MediaStreamTrack | null = null
  private mic: { monitor: MicMonitor; meter: LevelMeter; own: boolean } | null = null

  constructor(
    private readonly bridge: CaptureBridge,
    private readonly media: Pick<MediaDevices, 'getUserMedia'> &
      Partial<Pick<MediaDevices, 'getDisplayMedia'>> = navigator.mediaDevices,
    private readonly compose: CompositorFactory = createCompositor,
    private readonly mixer: AudioMixer = createAudioMixer,
    private readonly meter: LevelMeterFactory | null = typeof AudioContext === 'undefined'
      ? null
      : createLevelMeter,
    private readonly grab: (track: MediaStreamTrack) => Promise<ArrayBuffer | null> = snapshot,
  ) {}

  async handle(command: CaptureCommand): Promise<void> {
    switch (command.type) {
      case 'prepare':
        this.layout = command.layout ?? EMPTY_LAYOUT
        return this.prepare(command.setup, command.sourceId, command.maxHeight, {
          systemAudio: command.systemAudio === true,
          clicks: command.clicks === true,
          drawing: command.drawing === true,
        })
      case 'layout':
        this.layout = command.layout
        this.compositor?.setLayout(command.layout)
        return this.syncImage()
      case 'camera':
        return this.switchCamera(command.cameraId)
      case 'click':
        this.compositor?.click(command.x, command.y)
        return
      case 'start':
        return this.start()
      case 'preview':
        return this.preview()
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

  private async prepare(
    setup: RecordingSetup,
    sourceId: string | null,
    maxHeight = 2160,
    options: { systemAudio: boolean; clicks: boolean; drawing?: boolean } = {
      systemAudio: false,
      clicks: false,
    },
  ) {
    this.discard()
    const generation = ++this.generation
    try {
      const video = needsScreen(setup)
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
      // Un fond derrière la fenêtre ou la zone, les clics surlignés, des zones floutées ou
      // le dessin à l'écran demandent aussi une image composée.
      const composed =
        needsComposition(setup) ||
        (setup.mode !== 'cam' &&
          (!!this.layout.frame ||
            options.clicks ||
            options.drawing === true ||
            (this.layout.blurs?.length ?? 0) > 0))
      // Caméra indisponible : l'écran est tout de même enregistré, sans bulle.
      const camera =
        composed && setup.camera
          ? await this.media
              .getUserMedia({
                audio: false,
                video: {
                  ...(setup.cameraId ? { deviceId: { exact: setup.cameraId } } : {}),
                  ...BUBBLE_CAMERA,
                },
              })
              .catch((err: unknown) => {
                console.warn(mediaErrorMessage(err))
                return null
              })
          : null
      if (camera) this.sources.push(camera)
      this.camera = camera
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
      this.micTrack = audio?.getAudioTracks()[0] ?? null
      // Son de l'ordinateur : capture d'écran du système (bouclage audio), image ignorée.
      const system =
        options.systemAudio && this.media.getDisplayMedia
          ? await this.media.getDisplayMedia({ video: true, audio: true }).catch((err: unknown) => {
              console.warn('Son de l’ordinateur indisponible :', err)
              return null
            })
          : null
      if (system) {
        system.getVideoTracks().forEach((t) => t.stop())
        this.sources.push(system)
      }
      if (generation !== this.generation) return this.release()
      const captured = video.getVideoTracks()[0]
      if (!captured) throw new Error('Aucune image à enregistrer.')
      const settings = captured.getSettings()
      this.size = { width: settings.width ?? 1920, height: settings.height ?? 1080 }
      captured.addEventListener('ended', () => {
        if (this.recorder && this.recorder.state !== 'inactive') this.bridge.sourceEnded()
      })
      if (composed) {
        this.compositor = this.compose(captured, camera?.getVideoTracks()[0] ?? null, this.layout)
        this.imageFile = this.backdropFile = null
        void this.syncImage()
      }
      const sounds = [...(audio?.getAudioTracks() ?? []), ...(system?.getAudioTracks() ?? [])]
      if (sounds.length > 1) this.mix = this.mixer(sounds)
      const tracks = [this.compositor?.track ?? captured, ...(this.mix ? [this.mix.track] : sounds)]
      this.stream = new MediaStream(tracks)
      // Image composée : prête à sa première image (sinon, sans compte à rebours, la prise
      // commencerait sur une piste vide). Au plus FIRST_FRAME_MS d'attente.
      if (this.compositor) {
        await Promise.race([
          this.compositor.firstFrame,
          new Promise((r) => setTimeout(r, FIRST_FRAME_MS)),
        ])
        if (generation !== this.generation) return this.release()
      }
      this.bridge.ready()
    } catch (err) {
      this.release()
      if (generation === this.generation) this.bridge.failed(mediaErrorMessage(err))
    }
  }

  private start() {
    const stream = this.stream
    if (!stream) return this.bridge.failed(t('capture.enregistrementNonDemarre'))
    const mimeType = pickMimeType((t) => MediaRecorder.isTypeSupported(t))
    const recorder = new MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: videoBitrate(this.size.width, this.size.height),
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
    recorder.onerror = () => this.bridge.failed(t('capture.enregistrementInterrompu'))
    this.recorder = recorder
    recorder.start(TIMESLICE_MS)
    const sound = stream.getAudioTracks()[0]
    let meter = null
    try {
      meter = sound && this.meter ? this.meter(sound) : null
    } catch {
      meter = null
    }
    const recording = () => this.recorder?.state === 'recording'
    this.levels = new LevelRecorder(meter, recording)
    this.levels.start()
    this.watchMic(sound ?? null, meter, recording)
  }

  /** Vu-mètre du micro : même mesure que la prise si le micro est seul, sinon la sienne. */
  private watchMic(
    sound: MediaStreamTrack | null,
    meter: LevelMeter | null,
    active: () => boolean,
  ) {
    const track = this.micTrack
    const send = this.bridge.micLevel
    if (!track || !send) return
    let micMeter = track === sound ? meter : null
    const own = !micMeter
    try {
      micMeter ??= this.meter ? this.meter(track) : null
    } catch {
      micMeter = null
    }
    if (!micMeter) return
    const monitor = new MicMonitor(micMeter, active, (level) => send(level))
    monitor.start()
    this.mic = { monitor, meter: micMeter, own }
  }

  private async preview() {
    const track = this.stream?.getVideoTracks()[0]
    const frame = track ? await this.grab(track) : null
    this.bridge.preview?.(frame, [...(this.levels?.levels ?? [])], LEVEL_BIN_MS)
  }

  private stop() {
    const recorder = this.recorder
    if (!recorder || recorder.state === 'inactive') return this.bridge.stopped()
    recorder.stop()
  }

  /** Autre caméra choisie dans les réglages de la bulle pendant l'enregistrement. */
  private async switchCamera(cameraId: string | null) {
    if (!this.compositor) return
    const generation = this.generation
    const next = await this.media
      .getUserMedia({
        audio: false,
        video: { ...(cameraId ? { deviceId: { exact: cameraId } } : {}), ...BUBBLE_CAMERA },
      })
      .catch((err: unknown) => {
        console.warn(mediaErrorMessage(err))
        return null
      })
    if (!next) return
    if (generation !== this.generation || !this.compositor) {
      next.getTracks().forEach((t) => t.stop())
      return
    }
    const previous = this.camera
    this.camera = next
    this.sources = [...this.sources.filter((s) => s !== previous), next]
    this.compositor.setCamera(next.getVideoTracks()[0] ?? null)
    previous?.getTracks().forEach((t) => t.stop())
  }

  /** Transmet au compositeur les images de fond (bulle, cadre) quand elles changent. */
  private syncImage() {
    const bg = this.layout.bubble?.background
    const fill = this.layout.frame?.fill
    return Promise.all([
      this.syncFile('imageFile', bg?.kind === 'image' ? bg.file : null, (c, i) => c.setImage(i)),
      this.syncFile(
        'backdropFile',
        fill?.kind === 'image'
          ? fill.file
          : fill?.kind === 'preset'
            ? `${PRESET_PREFIX}${fill.id}`
            : null,
        (c, i) => c.setBackdrop(i),
      ),
    ]).then(() => undefined)
  }

  private async syncFile(
    key: 'imageFile' | 'backdropFile',
    file: string | null,
    apply: (compositor: Compositor, image: ImageBitmap | null) => void,
  ) {
    if (!this.compositor || file === this[key]) return
    this[key] = file
    const compositor = this.compositor
    const image = file && this.bridge.loadImage ? await this.bridge.loadImage(file) : null
    if (this.compositor !== compositor || this[key] !== file) return image?.close()
    apply(compositor, image)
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
    this.mic?.monitor.close()
    if (this.mic?.own) this.mic.meter.close()
    this.mic = null
    this.micTrack = null
    this.levels?.close()
    this.levels = null
    this.mix?.close()
    this.mix = null
    this.compositor?.close()
    this.compositor = null
    this.camera = null
    this.imageFile = this.backdropFile = null
    for (const s of this.sources) s.getTracks().forEach((t) => t.stop())
    this.sources = []
    this.stream = null
    this.recorder = null
  }
}
