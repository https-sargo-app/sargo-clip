import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { CompositionLayout } from '../../../shared/composition'
import { DEFAULT_SETUP } from '../../../shared/recorder'
import type { CompositorFactory } from './compositor'
import {
  CaptureEngine,
  FIRST_FRAME_MS,
  pickMimeType,
  videoBitrate,
  type CaptureBridge,
} from './engine'

class FakeTrack {
  stopped = false
  listeners: Record<string, () => void> = {}
  constructor(readonly kind: 'video' | 'audio') {}
  stop() {
    this.stopped = true
  }
  getSettings() {
    return { width: 1920, height: 1080 }
  }
  addEventListener(type: string, fn: () => void) {
    this.listeners[type] = fn
  }
}

class FakeStream {
  constructor(readonly tracks: FakeTrack[]) {}
  getTracks() {
    return this.tracks
  }
  getVideoTracks() {
    return this.tracks.filter((t) => t.kind === 'video')
  }
  getAudioTracks() {
    return this.tracks.filter((t) => t.kind === 'audio')
  }
}

class FakeRecorder {
  static last: FakeRecorder
  static isTypeSupported = (t: string) => t.includes('vp9')
  state: 'inactive' | 'recording' | 'paused' = 'inactive'
  ondataavailable: ((e: { data: Blob }) => void) | null = null
  onstop: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(
    readonly stream: FakeStream,
    readonly options: MediaRecorderOptions,
  ) {
    FakeRecorder.last = this
  }
  start() {
    this.state = 'recording'
  }
  pause() {
    this.state = 'paused'
  }
  resume() {
    this.state = 'recording'
  }
  emit(bytes: number[]) {
    this.ondataavailable?.({ data: new Blob([new Uint8Array(bytes)]) })
  }
  stop() {
    this.state = 'inactive'
    this.emit([99])
    this.onstop?.()
  }
}

function bridge() {
  const events: string[] = []
  const b: CaptureBridge = {
    ready: () => events.push('ready'),
    chunk: (d) => events.push(`chunk:${new Uint8Array(d).join(',')}`),
    stopped: () => events.push('stopped'),
    failed: (m) => events.push(`failed:${m}`),
    sourceEnded: () => events.push('ended'),
  }
  return { b, events }
}

/** Compositeur factice : piste « composée » et historique des mises en page. */
function compositor() {
  const made: {
    screen: unknown
    camera: unknown
    layouts: CompositionLayout[]
    cameras: unknown[]
    images: unknown[]
    backdrops: unknown[]
    clicks: [number, number][]
    track: FakeTrack
    closed: boolean
  }[] = []
  const factory: CompositorFactory = (screen, camera, layout) => {
    const c = {
      screen,
      camera,
      layouts: [layout],
      cameras: [] as unknown[],
      images: [] as unknown[],
      backdrops: [] as unknown[],
      clicks: [] as [number, number][],
      track: new FakeTrack('video'),
      closed: false,
    }
    made.push(c)
    return {
      track: c.track as unknown as MediaStreamTrack,
      firstFrame: Promise.resolve(),
      setLayout: (l) => void c.layouts.push(l),
      setCamera: (t) => void c.cameras.push(t),
      setImage: (i) => void c.images.push(i),
      setBackdrop: (i) => void c.backdrops.push(i),
      click: (x, y) => void c.clicks.push([x, y]),
      close: () => {
        c.closed = true
      },
    }
  }
  return { factory, made }
}

const LAYOUT: CompositionLayout = {
  crop: null,
  bubble: {
    rect: { x: 0.1, y: 0.7, width: 0.1, height: 0.18 },
    mirror: true,
    shape: 'circle',
    ring: 0.02,
    filter: 'none',
    background: { kind: 'none' },
  },
}

const flush = () => new Promise((r) => setTimeout(r, 10))

beforeEach(() => {
  vi.stubGlobal('MediaStream', FakeStream)
  vi.stubGlobal('MediaRecorder', FakeRecorder)
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('CaptureEngine', () => {
  it('écran + caméra + micro : image composée, morceaux dans l’ordre, « stopped » après le dernier', async () => {
    const { b, events } = bridge()
    const comp = compositor()
    const calls: MediaStreamConstraints[] = []
    const media = {
      getUserMedia: vi.fn(async (c: MediaStreamConstraints) => {
        calls.push(c)
        return new FakeStream([
          new FakeTrack(c.video ? 'video' : 'audio'),
        ]) as unknown as MediaStream
      }),
    }
    const engine = new CaptureEngine(b, media, comp.factory)
    await engine.handle({
      type: 'prepare',
      setup: DEFAULT_SETUP,
      sourceId: 'screen:1:0',
      layout: LAYOUT,
    })
    expect(events).toEqual(['ready'])
    expect(JSON.stringify(calls[0]!.video)).toContain('"chromeMediaSourceId":"screen:1:0"')
    expect(calls[1]!.video).toMatchObject({ width: { ideal: 1280 }, height: { ideal: 720 } })
    expect(calls[2]!.audio).toMatchObject({ noiseSuppression: true, echoCancellation: true })
    expect(comp.made).toHaveLength(1)
    expect(comp.made[0]!.layouts).toEqual([LAYOUT])
    expect(comp.made[0]!.camera).toBeTruthy()

    // La bulle se déplace : nouvelle mise en page transmise au compositeur.
    await engine.handle({ type: 'layout', layout: { crop: null, bubble: null } })
    expect(comp.made[0]!.layouts.at(-1)).toEqual({ crop: null, bubble: null })

    await engine.handle({ type: 'start' })
    const rec = FakeRecorder.last
    expect(rec.options.mimeType).toBe('video/webm;codecs=vp9,opus')
    // Piste vidéo enregistrée : celle du compositeur, pas l'écran brut.
    expect(rec.stream.getTracks()[0]).toBe(comp.made[0]!.track)
    expect(rec.stream.getTracks().map((t) => t.kind)).toEqual(['video', 'audio'])
    rec.emit([1])
    rec.emit([2])
    await engine.handle({ type: 'pause' })
    expect(rec.state).toBe('paused')
    await engine.handle({ type: 'resume' })
    await engine.handle({ type: 'stop' })
    await flush()
    expect(events).toEqual(['ready', 'chunk:1', 'chunk:2', 'chunk:99', 'stopped'])
    expect(comp.made[0]!.closed).toBe(true)
  })

  it('écran seul : flux brut, sans compositeur ni caméra', async () => {
    const { b } = bridge()
    const comp = compositor()
    const calls: MediaStreamConstraints[] = []
    const media = {
      getUserMedia: vi.fn(async (c: MediaStreamConstraints) => {
        calls.push(c)
        return new FakeStream([new FakeTrack('video')]) as unknown as MediaStream
      }),
    }
    const engine = new CaptureEngine(b, media, comp.factory)
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, mode: 'screen', camera: false, micId: 'none' },
      sourceId: 's',
    })
    expect(calls).toHaveLength(1)
    expect(comp.made).toHaveLength(0)
  })

  it('zone sans caméra : image recadrée par le compositeur, sans caméra', async () => {
    const { b } = bridge()
    const comp = compositor()
    const calls: MediaStreamConstraints[] = []
    const media = {
      getUserMedia: vi.fn(async (c: MediaStreamConstraints) => {
        calls.push(c)
        return new FakeStream([new FakeTrack('video')]) as unknown as MediaStream
      }),
    }
    const engine = new CaptureEngine(b, media, comp.factory)
    const layout = { crop: { x: 0, y: 0, width: 0.5, height: 0.5 }, bubble: null }
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, mode: 'zone', camera: false, micId: 'none' },
      sourceId: 's',
      layout,
    })
    expect(calls).toHaveLength(1)
    expect(comp.made[0]).toMatchObject({ camera: null, layouts: [layout] })
  })

  it('fenêtre sans caméra avec un fond : image composée, image du fond transmise', async () => {
    const { b } = bridge()
    const loaded: string[] = []
    b.loadImage = async (file) => {
      loaded.push(file)
      return { name: file } as unknown as ImageBitmap
    }
    const comp = compositor()
    const media = {
      getUserMedia: vi.fn(
        async () => new FakeStream([new FakeTrack('video')]) as unknown as MediaStream,
      ),
    }
    const engine = new CaptureEngine(b, media, comp.factory)
    const frame = {
      fill: { kind: 'image', file: 'fond-1.png' },
      padding: 8,
      radius: 16,
      maxHeight: 1080,
    } as const
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, mode: 'window', camera: false, micId: 'none' },
      sourceId: 'window:1',
      layout: { crop: null, bubble: null, frame },
    })
    await flush()
    expect(comp.made).toHaveLength(1)
    expect(loaded).toEqual(['fond-1.png'])
    expect(comp.made[0]!.backdrops).toEqual([{ name: 'fond-1.png' }])
    // Fond dégradé : plus d'image.
    await engine.handle({
      type: 'layout',
      layout: {
        crop: null,
        bubble: null,
        frame: { ...frame, fill: { kind: 'gradient', id: 'craie' } },
      },
    })
    await flush()
    expect(comp.made[0]!.backdrops).toEqual([{ name: 'fond-1.png' }, null])
  })

  it('son de l’ordinateur mélangé au micro ; clics transmis au compositeur', async () => {
    const { b } = bridge()
    const comp = compositor()
    const display: MediaStreamConstraints[] = []
    const system = new FakeStream([new FakeTrack('video'), new FakeTrack('audio')])
    const media = {
      getUserMedia: vi.fn(
        async (c: MediaStreamConstraints) =>
          new FakeStream([new FakeTrack(c.video ? 'video' : 'audio')]) as unknown as MediaStream,
      ),
      getDisplayMedia: vi.fn(async (c?: DisplayMediaStreamOptions) => {
        display.push(c!)
        return system as unknown as MediaStream
      }),
    }
    const mixed: MediaStreamTrack[][] = []
    const mixTrack = new FakeTrack('audio')
    let mixClosed = false
    const engine = new CaptureEngine(b, media, comp.factory, (tracks) => {
      mixed.push(tracks)
      return {
        track: mixTrack as unknown as MediaStreamTrack,
        close: () => void (mixClosed = true),
      }
    })
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, mode: 'screen', camera: false },
      sourceId: 's',
      systemAudio: true,
      clicks: true,
    })
    expect(display).toEqual([{ video: true, audio: true }])
    // L'image du son de l'ordinateur n'est pas gardée.
    expect(system.tracks[0]!.stopped).toBe(true)
    expect(mixed[0]!.map((t) => t.kind)).toEqual(['audio', 'audio'])
    // Clics surlignés : l'image de l'écran seul passe par le compositeur.
    expect(comp.made).toHaveLength(1)
    await engine.handle({ type: 'click', x: 0.5, y: 0.25 })
    expect(comp.made[0]!.clicks).toEqual([[0.5, 0.25]])
    await engine.handle({ type: 'start' })
    expect(FakeRecorder.last.stream.getTracks()).toEqual([comp.made[0]!.track, mixTrack])
    await engine.handle({ type: 'discard' })
    expect(mixClosed).toBe(true)
  })

  it('son de l’ordinateur refusé : le micro seul est enregistré', async () => {
    const { b, events } = bridge()
    const media = {
      getUserMedia: vi.fn(
        async (c: MediaStreamConstraints) =>
          new FakeStream([new FakeTrack(c.video ? 'video' : 'audio')]) as unknown as MediaStream,
      ),
      getDisplayMedia: vi.fn(async () => {
        throw new Error('NotAllowedError')
      }),
    }
    const mixer = vi.fn()
    const engine = new CaptureEngine(b, media, compositor().factory, mixer)
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, mode: 'screen', camera: false },
      sourceId: 's',
      systemAudio: true,
    })
    expect(events).toEqual(['ready'])
    expect(mixer).not.toHaveBeenCalled()
    await engine.handle({ type: 'start' })
    expect(FakeRecorder.last.stream.getTracks().map((t) => t.kind)).toEqual(['video', 'audio'])
  })

  it('image composée : prête à la première image, au plus après FIRST_FRAME_MS', async () => {
    const media = {
      getUserMedia: vi.fn(
        async (c: MediaStreamConstraints) =>
          new FakeStream([new FakeTrack(c.video ? 'video' : 'audio')]) as unknown as MediaStream,
      ),
    }
    const setup = { ...DEFAULT_SETUP, micId: 'none' }
    // Première image composée : « prête » seulement à ce moment-là.
    {
      const { b, events } = bridge()
      const comp = compositor()
      let frame = () => {}
      const factory: CompositorFactory = (...args) => ({
        ...comp.factory(...args),
        firstFrame: new Promise<void>((r) => (frame = r)),
      })
      const prepared = new CaptureEngine(b, media, factory).handle({
        type: 'prepare',
        setup,
        sourceId: 's',
      })
      await vi.waitFor(() => expect(comp.made).toHaveLength(1))
      await Promise.resolve()
      expect(events).toEqual([])
      frame()
      await prepared
      expect(events).toEqual(['ready'])
    }
    // Aucune image : prête quand même au bout du délai.
    {
      vi.useFakeTimers()
      const { b, events } = bridge()
      const comp = compositor()
      const factory: CompositorFactory = (...args) => ({
        ...comp.factory(...args),
        firstFrame: new Promise<void>(() => undefined),
      })
      const prepared = new CaptureEngine(b, media, factory).handle({
        type: 'prepare',
        setup,
        sourceId: 's',
      })
      await vi.advanceTimersByTimeAsync(FIRST_FRAME_MS - 100)
      expect(comp.made).toHaveLength(1)
      expect(events).toEqual([])
      await vi.advanceTimersByTimeAsync(100)
      await prepared
      expect(events).toEqual(['ready'])
    }
  })

  it('caméra indisponible en mode écran + caméra : l’écran est enregistré quand même', async () => {
    const { b, events } = bridge()
    const comp = compositor()
    const media = {
      getUserMedia: vi.fn(async (c: MediaStreamConstraints) => {
        const video = c.video as { mandatory?: unknown } | undefined
        if (video && !video.mandatory) throw new DOMException('no', 'NotFoundError')
        return new FakeStream([new FakeTrack('video')]) as unknown as MediaStream
      }),
    }
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    const engine = new CaptureEngine(b, media, comp.factory)
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, micId: 'none' },
      sourceId: 's',
    })
    expect(events).toEqual(['ready'])
    expect(comp.made[0]!.camera).toBeNull()
  })

  it('caméra seule sans micro', async () => {
    const { b } = bridge()
    const calls: MediaStreamConstraints[] = []
    const media = {
      getUserMedia: vi.fn(async (c: MediaStreamConstraints) => {
        calls.push(c)
        return new FakeStream([new FakeTrack('video')]) as unknown as MediaStream
      }),
    }
    const engine = new CaptureEngine(b, media)
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, mode: 'cam', cameraId: 'cam-1', micId: 'none' },
      sourceId: null,
    })
    expect(calls).toHaveLength(1)
    expect(calls[0]!.video).toMatchObject({ deviceId: { exact: 'cam-1' } })
  })

  it('« discard » ne transmet rien', async () => {
    const { b, events } = bridge()
    const media = {
      getUserMedia: async () => new FakeStream([new FakeTrack('video')]) as unknown as MediaStream,
    }
    const comp = compositor()
    const engine = new CaptureEngine(b, media, comp.factory)
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, micId: 'none' },
      sourceId: 's',
    })
    await engine.handle({ type: 'start' })
    await engine.handle({ type: 'discard' })
    expect(comp.made[0]!.closed).toBe(true)
    await flush()
    expect(events).toEqual(['ready'])
  })

  it('erreur d’accès : message compréhensible', async () => {
    const { b, events } = bridge()
    const media = {
      getUserMedia: async () => {
        throw new DOMException('busy', 'NotReadableError')
      },
    }
    await new CaptureEngine(b, media).handle({
      type: 'prepare',
      setup: DEFAULT_SETUP,
      sourceId: 's',
    })
    expect(events).toEqual([
      'failed:La caméra ou le micro est déjà utilisé par une autre application.',
    ])
  })

  it('source disparue pendant l’enregistrement : arrêt propre', async () => {
    const { b, events } = bridge()
    const track = new FakeTrack('video')
    const media = { getUserMedia: async () => new FakeStream([track]) as unknown as MediaStream }
    const engine = new CaptureEngine(b, media, compositor().factory)
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, micId: 'none' },
      sourceId: 's',
    })
    await engine.handle({ type: 'start' })
    track.listeners['ended']!()
    expect(events).toContain('ended')
  })
})

describe('format et débit', () => {
  it('choisit le premier format pris en charge', () => {
    expect(pickMimeType((t) => t === 'video/webm')).toBe('video/webm')
    expect(pickMimeType(() => false)).toBeUndefined()
  })
  it('≈ 8 Mb/s en 1080p, borné', () => {
    expect(videoBitrate(1920, 1080)).toBe(8_087_040)
    expect(videoBitrate(320, 240)).toBe(2_500_000)
    expect(videoBitrate(5120, 2880)).toBe(16_000_000)
  })
})

describe('aperçu et zones floutées', () => {
  it('« Rogner » : image en cours et niveaux relevés pendant l’enregistrement seulement', async () => {
    vi.useFakeTimers()
    const previews: [ArrayBuffer | null, number[], number][] = []
    const { b } = bridge()
    b.preview = (frame, levels, bin) => previews.push([frame, levels, bin])
    const media = {
      getUserMedia: vi.fn(
        async (c: MediaStreamConstraints) =>
          new FakeStream([new FakeTrack(c.video ? 'video' : 'audio')]) as unknown as MediaStream,
      ),
    }
    const frame = new Uint8Array([7]).buffer
    const grabbed: unknown[] = []
    const engine = new CaptureEngine(
      b,
      media,
      compositor().factory,
      undefined,
      () => ({ level: () => 0.5, close: () => undefined }),
      async (track) => {
        grabbed.push(track)
        return frame
      },
    )
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, camera: false },
      sourceId: 's',
    })
    await engine.handle({ type: 'start' })
    await vi.advanceTimersByTimeAsync(300)
    await engine.handle({ type: 'pause' })
    await vi.advanceTimersByTimeAsync(500)
    await engine.handle({ type: 'preview' })
    expect(grabbed[0]).toBe(FakeRecorder.last.stream.getVideoTracks()[0])
    expect(previews).toEqual([[frame, [0.5, 0.5, 0.5], 100]])
    vi.useRealTimers()
  })

  it('zones floutées : l’écran passe par le compositeur', async () => {
    const { b } = bridge()
    const comp = compositor()
    const media = {
      getUserMedia: vi.fn(
        async (c: MediaStreamConstraints) =>
          new FakeStream([new FakeTrack(c.video ? 'video' : 'audio')]) as unknown as MediaStream,
      ),
    }
    const engine = new CaptureEngine(b, media, comp.factory)
    const layout: CompositionLayout = {
      crop: null,
      bubble: null,
      blurs: [{ x: 0, y: 0, width: 0.5, height: 0.5 }],
    }
    await engine.handle({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, camera: false },
      sourceId: 's',
      layout,
    })
    expect(comp.made).toHaveLength(1)
    expect(comp.made[0]!.layouts).toEqual([layout])
  })
})
