import { useState, type PointerEvent } from 'react'
import type { ZoneRect } from '../../../shared/capture'

/**
 * Tracé d'une zone à la souris (capture d'écran, zone à enregistrer) : `rect` en pixels
 * de la fenêtre ; `onDone` reçoit la zone si elle mesure au moins `minSize` de côté.
 */
export function useZoneDrag(minSize: number, onDone: (rect: ZoneRect) => void) {
  const [start, setStart] = useState<{ x: number; y: number } | null>(null)
  const [rect, setRect] = useState<ZoneRect | null>(null)

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || (e.target as Element).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setStart({ x: e.clientX, y: e.clientY })
    setRect({ x: e.clientX, y: e.clientY, width: 0, height: 0 })
  }
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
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
    if (rect && rect.width >= minSize && rect.height >= minSize) onDone(rect)
    else setRect(null)
  }

  return {
    rect,
    dragging: start !== null,
    handlers: { onPointerDown, onPointerMove, onPointerUp },
  }
}
