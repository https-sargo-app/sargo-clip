import { describe, expect, it } from 'vitest'
import type { CompositionLayout } from '../../../shared/composition'
import { bubbleBox, drawComposition, evenSize, outputSize } from './draw'
import { fakeCtx } from './fakeCtx.test-util'

const screen = { name: 'screen', displayWidth: 1920, displayHeight: 1080 }
const camera = { name: 'camera', displayWidth: 1280, displayHeight: 720 }
const layout = (mirror = false): CompositionLayout => ({
  crop: null,
  bubble: {
    rect: { x: 0.1, y: 0.5, width: 0.1, height: (1920 * 0.1) / 1080 },
    mirror,
    shape: 'circle',
    ring: 0.02,
    filter: 'none',
    background: { kind: 'none' },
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
    expect(calls).toContain('ellipse 288,636,99.84,99.84')
    expect(calls).toContain('fill #FFFFFF')
    expect(calls).toContain('ellipse 288,636,96,96')
    expect(calls).toContain('clip')
    expect(calls).toContain('draw camera 280,0,720,720,192,540,192,192')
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

const FULL = { x: 0, y: 0, width: 1920, height: 1080 }

describe('bubbleBox', () => {
  it('visage en pixels de l’image, anneau en fraction de sa largeur', () => {
    const box = bubbleBox(layout(), FULL)
    expect(box).toMatchObject({ x: 192, y: 540, width: 192, ring: 3.84 })
    expect(box?.height).toBeCloseTo(192)
    expect(bubbleBox({ crop: null, bubble: null }, FULL)).toBeNull()
  })

  it('forme portrait : contour arrondi, plus haut que large', () => {
    const { ctx, calls } = fakeCtx()
    const portrait: CompositionLayout = {
      crop: null,
      bubble: {
        ...layout().bubble!,
        shape: 'portrait',
        rect: { x: 0.1, y: 0.2, width: 0.1, height: 0.4 },
      },
    }
    drawComposition(ctx as never, 1000, 1000, screen, camera, portrait)
    // 100 × 400 px, coins de 14 % du petit côté.
    expect(calls).toContain('roundRect 100,200,100,400,14')
    expect(calls).toContain('draw camera 550,0,180,720,100,200,100,400')
  })
})

describe('evenSize', () => {
  it('dimensions paires pour l’encodeur', () => {
    expect(evenSize(1281, 721)).toEqual({ width: 1280, height: 720 })
    expect(evenSize(1920, 1080)).toEqual({ width: 1920, height: 1080 })
  })
})

describe('fond derrière la source', () => {
  const frame = {
    fill: { kind: 'gradient', id: 'ardoise' },
    padding: 10,
    radius: 16,
    maxHeight: 2160,
  } as const

  it('image 16:9 : la source garde sa taille, marge comprise', () => {
    // Fenêtre 1200×800 : hauteur = 800 / 0,8 = 1000 px.
    expect(outputSize({ crop: null, bubble: null, frame }, 1200, 800)).toEqual({
      width: 1778,
      height: 1000,
    })
    // Bornée par la qualité choisie.
    expect(
      outputSize({ crop: null, bubble: null, frame: { ...frame, maxHeight: 720 } }, 1200, 800),
    ).toEqual({ width: 1280, height: 720 })
  })

  it('dégradé, ombre et coins arrondis, puis la source au centre ; bulle sur la source', () => {
    const { ctx, calls } = fakeCtx()
    const screen = { name: 'screen', displayWidth: 1200, displayHeight: 800 }
    const layout = {
      crop: null,
      frame,
      bubble: {
        rect: { x: 0, y: 0, width: 0.1, height: 0.15 },
        mirror: false,
        shape: 'rounded',
        ring: 0,
        filter: 'none',
        background: { kind: 'none' },
      },
    } as const
    drawComposition(ctx as never, 1778, 1000, screen, null, layout)
    expect(calls[0]).toBe('fillRect gradient(0,0,1778,1000 #404040→#0A0A0A)')
    // Source 1200×800 centrée : x = (1778 − 1200) / 2 = 289, y = 100.
    expect(calls).toContain('roundRect 289,100,1200,800,14.81')
    expect(calls).toContain('draw screen 0,0,1200,800,289,100,1200,800')
    // Bulle : fractions de la source, pas de l'image entière.
    expect(calls.some((c) => c.startsWith('roundRect 289,100,120,120,'))).toBe(true)
  })

  it('image de fond pas encore chargée : gris en attendant', () => {
    const { ctx, calls } = fakeCtx()
    const screen = { name: 'screen', displayWidth: 640, displayHeight: 360 }
    const layout = {
      crop: null,
      bubble: null,
      frame: { ...frame, fill: { kind: 'image', file: 'fond-1.png' } },
    } as const
    drawComposition(ctx as never, 1280, 720, screen, null, layout)
    expect(calls[0]).toBe('fillRect #E7E7E7')
  })

  it('image fournie pas encore chargée : sa teinte en attendant, puis l’image couvre le cadre', () => {
    const { ctx, calls } = fakeCtx()
    const screen = { name: 'screen', displayWidth: 640, displayHeight: 360 }
    const layout = {
      crop: null,
      bubble: null,
      frame: { ...frame, fill: { kind: 'preset', id: 'nuit' } },
    } as const
    drawComposition(ctx as never, 1280, 720, screen, null, layout)
    expect(calls[0]).toBe('fillRect #20242B')

    const loaded = fakeCtx()
    const image = { name: 'nuit', width: 1920, height: 1080 }
    drawComposition(loaded.ctx as never, 1280, 720, screen, null, layout, undefined, image as never)
    expect(loaded.calls[0]).toBe('draw nuit 0,0,1920,1080,0,0,1280,720')
  })
})

describe('clics surlignés', () => {
  it('onde rouge à l’endroit du clic, dans la source posée sur le fond', () => {
    const { ctx, calls } = fakeCtx()
    const screen = { name: 'screen', displayWidth: 1920, displayHeight: 1080 }
    drawComposition(
      ctx as never,
      1920,
      1080,
      screen,
      null,
      { crop: null, bubble: null },
      undefined,
      null,
      [
        { x: 0.5, y: 0.5, age: 0 },
        { x: 0.1, y: 0.1, age: 10_000 },
      ],
    )
    // Un seul clic encore visible : rayon 0,35 × 2,4 % de 1080 px.
    expect(calls).toContain('ellipse 960,540,9.07,9.07')
    expect(calls).toContain('fill rgba(220, 38, 38, 0.300)')
    expect(calls).toContain('stroke rgba(220, 38, 38, 0.900) 3')
    expect(calls.filter((c) => c.startsWith('ellipse'))).toHaveLength(1)
  })
})

describe('zones floutées', () => {
  it('écran entier : la zone est redessinée floue puis voilée', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, null, {
      crop: null,
      bubble: null,
      blurs: [{ x: 0.5, y: 0.5, width: 0.25, height: 0.25 }],
    })
    expect(calls[0]).toBe('draw screen 0,0,1920,1080')
    // Zone 480 × 270 en (960, 540), rayon 12 px ; source agrandie de 20 px (flou 10 px).
    expect(calls).toContain('roundRect 960,540,480,270,12')
    expect(calls).toContain('draw screen 940,520,520,310,940,520,520,310 [blur(10.0px)]')
    expect(calls).toContain('fillRect rgba(229, 229, 229, 0.75)')
  })

  it('mode zone : la zone floutée suit le recadrage', () => {
    const { ctx, calls } = fakeCtx()
    const crop = { x: 0.25, y: 0.5, width: 0.5, height: 0.25 }
    drawComposition(ctx as never, 960, 270, screen, null, {
      crop,
      bubble: null,
      // Moitié gauche de la zone, débordant à gauche de celle-ci.
      blurs: [{ x: 0.2, y: 0.5, width: 0.3, height: 0.25 }],
    })
    // Source 384..960 × 540..810 → à partir de -96 dans l'image (rognée par celle-ci).
    expect(calls).toContain('roundRect -96,0,576,270,3')
    expect(calls.find((c) => c.includes('[blur('))).toBe(
      'draw screen 480,540,485,270,0,0,485,270 [blur(2.5px)]',
    )
  })
})

describe('dessin à l’écran', () => {
  const drawing = {
    width: 4 / 1080,
    strokes: [
      {
        tool: 'pen' as const,
        color: '#DC2626',
        points: [
          { x: 0.5, y: 0.5 },
          { x: 0.75, y: 0.5 },
        ],
      },
    ],
  }

  it('écran entier : le tracé est reporté en pixels de l’image', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, null, { crop: null, bubble: null, drawing })
    expect(calls).toContain('moveTo 960,540')
    expect(calls).toContain('lineTo 1440,540')
    expect(calls).toContain('stroke #DC2626 4')
  })

  it('mode zone : le tracé suit le recadrage, épaisseur à l’échelle', () => {
    const { ctx, calls } = fakeCtx()
    const crop = { x: 0.25, y: 0.5, width: 0.5, height: 0.25 }
    drawComposition(ctx as never, 480, 135, screen, null, { crop, bubble: null, drawing })
    // Zone de 960 × 270 px réduite de moitié : (960, 540) → (240, 0).
    expect(calls).toContain('moveTo 240,0')
    expect(calls).toContain('lineTo 480,0')
    expect(calls).toContain('stroke #DC2626 2')
  })

  it('flèche : pointe ajoutée au bout du tracé', () => {
    const { ctx, calls } = fakeCtx()
    drawComposition(ctx as never, 1920, 1080, screen, null, {
      crop: null,
      bubble: null,
      drawing: { ...drawing, strokes: [{ ...drawing.strokes[0]!, tool: 'arrow' }] },
    })
    expect(calls.filter((c) => c === 'lineTo 1440,540')).toHaveLength(2)
  })
})
