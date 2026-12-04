import { describe, expect, it } from 'vitest'
import { blurRadius, drawBubbleContent, shapePath, type BubbleAssets } from './bubbleRender'
import { fakeCtx } from './fakeCtx.test-util'

const camera = { name: 'camera', displayWidth: 1280, displayHeight: 720 }
const mask = { name: 'mask' } as unknown as CanvasImageSource

function assets(withMask: boolean) {
  const scratch = fakeCtx('person')
  const canvas = { name: 'person', getContext: () => scratch.ctx }
  const a: BubbleAssets = {
    mask: withMask ? mask : null,
    image: null,
    scratch: () => canvas as unknown as OffscreenCanvas,
  }
  return { a, scratch: scratch.calls }
}

describe('shapePath', () => {
  it('rond, carré arrondi, paysage ; agrandi pour l’anneau', () => {
    const { ctx, calls } = fakeCtx()
    shapePath(ctx as never, 'circle', 0, 0, 100, 100)
    shapePath(ctx as never, 'rounded', 0, 0, 100, 100, 4)
    shapePath(ctx as never, 'landscape', 10, 10, 160, 90)
    expect(calls).toEqual([
      'ellipse 50,50,50,50',
      'roundRect -4,-4,108,108,26',
      'roundRect 10,10,160,90,12.6',
    ])
  })
})

describe('drawBubbleContent', () => {
  it('sans fond : caméra recadrée, filtre appliqué', () => {
    const { ctx, calls } = fakeCtx()
    const { a } = assets(false)
    drawBubbleContent(
      ctx as never,
      0,
      0,
      100,
      100,
      camera,
      {
        mirror: false,
        filter: 'mono',
        background: { kind: 'none' },
      },
      a,
    )
    expect(calls).toContain('draw camera 280,0,720,720,0,0,100,100 [grayscale(1) contrast(1.08)]')
  })

  it('fond de couleur : couleur, puis personne détourée par le masque', () => {
    const { ctx, calls } = fakeCtx()
    const { a, scratch } = assets(true)
    drawBubbleContent(
      ctx as never,
      10,
      20,
      100,
      100,
      camera,
      {
        mirror: false,
        filter: 'none',
        background: { kind: 'color', color: '#E7E7E7' },
      },
      a,
    )
    expect(calls).toContain('fillRect #E7E7E7')
    expect(calls).toContain('draw person 0,0,100,100,10,20,100,100')
    expect(scratch).toContain('draw camera 280,0,720,720,0,0,100,100')
    expect(scratch).toContain('draw mask 0,0,100,100 (destination-in)')
  })

  it('masque pas encore prêt : la caméra seule, sans fond', () => {
    const { ctx, calls } = fakeCtx()
    const { a } = assets(false)
    drawBubbleContent(
      ctx as never,
      0,
      0,
      100,
      100,
      camera,
      {
        mirror: false,
        filter: 'none',
        background: { kind: 'color', color: '#0A0A0A' },
      },
      a,
    )
    expect(calls).not.toContain('fillRect #0A0A0A')
    expect(calls).toContain('draw camera 280,0,720,720,0,0,100,100')
  })

  it('flou : caméra floutée et agrandie derrière la personne, miroir compris', () => {
    const { ctx, calls } = fakeCtx()
    const { a } = assets(true)
    drawBubbleContent(
      ctx as never,
      0,
      0,
      184,
      184,
      camera,
      {
        mirror: true,
        filter: 'none',
        background: { kind: 'blur', strength: 'strong' },
      },
      a,
    )
    expect(blurRadius('strong', 184, 184)).toBe(16)
    expect(calls).toContain('draw camera 280,0,720,720,-32,-32,248,248 [blur(16.0px)]')
    expect(calls.filter((c) => c === 'scale -1')).toHaveLength(2)
  })

  it('filtre chaud : voile en lumière douce', () => {
    const { ctx, calls } = fakeCtx()
    const { a } = assets(false)
    drawBubbleContent(
      ctx as never,
      0,
      0,
      100,
      100,
      camera,
      {
        mirror: false,
        filter: 'warm',
        background: { kind: 'none' },
      },
      a,
    )
    expect(calls.at(-2)).toBe('fillRect rgba(255, 138, 40, 0.28) soft-light')
  })
})
