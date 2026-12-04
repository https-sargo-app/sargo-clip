import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { CaptureCommand } from '../shared/ipc'
import { DEFAULT_SETUP, type RecorderState } from '../shared/recorder'
import {
  RecorderController,
  STOP_TIMEOUT_MS,
  type ChunkSink,
  type RecorderEffects,
} from './recorder-controller'

class MemorySink implements ChunkSink {
  readonly chunks: number[] = []
  closed = false
  discarded = false
  constructor(readonly path: string) {}
  async write(data: ArrayBuffer) {
    // Écritures de durées variables : l'ordre doit tout de même être respecté.
    await new Promise((r) => setTimeout(r, 5 - new Uint8Array(data)[0]!))
    this.chunks.push(new Uint8Array(data)[0]!)
  }
  async close() {
    this.closed = true
  }
  async discard() {
    this.discarded = true
  }
}

function setup() {
  let now = 0
  const log: string[] = []
  const captures: CaptureCommand[] = []
  const states: RecorderState[] = []
  const sinks: MemorySink[] = []
  const transcode = vi.fn(
    async (_i: string, _o: string, _d: number, onProgress: (r: number) => void) => {
      onProgress(0.5)
      onProgress(1)
    },
  )
  const fx: RecorderEffects = {
    now: () => now,
    broadcast: (s) => states.push(s),
    saveSetup: vi.fn(async () => undefined),
    resolveTarget: async () => ({ sourceId: 'screen:1:0', displayId: 1 }),
    capture: (c) => captures.push(c),
    ui: {
      showLauncher: () => log.push('launcher'),
      hideLauncher: () => log.push('hideLauncher'),
      showCountdown: () => log.push('countdown'),
      hideCountdown: () => log.push('hideCountdown'),
      showBubble: () => log.push('bubble'),
      bubbleChanged: () => log.push('bubbleChanged'),
      showControls: () => log.push('controls'),
      showTrim: () => log.push('trim'),
      hideTrim: () => log.push('hideTrim'),
      hideRecordingUi: () => log.push('hideRecordingUi'),
      showReady: () => log.push('ready'),
      hideReady: () => log.push('hideReady'),
      setTrayRecording: (r) => log.push(`tray:${r}`),
    },
    newSession: () => {
      const sink = new MemorySink('/tmp/x.webm')
      sinks.push(sink)
      return { id: 'id-1', sink, mp4Path: '/v/a.mp4', fileName: 'a.mp4' }
    },
    transcode,
    removeFile: vi.fn(async () => undefined),
    saveRecording: vi.fn(async () => undefined),
  }
  const ctl = new RecorderController(fx)
  return {
    ctl,
    fx,
    log,
    captures,
    states,
    sinks,
    transcode,
    advance: (ms: number) => {
      now += ms
      return vi.advanceTimersByTimeAsync(ms)
    },
  }
}

const chunk = (n: number) => new Uint8Array([n]).buffer

beforeEach(() => {
  vi.useFakeTimers()
})
afterEach(() => {
  vi.useRealTimers()
})

describe('RecorderController', () => {
  it('sans compte à rebours : démarre dès que la capture est prête, qualité transmise', async () => {
    const t = setup()
    t.fx.options = async () => ({ countdown: false, maxHeight: 720 })
    await t.ctl.start(DEFAULT_SETUP)
    expect(t.log).toEqual(['hideReady', 'hideLauncher', 'bubble'])
    expect(t.captures[0]).toMatchObject({ type: 'prepare', maxHeight: 720 })
    expect(t.ctl.getState().phase).toBe('countdown')
    t.ctl.onCaptureReady()
    expect(t.ctl.getState().phase).toBe('recording')
    expect(t.captures.at(-1)).toEqual({ type: 'start' })
  })

  it('son de l’ordinateur et clics : demandés à la capture selon la configuration', async () => {
    const t = setup()
    const seen: string[] = []
    t.fx.options = async (s) => {
      seen.push(s.mode)
      return { countdown: true, maxHeight: 1080, systemAudio: true, clicks: true, drawing: true }
    }
    await t.ctl.start({ ...DEFAULT_SETUP, mode: 'zone' })
    expect(seen).toEqual(['zone'])
    expect(t.captures[0]).toMatchObject({
      type: 'prepare',
      systemAudio: true,
      clicks: true,
      drawing: true,
    })
  })

  it('parcours complet : compte à rebours, capture, arrêt, conversion', async () => {
    const t = setup()
    await t.ctl.start(DEFAULT_SETUP)
    expect(t.log).toEqual(['hideReady', 'hideLauncher', 'countdown', 'bubble'])
    expect(t.captures[0]).toEqual({
      type: 'prepare',
      setup: { ...DEFAULT_SETUP, sourceId: 'screen:1:0' },
      sourceId: 'screen:1:0',
      maxHeight: 2160,
    })

    t.ctl.onCaptureReady()
    await t.advance(3000)
    expect(t.ctl.getState().phase).toBe('recording')
    expect(t.log.slice(-3)).toEqual(['hideCountdown', 'controls', 'tray:true'])
    expect(t.captures.at(-1)).toEqual({ type: 'start' })

    for (const n of [1, 2, 3, 4]) t.ctl.onChunk(chunk(n))
    await t.advance(2000)
    await t.ctl.command('stop')
    expect(t.captures.at(-1)).toEqual({ type: 'stop' })
    expect(t.log.slice(-3)).toEqual(['hideRecordingUi', 'tray:false', 'ready'])
    t.ctl.onChunk(chunk(5)) // dernier morceau, remis après l'arrêt

    const done = t.ctl.onCaptureStopped()
    await vi.runAllTimersAsync()
    await done
    expect(t.sinks[0]!.chunks).toEqual([1, 2, 3, 4, 5])
    expect(t.sinks[0]!.closed).toBe(true)
    expect(t.transcode).toHaveBeenCalledWith(
      '/tmp/x.webm',
      '/v/a.mp4',
      2000,
      expect.any(Function),
      null,
      // Réduction du bruit renforcée (lot 10) : micro seul, réglage actif.
      true,
    )
    expect(t.fx.removeFile).toHaveBeenCalledWith('/tmp/x.webm')
    expect(t.ctl.getState()).toMatchObject({
      phase: 'done',
      result: { id: 'id-1', fileName: 'a.mp4', durationMs: 2000 },
    })
    expect(t.states.map((s) => s.phase)).toContain('processing')
  })

  it('réduction du bruit renforcée : jamais sur le son de l’ordinateur ni sans le réglage', async () => {
    for (const [options, setupPatch] of [
      [{ systemAudio: true }, {}],
      [{}, { noiseSuppression: false }],
      [{}, { micId: 'none' }],
    ] as const) {
      const t = setup()
      t.fx.options = async () => ({ countdown: false, maxHeight: 1080, ...options })
      await t.ctl.start({ ...DEFAULT_SETUP, ...setupPatch })
      t.ctl.onCaptureReady()
      await t.advance(2000)
      await t.ctl.command('stop')
      const done = t.ctl.onCaptureStopped()
      await vi.runAllTimersAsync()
      await done
      expect((t.transcode.mock.calls[0] as unknown[])[5]).toBe(false)
    }
  })

  it('rogner : pause pendant le dialogue, reprise à la fermeture, fin retirée à la conversion', async () => {
    const t = setup()
    t.fx.options = async () => ({ countdown: false, maxHeight: 1080 })
    await t.ctl.start(DEFAULT_SETUP)
    t.ctl.onCaptureReady()
    await t.advance(10_000)
    t.ctl.openTrim()
    expect(t.ctl.getState().phase).toBe('paused')
    expect(t.captures.at(-1)).toEqual({ type: 'pause' })
    expect(t.log.at(-1)).toBe('trim')
    t.ctl.trim(4000)
    t.ctl.trim(2000)
    t.ctl.untrim()
    expect(t.ctl.getState().trims).toEqual([{ atMs: 10_000, ms: 4000 }])
    t.ctl.closeTrim()
    expect(t.log.at(-1)).toBe('hideTrim')
    expect(t.ctl.getState().phase).toBe('recording')
    await t.advance(1000)
    await t.ctl.command('stop')
    const done = t.ctl.onCaptureStopped()
    await vi.runAllTimersAsync()
    await done
    // 11 s enregistrées, 6–10 s retirées.
    expect(t.transcode).toHaveBeenCalledWith(
      '/tmp/x.webm',
      '/v/a.mp4',
      7000,
      expect.any(Function),
      [
        [0, 6],
        [10, 11],
      ],
      true,
    )
    expect(t.ctl.getState().result?.durationMs).toBe(7000)
  })

  it('rogner en pause : la pause continue à la fermeture ; arrêt : le dialogue se ferme', async () => {
    const t = setup()
    t.fx.options = async () => ({ countdown: false, maxHeight: 1080 })
    await t.ctl.start(DEFAULT_SETUP)
    t.ctl.onCaptureReady()
    await t.ctl.command('pause')
    t.ctl.openTrim()
    t.ctl.closeTrim()
    expect(t.ctl.getState().phase).toBe('paused')
    t.ctl.openTrim()
    await t.ctl.command('stop')
    expect(t.log).toContain('hideTrim')
    t.ctl.openTrim()
    expect(t.log.filter((l) => l === 'trim')).toHaveLength(2)
  })

  it('« Annuler et supprimer » jette la prise et rouvre le lanceur', async () => {
    const t = setup()
    await t.ctl.start(DEFAULT_SETUP)
    t.ctl.onCaptureReady()
    await t.ctl.command('skipCountdown')
    t.ctl.onChunk(chunk(1))
    const cancelled = t.ctl.command('cancel')
    await vi.runAllTimersAsync()
    await cancelled
    expect(t.captures.at(-1)).toEqual({ type: 'discard' })
    expect(t.sinks[0]!.discarded).toBe(true)
    expect(t.ctl.getState().phase).toBe('idle')
    expect(t.log.at(-1)).toBe('launcher')
  })

  it('pause et reprise transmises à la capture', async () => {
    const t = setup()
    // Écran sans caméra : pas de bulle.
    await t.ctl.start({ ...DEFAULT_SETUP, mode: 'screen', camera: false })
    expect(t.log).not.toContain('bubble')
    t.ctl.onCaptureReady()
    await t.ctl.command('skipCountdown')
    await t.ctl.command('pause')
    await t.ctl.command('resume')
    expect(t.captures.slice(-2)).toEqual([{ type: 'pause' }, { type: 'resume' }])
  })

  it('échec de la capture : message et lanceur', async () => {
    const t = setup()
    await t.ctl.start(DEFAULT_SETUP)
    t.ctl.onCaptureFailed('Caméra occupée')
    await vi.runAllTimersAsync()
    expect(t.ctl.getState()).toMatchObject({ phase: 'error', error: 'Caméra occupée' })
    expect(t.log.at(-1)).toBe('launcher')
  })

  it('conversion en échec : le WebM est conservé', async () => {
    const t = setup()
    t.transcode.mockRejectedValueOnce(new Error('ffmpeg'))
    await t.ctl.start(DEFAULT_SETUP)
    t.ctl.onCaptureReady()
    await t.ctl.command('skipCountdown')
    await t.ctl.command('stop')
    await t.ctl.onCaptureStopped()
    expect(t.ctl.getState().phase).toBe('error')
    expect(t.fx.removeFile).not.toHaveBeenCalled()
    expect(t.sinks[0]!.discarded).toBe(false)
  })

  it('arrêt sans réponse de la capture : erreur après le délai', async () => {
    const t = setup()
    await t.ctl.start(DEFAULT_SETUP)
    t.ctl.onCaptureReady()
    await t.ctl.command('skipCountdown')
    await t.ctl.command('stop')
    await t.advance(STOP_TIMEOUT_MS)
    expect(t.ctl.getState().phase).toBe('error')
    expect(t.sinks[0]!.closed).toBe(true)
    expect(t.sinks[0]!.discarded).toBe(false)
  })

  it('raccourci global : démarrer, passer, arrêter', async () => {
    const t = setup()
    const saved = async () => DEFAULT_SETUP
    await t.ctl.toggle(saved)
    expect(t.ctl.getState().phase).toBe('countdown')
    t.ctl.onCaptureReady()
    await t.ctl.toggle(saved)
    expect(t.ctl.getState().phase).toBe('recording')
    await t.ctl.toggle(saved)
    expect(t.ctl.getState().phase).toBe('finishing')
  })

  it('masquer la caméra : la bulle est mise à jour, et réapparaît au prochain enregistrement', async () => {
    const t = setup()
    await t.ctl.start({ ...DEFAULT_SETUP, camera: true })
    t.log.length = 0
    t.ctl.setBubbleHidden(true)
    expect(t.ctl.getState().bubbleHidden).toBe(true)
    expect(t.log).toEqual(['bubbleChanged'])
    await t.ctl.command('cancel')
    await t.ctl.start({ ...DEFAULT_SETUP, camera: true })
    expect(t.ctl.getState().bubbleHidden).toBe(false)
  })

  it('autre caméra pendant l’enregistrement : la capture en change', async () => {
    const t = setup()
    await t.ctl.start({ ...DEFAULT_SETUP, camera: true, cameraId: 'a' })
    t.ctl.setCamera('b')
    t.ctl.setCamera('b')
    expect(t.ctl.getState().setup?.cameraId).toBe('b')
    expect(t.captures.filter((c) => c.type === 'camera')).toEqual([
      { type: 'camera', cameraId: 'b' },
    ])
  })
})
