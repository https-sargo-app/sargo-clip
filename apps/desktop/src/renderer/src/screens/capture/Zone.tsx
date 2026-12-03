import { Button } from '@sargo/ui'
import { useEffect, useState, type PointerEvent } from 'react'
import { MIN_SHAPE_PX, type ZoneRect } from '../../../../shared/capture'
import s from './Zone.module.css'

/**
 * Capture d'écran — choix de la zone sur l'écran figé (glisser), « Tout l'écran » ou Échap.
 * La zone est envoyée en pixels de la fenêtre, qui couvre exactement l'écran.
 */
export function Zone() {
  const [shot, setShot] = useState<{ url: string } | null>(null)
  const [start, setStart] = useState<{ x: number; y: number } | null>(null)
  const [rect, setRect] = useState<ZoneRect | null>(null)

  useEffect(() => {
    let alive = true
    void window.sargo.shot.pending().then((p) => {
      if (!alive) return
      if (p) setShot(p)
      else void window.sargo.shot.cancel()
    })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void window.sargo.shot.cancel()
      else if (e.key === 'Enter') void window.sargo.shot.select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      alive = false
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as Element).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setStart({ x: e.clientX, y: e.clientY })
    setRect({ x: e.clientX, y: e.clientY, width: 0, height: 0 })
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!start) return
    setRect({
      x: Math.min(start.x, e.clientX),
      y: Math.min(start.y, e.clientY),
      width: Math.abs(e.clientX - start.x),
      height: Math.abs(e.clientY - start.y),
    })
  }
  const onPointerUp = () => {
    if (!start) return
    setStart(null)
    if (rect && rect.width >= MIN_SHAPE_PX && rect.height >= MIN_SHAPE_PX)
      void window.sargo.shot.select(rect)
    else setRect(null)
  }

  return (
    <div
      className={s.root}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      aria-label="Choisir la zone à capturer"
      role="application"
    >
      {shot && <img className={s.shot} src={shot.url} alt="" />}
      {rect && rect.width > 0 ? (
        <div
          className={s.zone}
          style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }}
        >
          <span className={`${s.size} sc-num`}>
            {Math.round(rect.width)} × {Math.round(rect.height)}
          </span>
        </div>
      ) : (
        <div className={s.dim} />
      )}
      {!start && (
        <div className={s.hint} role="status">
          Faites glisser pour choisir une zone
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            className={s.hintBtn}
            onClick={() => void window.sargo.shot.select(null)}
          >
            Tout l’écran
          </Button>
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            className={s.hintBtn}
            onClick={() => void window.sargo.shot.cancel()}
          >
            Annuler
          </Button>
        </div>
      )}
    </div>
  )
}
