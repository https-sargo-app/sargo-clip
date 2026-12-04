import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DEFAULT_SETUP } from '../shared/recorder'
import { ChunkWriter } from './chunk-writer'
import { recordingBaseName } from './files'
import { bubbleBounds, bubbleFace, controlsBounds, launcherBounds } from './layout'
import { toCaptureSources } from './sources'
import { RecordingsStore, SetupStore } from './stores'
import { renderLogoBitmap } from './tray-icon'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-test-'))
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

describe('recordingBaseName', () => {
  it('est lisible et sans « : » (Windows)', () => {
    expect(recordingBaseName(new Date(2026, 11, 2, 17, 42, 5))).toBe(
      'Sargo Clip 2026-12-02 17-42-05',
    )
  })
})

describe('SetupStore', () => {
  it('renvoie les réglages par défaut si le fichier est absent ou invalide', async () => {
    const store = new SetupStore(dir)
    expect(await store.get()).toEqual(DEFAULT_SETUP)
    await writeFile(join(dir, 'enregistrement.json'), '{"mode":"autre"}')
    expect(await store.get()).toEqual(DEFAULT_SETUP)
    const setup = { ...DEFAULT_SETUP, mode: 'cam' as const, micId: 'none' }
    await store.set(setup)
    expect(await store.get()).toEqual(setup)
  })
})

describe('RecordingsStore', () => {
  it('liste du plus récent au plus ancien et oublie les fichiers supprimés', async () => {
    const store = new RecordingsStore(dir)
    const a = join(dir, 'a.mp4')
    const b = join(dir, 'b.mp4')
    await writeFile(a, '')
    await writeFile(b, '')
    await store.add({
      id: 'a',
      filePath: a,
      fileName: 'a.mp4',
      createdAt: '2026-12-01T10:00:00Z',
      durationMs: 1,
    })
    await store.add({
      id: 'b',
      filePath: b,
      fileName: 'b.mp4',
      createdAt: '2026-12-02T10:00:00Z',
      durationMs: 2,
    })
    await store.add({
      id: 'c',
      filePath: join(dir, 'absent.mp4'),
      fileName: 'c',
      createdAt: '2026-12-03T10:00:00Z',
      durationMs: 3,
    })
    expect((await store.list()).map((r) => r.id)).toEqual(['b', 'a'])
    expect((await store.get('a'))?.durationMs).toBe(1)
  })
})

describe('ChunkWriter', () => {
  it('écrit les morceaux dans l’ordre et peut tout supprimer', async () => {
    const path = join(dir, 'sous-dossier', 'x.webm')
    const w = new ChunkWriter(path)
    await Promise.all([w.write(new Uint8Array([1, 2]).buffer), w.write(new Uint8Array([3]).buffer)])
    await w.close()
    expect([...(await readFile(path))]).toEqual([1, 2, 3])
    expect(w.bytes).toBe(3)
    const w2 = new ChunkWriter(join(dir, 'y.webm'))
    await w2.write(new Uint8Array([9]).buffer)
    await w2.discard()
    await expect(readFile(join(dir, 'y.webm'))).rejects.toThrow()
  })
})

describe('toCaptureSources', () => {
  it('nomme les écrans et exclut les fenêtres de Sargo Clip', () => {
    const sources = toCaptureSources(
      [
        { id: 'screen:1:0', name: 'Screen 1', display_id: '11' },
        { id: 'screen:2:0', name: 'Screen 2', display_id: '22' },
        { id: 'window:5:0', name: 'Notes', display_id: '' },
        { id: 'window:6:0', name: 'Sargo Clip', display_id: '' },
        { id: 'window:7:0', name: '  ', display_id: '' },
      ],
      [
        { id: 11, internal: true },
        { id: 22, label: 'DELL U2723QE' },
      ],
      new Set(['window:6:0']),
    )
    expect(sources.map((s) => s.label)).toEqual([
      'Plein écran · Écran intégré',
      'Plein écran · DELL U2723QE',
      'Fenêtre · Notes',
    ])
    expect(sources[1]!.displayId).toBe(22)
  })
})

describe('placement des fenêtres', () => {
  const wa = { x: 0, y: 25, width: 1440, height: 875 }
  it('bulle à gauche, barre de contrôle à sa droite, en bas, marge 24 px', () => {
    const bubble = bubbleFace(bubbleBounds(wa, { width: 240, height: 240 }), {
      width: 240,
      height: 240,
    })
    // Bord visible de la bulle : 24 px du bord gauche, centrée en hauteur avec son panneau.
    expect(bubble.x).toBe(24)
    expect(bubble.y).toBeGreaterThan(wa.y + 24)
    expect(bubble.y + bubble.height).toBeLessThan(wa.y + wa.height - 24)
    const controls = controlsBounds(wa, 230, bubble)
    expect(controls.x + 24).toBe(24 + 240 + 12)
    expect(controls.y + controls.height - 24).toBe(wa.y + wa.height - 24)
    expect(controlsBounds(wa, 230, null).x + 24).toBe(24)
  })

  it('lanceur sous l’icône (macOS) ou au-dessus (Windows)', () => {
    const mac = launcherBounds(wa, 408, 600, { x: 1200, y: 0, width: 22, height: 24 })
    // Sous l'icône, mais jamais au-dessus de la zone de travail (barre des menus).
    expect(mac.y).toBe(wa.y + 8)
    expect(mac.x).toBe(Math.round(1211 - 204))
    const win = launcherBounds({ x: 0, y: 0, width: 1920, height: 1040 }, 408, 600, {
      x: 1800,
      y: 1048,
      width: 24,
      height: 24,
    })
    expect(win.y + win.height).toBeLessThanOrEqual(1044)
    expect(win.x + win.width).toBeLessThanOrEqual(1920 - 8)
    expect(launcherBounds(wa, 408, 600, null)).toEqual({
      x: 1440 - 408 - 24,
      y: 49,
      width: 408,
      height: 600,
    })
  })
})

describe('renderLogoBitmap', () => {
  const alpha = (buf: Buffer, size: number, x: number, y: number) => buf[(y * size + x) * 4 + 3]!
  it('gabarit macOS : point découpé dans le carré', () => {
    const bmp = renderLogoBitmap({ size: 32, template: true })
    expect(bmp.length).toBe(32 * 32 * 4)
    expect(alpha(bmp, 32, 16, 16)).toBe(0)
    expect(alpha(bmp, 32, 4, 16)).toBe(255)
    expect(alpha(bmp, 32, 0, 0)).toBeLessThan(40)
  })
  it('point rouge pendant l’enregistrement (BGRA)', () => {
    const bmp = renderLogoBitmap({ size: 32, template: false, dot: [220, 38, 38] })
    const i = (16 * 32 + 16) * 4
    expect([bmp[i + 2], bmp[i + 1], bmp[i], bmp[i + 3]]).toEqual([220, 38, 38, 255])
  })
})

describe('ffmpeg : lecture des métadonnées', () => {
  it('durée et dimensions', async () => {
    const { parseDimensions, parseDurationMs } = await import('./media-tools')
    const out =
      '  Duration: 00:01:02.50, start: 0.000000, bitrate: 512 kb/s\n    Stream #0:0: Video: h264 (High), yuv420p, 1920x1080, 30 fps'
    expect(parseDurationMs(out)).toBe(62_500)
    expect(parseDimensions(out)).toEqual({ width: 1920, height: 1080 })
    expect(parseDurationMs('Duration: N/A')).toBeNull()
  })
})
