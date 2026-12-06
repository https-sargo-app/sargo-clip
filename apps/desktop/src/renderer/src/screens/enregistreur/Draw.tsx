import { Button, cx } from '@sargo/ui'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  arrowHead,
  DEFAULT_DRAW,
  DRAW_COLORS,
  DRAW_TOOLS,
  erase,
  STROKE_WIDTH,
  type DrawState,
  type DrawTool,
  type Point,
  type Stroke,
} from '../../../../shared/drawing'
import { t, type Key } from '../../../../shared/i18n'
import { useFitWindow } from '../../hooks/useFitWindow'
import s from './Draw.module.css'

const TOOL_LABEL: Record<DrawTool, Key> = {
  pen: 'enregistreur.outilStylo',
  arrow: 'enregistreur.outilFleche',
  eraser: 'enregistreur.outilGomme',
}

const COLOR_LABEL: Partial<Record<string, Key>> = {
  '#DC2626': 'enregistreur.couleurRouge',
  '#0A0A0A': 'enregistreur.couleurNoir',
  '#FFFFFF': 'enregistreur.couleurBlanc',
}

const colorLabel = (c: { value: string; label: string }) => {
  const key = COLOR_LABEL[c.value]
  return key ? t(key) : c.label
}

function useDrawState(): DrawState {
  const api = window.sargo
  const [state, setState] = useState<DrawState>(DEFAULT_DRAW)
  useEffect(() => {
    void api.draw.get().then(setState)
    return api.draw.onState(setState)
  }, [api])
  return state
}

function paint(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  const pts = stroke.points
  if (pts.length === 0) return
  ctx.strokeStyle = stroke.color
  ctx.fillStyle = stroke.color
  ctx.lineWidth = STROKE_WIDTH
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  // Trait blanc : liseré sombre pour rester visible sur fond clair.
  ctx.shadowColor = stroke.color === '#FFFFFF' ? 'rgba(10, 10, 10, 0.45)' : 'transparent'
  ctx.shadowBlur = stroke.color === '#FFFFFF' ? 2 : 0
  ctx.beginPath()
  if (pts.length === 1) {
    ctx.arc(pts[0]!.x, pts[0]!.y, STROKE_WIDTH / 2, 0, Math.PI * 2)
    ctx.fill()
    return
  }
  ctx.moveTo(pts[0]!.x, pts[0]!.y)
  for (const p of pts.slice(1)) ctx.lineTo(p.x, p.y)
  if (stroke.tool === 'arrow') {
    const from = pts[0]!
    const to = pts.at(-1)!
    const [a, b] = arrowHead(from, to)
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(to.x, to.y)
    ctx.lineTo(b.x, b.y)
  }
  ctx.stroke()
}

/**
 * Écran 2 — calque « Dessiner à l'écran » : fenêtre transparente sur l'écran enregistré.
 * Ses tracés sont envoyés au compositeur, qui les dessine dans la vidéo. Stylo, flèche, gomme ; ⌘/Ctrl+Z annule le dernier tracé, Échap termine.
 */
export function DrawLayer() {
  const api = window.sargo
  const draw = useDrawState()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const current = useRef<Stroke | null>(null)
  const [, redraw] = useState(0)

  // Toile à la résolution de l'écran.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      canvas.width = Math.round(window.innerWidth * ratio)
      canvas.height = Math.round(window.innerHeight * ratio)
      redraw((n) => n + 1)
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Tracés transmis au compositeur (au plus ~20 fois par seconde pendant un tracé).
  const sent = useRef(0)
  useEffect(() => {
    const send = () => {
      sent.current = performance.now()
      const live = current.current?.color ? [current.current] : []
      void api.draw.strokes([...strokes, ...live])
    }
    const wait = 50 - (performance.now() - sent.current)
    if (wait <= 0) {
      send()
      return
    }
    const timer = setTimeout(send, wait)
    return () => clearTimeout(timer)
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const ratio = window.devicePixelRatio || 1
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    for (const stroke of strokes) paint(ctx, stroke)
    if (current.current) paint(ctx, current.current)
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void api.draw.toggle(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        setStrokes((list) => list.slice(0, -1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api])

  const at = (e: PointerEvent): Point => ({ x: e.clientX, y: e.clientY })

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    if (draw.tool === 'eraser') {
      setStrokes((list) => erase(list, at(e)))
      current.current = { tool: 'pen', color: '', points: [] }
      return
    }
    current.current = { tool: draw.tool, color: draw.color, points: [at(e)] }
    redraw((n) => n + 1)
  }
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const stroke = current.current
    if (!stroke) return
    if (draw.tool === 'eraser') {
      setStrokes((list) => erase(list, at(e)))
      return
    }
    if (stroke.tool === 'arrow') stroke.points = [stroke.points[0]!, at(e)]
    else stroke.points.push(at(e))
    redraw((n) => n + 1)
  }
  const onPointerUp = () => {
    const stroke = current.current
    current.current = null
    if (stroke && stroke.points.length > 0 && stroke.color) setStrokes((list) => [...list, stroke])
  }

  return (
    <canvas
      ref={canvasRef}
      className={cx(s.layer, draw.tool === 'eraser' && s.erasing)}
      role="img"
      aria-label={t('enregistreur.dessinEcran')}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    />
  )
}

/** Outils de dessin (fenêtre protégée de la capture, centrée en bas de l'écran). */
export function DrawTools() {
  const api = window.sargo
  const draw = useDrawState()
  const ref = useRef<HTMLElement>(null)
  useFitWindow(ref, { width: true })

  return (
    <main ref={ref} className={s.frame} aria-labelledby="draw-title">
      <h1 id="draw-title" className="sc-sr">
        {t('enregistreur.dessinerEcran')}
      </h1>
      <div role="toolbar" aria-label={t('enregistreur.outilsDessin')} className={s.tools}>
        {DRAW_TOOLS.map((tool) => (
          <button
            key={tool.value}
            type="button"
            className={s.tool}
            aria-pressed={draw.tool === tool.value}
            onClick={() => void api.draw.set({ tool: tool.value })}
          >
            {t(TOOL_LABEL[tool.value])}
          </button>
        ))}
        <span aria-hidden="true" className={s.sep} />
        <span className={s.colors}>
          {DRAW_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              className={s.color}
              style={{ background: c.value }}
              aria-label={colorLabel(c)}
              aria-pressed={draw.color === c.value}
              onClick={() => void api.draw.set({ color: c.value })}
            />
          ))}
        </span>
        <Button
          size="sm"
          variant="primary"
          className={s.done}
          onClick={() => void api.draw.toggle(false)}
        >
          {t('enregistreur.termine')}
        </Button>
      </div>
    </main>
  )
}
