import { describe, expect, it } from 'vitest'
import type { CompositionLayout } from '../../../shared/composition'
import { bubbleCircle, drawComposition, evenSize, outputSize } from './draw'

/** Contexte 2D factice : journal des appels de dessin. */
function fakeCtx() {
  const calls: string[] = []
  const ctx = {
    fillStyle: '',
    shadowColor: '',
    shadowBlur: 0,
    shadowOffsetY: 0,
    save: () => calls.push('save'),
    restore: () => calls.push('restore'),
    beginPath: () => undefined,
    arc: (x: number, y: number, r: number) => calls.push(`arc ${x},${y},${r}`),
    fill: () => calls.push(`fill ${ctx.fillStyle}`),
    clip: () => calls.push('clip'),
    fillRect: () => calls.push(`fillRect ${ctx.fillStyle}`),
    translate: (x: number) => calls.push(`translate ${x}`),
    scale: (x: number) => calls.push(`scale ${x}`),
    drawImage: (src: { name: string }, ...args: number[]) =>
      calls.push(`draw ${src.name} ${args.map((n) => Math.round(n)).join(',')}`),
  }
  return { ctx, calls }
}

const screen = { name: 'screen', displayWidth: 1920, displayHeight: 1080 }
const camera = { name: 'camera', displayWidth: 1280, displayHeight: 720 }
const layout = (mirror = false): CompositionLayout => ({
  crop: null,
  bubble: {
    rect: { x: 0.1, y: 0.5, width: 0.1, height: (1920 * 0.1) / 1080 },
    mirror,
    shape: 'circle',
    ring: 0.02,
  },
})

describe('drawComposition', () => {
  it('sans bulle : l’écran seul, sur toute l’image', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, camera, { crop: null, bubble: null })
    expect(calls).toEqual(['draw screen 0,0,1920,1080'])
  })

  it('écran, anneau blanc, puis caméra recadrée dans le rond', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, camera, layout())
    expect(calls[0]).toBe('draw screen 0,0,1920,1080')
    // Bulle de 192 px centrée en (288, 636) ; anneau de 0,02 × 192 px.
    expect(calls).toContain('arc 288,636,99.84')
    expect(calls).toContain('fill #FFFFFF')
    expect(calls).toContain('arc 288,636,96')
    expect(calls).toContain('clip')
    expect(calls.at(-2)).toBe('draw camera 280,0,720,720,192,540,192,192')
    expect(calls).not.toContain('scale -1')
  })

  it('miroir : image retournée autour du centre de la bulle', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, camera, layout(true))
    expect(calls).toContain('translate 576')
    expect(calls).toContain('scale -1')
  })

  it('caméra pas encore prête : rond encre', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, null, layout())
    expect(calls).toContain('fillRect #0A0A0A')
    expect(calls.some((c) => c.startsWith('draw camera'))).toBe(false)
  })
})

describe('zone recadrée', () => {
  it('seule la zone est dessinée, sur toute l’image produite', () => {
    const { ctx, calls } = fakeCtx()
    const crop = { x: 0.25, y: 0.5, width: 0.5, height: 0.25 }
    expect(outputSize({ crop, bubble: null }, 1920, 1080)).toEqual({ width: 960, height: 270 })
    drawComposition(ctx as never, 960, 270, screen, null, { crop, bubble: null })
    expect(calls).toEqual(['draw screen 480,540,960,270,0,0,960,270'])
  })
  it('sans zone : l’image capturée, en dimensions paires', () => {
    expect(outputSize({ crop: null, bubble: null }, 1281, 721)).toEqual({
      width: 1280,
      height: 720,
    })
  })
})

describe('bubbleCircle', () => {
  it('image d’une autre forme (fenêtre) : rond, plus petit côté', () => {
    const c = bubbleCircle(layout(), 800, 1000)
    expect(c?.radius).toBe(40)
  })
})

describe('evenSize', () => {
  it('dimensions paires pour l’encodeur', () => {
    expect(evenSize(1281, 721)).toEqual({ width: 1280, height: 720 })
    expect(evenSize(1920, 1080)).toEqual({ width: 1920, height: 1080 })
  })
})
