import { describe, expect, it } from 'vitest'
import { missingPermissions, requiredPermissions } from './permissions'
import {
  DEFAULT_SETUP,
  elapsedMs,
  formatDuration,
  initialRecorderState,
  needsCamera,
  needsComposition,
  needsScreen,
  parseRecordingSetup,
  recordedMs,
  recorderReducer,
  type RecorderAction,
  type RecorderState,
} from './recorder'
import { modeShortcuts, recordShortcut } from './shortcuts'

const run = (actions: RecorderAction[], from: RecorderState = initialRecorderState) =>
  actions.reduce(recorderReducer, from)

const started = run([{ type: 'start', setup: DEFAULT_SETUP }])

describe('recorderReducer', () => {
  it('démarre par le compte à rebours de 3 secondes', () => {
    expect(started.phase).toBe('countdown')
    expect(started.countdown).toEqual({ remaining: 3, paused: false })
    expect(started.setup).toEqual(DEFAULT_SETUP)
  })

  it('n’enregistre qu’une fois le décompte fini ET la capture prête', () => {
    const counted = run(
      [
        { type: 'tick', now: 1000 },
        { type: 'tick', now: 2000 },
        { type: 'tick', now: 3000 },
      ],
      started,
    )
    expect(counted.phase).toBe('countdown')
    expect(counted.countdown.remaining).toBe(0)
    const rec = recorderReducer(counted, { type: 'captureReady', now: 3200 })
    expect(rec.phase).toBe('recording')
    expect(rec.timing).toEqual({ accumulatedMs: 0, resumedAt: 3200 })
  })

  it('capture prête avant la fin : démarre au dernier tic', () => {
    const s = run(
      [
        { type: 'captureReady', now: 100 },
        { type: 'tick', now: 1000 },
        { type: 'tick', now: 2000 },
      ],
      started,
    )
    expect(s.phase).toBe('countdown')
    expect(recorderReducer(s, { type: 'tick', now: 3000 }).phase).toBe('recording')
  })

  it('« Passer » et la pause du compte à rebours', () => {
    const paused = run([{ type: 'toggleCountdownPause' }, { type: 'tick', now: 1000 }], started)
    expect(paused.countdown).toEqual({ remaining: 3, paused: true })
    const skipped = run(
      [
        { type: 'captureReady', now: 1100 },
        { type: 'skipCountdown', now: 1200 },
      ],
      paused,
    )
    expect(skipped.phase).toBe('recording')
  })

  it('compte la durée hors pauses', () => {
    const s = run(
      [
        { type: 'captureReady', now: 0 },
        { type: 'skipCountdown', now: 0 },
        { type: 'pause', now: 3000 },
        { type: 'resume', now: 4500 },
      ],
      started,
    )
    expect(elapsedMs(s, 6500)).toBe(5000)
    const stopped = recorderReducer(s, { type: 'stop', now: 6500 })
    expect(stopped.phase).toBe('finishing')
    expect(stopped.timing).toEqual({ accumulatedMs: 5000, resumedAt: null })
  })

  it('rogner la fin en pause, puis rétablir', () => {
    const paused = run(
      [
        { type: 'captureReady', now: 0 },
        { type: 'skipCountdown', now: 0 },
        { type: 'pause', now: 10_000 },
      ],
      started,
    )
    // Pas de rognage pendant l'enregistrement (le dialogue met en pause).
    expect(
      recorderReducer(run([{ type: 'resume', now: 0 }], paused), { type: 'trim', ms: 1 }).trims,
    ).toEqual([])
    const trimmed = recorderReducer(paused, { type: 'trim', ms: 3000 })
    expect(trimmed.trims).toEqual([{ atMs: 10_000, ms: 3000 }])
    expect(recordedMs(trimmed, 99_999)).toBe(7000)
    // Pas plus que ce qui reste.
    const all = recorderReducer(trimmed, { type: 'trim', ms: 60_000 })
    expect(recordedMs(all, 0)).toBe(0)
    expect(recorderReducer(all, { type: 'trim', ms: 1000 })).toBe(all)
    // Reprise : 2 s de plus ; « Rétablir » rend les 7 s rognées en dernier.
    const resumed = run([{ type: 'resume', now: 20_000 }], all)
    expect(recordedMs(resumed, 22_000)).toBe(2000)
    expect(recordedMs(recorderReducer(resumed, { type: 'untrim' }), 22_000)).toBe(9000)
    expect(recorderReducer(started, { type: 'untrim' })).toBe(started)
  })

  it('arrêt → conversion → prête, avancement croissant', () => {
    let s = run(
      [
        { type: 'captureReady', now: 0 },
        { type: 'skipCountdown', now: 0 },
        { type: 'stop', now: 2000 },
        { type: 'captureStopped' },
        { type: 'progress', value: 0.5 },
        { type: 'progress', value: 0.3 },
      ],
      started,
    )
    expect(s.phase).toBe('processing')
    expect(s.progress).toBe(0.5)
    const result = { id: 'a', filePath: '/v/a.mp4', fileName: 'a.mp4', durationMs: 2000 }
    s = recorderReducer(s, { type: 'done', result })
    expect(s).toMatchObject({ phase: 'done', progress: 1, result })
  })

  it('ignore un second démarrage et les commandes hors phase', () => {
    expect(recorderReducer(started, { type: 'start', setup: DEFAULT_SETUP })).toBe(started)
    expect(recorderReducer(initialRecorderState, { type: 'pause', now: 0 })).toBe(
      initialRecorderState,
    )
    expect(recorderReducer(started, { type: 'stop', now: 0 })).toBe(started)
  })

  it('« reset » et un nouveau départ font réapparaître la bulle masquée', () => {
    const hidden = run([{ type: 'setBubbleHidden', hidden: true }], started)
    expect(hidden.bubbleHidden).toBe(true)
    expect(run([{ type: 'reset' }], hidden)).toEqual(initialRecorderState)
  })

  it('autre caméra : la configuration en cours suit', () => {
    const s = run([{ type: 'setCamera', cameraId: 'cam-2' }], started)
    expect(s.setup?.cameraId).toBe('cam-2')
    expect(recorderReducer(initialRecorderState, { type: 'setCamera', cameraId: 'x' })).toBe(
      initialRecorderState,
    )
  })

  it('erreur depuis n’importe quelle phase', () => {
    expect(recorderReducer(started, { type: 'fail', error: 'x' })).toMatchObject({
      phase: 'error',
      error: 'x',
    })
  })
})

describe('formatDuration', () => {
  it('formate comme la barre de contrôle', () => {
    expect(formatDuration(0)).toBe('0:00')
    expect(formatDuration(5_900)).toBe('0:05')
    expect(formatDuration(754_000)).toBe('12:34')
    expect(formatDuration(3_723_000)).toBe('1:02:03')
  })
})

describe('autorisations', () => {
  it('dépendent du mode, de la caméra et du micro', () => {
    expect(requiredPermissions({ mode: 'screen', camera: true, micId: null })).toEqual([
      'screen',
      'camera',
      'microphone',
    ])
    expect(requiredPermissions({ mode: 'window', camera: false, micId: 'none' })).toEqual([
      'screen',
    ])
    expect(requiredPermissions({ mode: 'cam', camera: false, micId: 'abc' })).toEqual([
      'camera',
      'microphone',
    ])
    expect(
      missingPermissions(
        { mode: 'zone', camera: true, micId: null },
        { screen: 'granted', camera: 'not-determined', microphone: 'denied' },
      ),
    ).toEqual(['camera', 'microphone'])
  })
})

describe('modes', () => {
  it('caméra, écran et composition selon le mode', () => {
    expect(needsCamera({ mode: 'cam', camera: false })).toBe(true)
    expect(needsCamera({ mode: 'window', camera: false })).toBe(false)
    expect(needsScreen({ mode: 'cam' })).toBe(false)
    expect(needsComposition({ mode: 'screen', camera: false })).toBe(false)
    expect(needsComposition({ mode: 'screen', camera: true })).toBe(true)
    expect(needsComposition({ mode: 'zone', camera: false })).toBe(true)
    expect(needsComposition({ mode: 'cam', camera: true })).toBe(false)
  })
})

describe('parseRecordingSetup', () => {
  const base = { sourceId: null, cameraId: 'c', micId: null, noiseSuppression: true }
  const zone = { displayId: 1, rect: { x: 10, y: 20, width: 640, height: 360 } }

  it('reprend l’ancien format (avant la barre flottante)', () => {
    expect(parseRecordingSetup({ ...base, mode: 'both' })).toMatchObject({
      mode: 'screen',
      camera: true,
      zone: null,
    })
    expect(parseRecordingSetup({ ...base, mode: 'screen' })).toMatchObject({
      mode: 'screen',
      camera: false,
    })
    expect(parseRecordingSetup({ ...base, mode: 'cam' })).toMatchObject({ mode: 'cam' })
  })

  it('format actuel, zone gardée si valide', () => {
    expect(parseRecordingSetup({ ...base, mode: 'zone', camera: false, zone })).toEqual({
      ...base,
      mode: 'zone',
      camera: false,
      zone,
    })
    // Zone trop petite ou absente : retour au mode écran.
    const tiny = { ...zone, rect: { ...zone.rect, width: 10 } }
    expect(parseRecordingSetup({ ...base, mode: 'zone', camera: true, zone: tiny })).toMatchObject({
      mode: 'screen',
      zone: null,
    })
  })

  it('données inutilisables', () => {
    expect(parseRecordingSetup(null)).toBeNull()
    expect(parseRecordingSetup({ ...base, mode: 'autre' })).toBeNull()
    expect(parseRecordingSetup({ ...base, mode: 'screen', micId: 3 })).toBeNull()
  })
})

describe('raccourcis', () => {
  it('⌥⇧R sur macOS, Ctrl+Maj+R ailleurs', () => {
    expect(recordShortcut('darwin')).toEqual({ accelerator: 'Alt+Shift+R', keys: ['⌥', '⇧', 'R'] })
    expect(recordShortcut('win32').accelerator).toBe('Ctrl+Shift+R')
  })
  it('⌥⇧1–4 : écran, fenêtre, zone, caméra seule', () => {
    expect(modeShortcuts('darwin').map((s) => [s.mode, s.accelerator])).toEqual([
      ['screen', 'Alt+Shift+1'],
      ['window', 'Alt+Shift+2'],
      ['zone', 'Alt+Shift+3'],
      ['cam', 'Alt+Shift+4'],
    ])
    expect(modeShortcuts('win32')[3]).toEqual({
      mode: 'cam',
      accelerator: 'Ctrl+Shift+4',
      keys: ['Ctrl', '⇧', '4'],
    })
  })
})
