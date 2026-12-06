import { Button, CloseButton, IconTrash, Seg } from '@sargo/ui'
import { useEffect, useRef, type MouseEvent as ReactMouseEvent, type RefObject } from 'react'
import { t } from '../../../../shared/i18n'
import { fromOutput, mapRange, SELF, type Segment } from '../../../../shared/transcript'
import { zoomAt, ZOOM_SCALES, type Zoom } from '../../../../shared/zoom'
import s from './Montage.module.css'
import { clock } from './useVideoClock'

/** Niveau de zoom affiché (« ×1,5 ») : nombre au format de la langue. */
const scaleLabel = (scale: number) => t('montage.niveau', { scale })

const scaleOptions = () => ZOOM_SCALES.map((v) => ({ value: String(v), label: scaleLabel(v) }))

/** Bord d'un zoom déplacé à la souris (temps source). */
export type ZoomEdgeDrag = (id: string, side: 'start' | 'end', value: number) => void

/**
 * Lot 7 — rangée « Zooms » de la frise, sous les clips : un bouton par zoom, placé en temps de
 * la vidéo finale ; le zoom choisi a des poignées pour changer son début et sa fin.
 */
export function ZoomRow({
  zooms,
  segments,
  total,
  selected,
  onSelect,
  onEdgeStart,
  onEdge,
}: {
  zooms: readonly Zoom[]
  segments: Segment[]
  total: number
  selected: string | null
  onSelect: (z: Zoom, outStart: number, outEnd: number) => void
  onEdgeStart: () => void
  onEdge: ZoomEdgeDrag
}) {
  const items = zooms.flatMap((z, i) => {
    const span = mapRange(segments, SELF, z.start, z.end)
    return span ? [{ z, i, span }] : []
  })
  return (
    <div className={s.zoomRow} role="group" aria-label={t('montage.zooms')}>
      {items.map(({ z, i, span }) => {
        const on = z.id === selected
        const label = scaleLabel(z.scale)
        return (
          <button
            key={z.id}
            type="button"
            className={s.zoomItem}
            aria-pressed={on}
            aria-label={t('montage.zoomItem', {
              n: i + 1,
              start: clock(span.start),
              end: clock(span.end),
              scale: label,
            })}
            style={{
              left: `${((span.start / total) * 100).toFixed(3)}%`,
              width: `${(((span.end - span.start) / total) * 100).toFixed(3)}%`,
            }}
            onClick={() => onSelect(z, span.start, span.end)}
          >
            <span aria-hidden="true" className={`${s.zoomText} sc-num`}>
              {label}
            </span>
            {on &&
              (['start', 'end'] as const).map((side) => (
                <ZoomGrip
                  key={side}
                  side={side}
                  value={side === 'start' ? z.start : z.end}
                  total={total}
                  onStart={onEdgeStart}
                  onDrag={(value) => onEdge(z.id, side, value)}
                />
              ))}
          </button>
        )
      })}
      {items.length === 0 && <span className={s.zoomEmpty}>{t('montage.aucunZoom')}</span>}
    </div>
  )
}

/** Poignée d'un bord du zoom choisi (glisser : temps source, au même pas que la frise). */
function ZoomGrip({
  side,
  value,
  total,
  onStart,
  onDrag,
}: {
  side: 'start' | 'end'
  value: number
  total: number
  onStart: () => void
  onDrag: (value: number) => void
}) {
  const drag = useRef<{ x: number; value: number; msPerPx: number } | null>(null)
  return (
    <span
      aria-hidden="true"
      className={s.zoomGrip}
      data-side={side}
      onPointerDown={(ev) => {
        const row = ev.currentTarget.parentElement?.parentElement
        ev.preventDefault()
        ev.stopPropagation()
        ev.currentTarget.setPointerCapture(ev.pointerId)
        drag.current = { x: ev.clientX, value, msPerPx: total / Math.max(1, row?.clientWidth ?? 1) }
        onStart()
      }}
      onPointerMove={(ev) => {
        const d = drag.current
        if (d) onDrag(d.value + (ev.clientX - d.x) * d.msPerPx)
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
      onClick={(ev) => ev.stopPropagation()}
    />
  )
}

/** Réglages du zoom choisi : niveau, suppression, centre à placer sur l'aperçu. */
export function ZoomPanel({
  zoom,
  index,
  onScale,
  onRemove,
  onClose,
}: {
  zoom: Zoom
  index: number
  onScale: (scale: number) => void
  onRemove: () => void
  onClose: () => void
}) {
  return (
    <div
      className={s.zoomPanel}
      role="group"
      aria-label={t('montage.zoomN', { n: index + 1 })}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation()
          onClose()
        }
      }}
    >
      <span className={s.zoomPanelTitle}>{t('montage.zoomN', { n: index + 1 })}</span>
      <Seg
        label={t('montage.niveauZoom')}
        shape="pill"
        options={scaleOptions()}
        value={String(zoom.scale)}
        onChange={(v) => onScale(Number(v))}
      />
      <span className={s.zoomHint}>{t('montage.placerCentre')}</span>
      <Button variant="secondary" size="sm" shape="pill" onClick={onRemove}>
        <IconTrash size={14} strokeWidth={2} />
        {t('montage.supprimerZoom')}
      </Button>
      <CloseButton label={t('montage.fermerReglagesZoom')} onClick={onClose} />
    </div>
  )
}

/** Cadrage affiché de l'aperçu (pour ramener un clic au point de l'image). */
export interface ZoomView {
  scale: number
  x: number
  y: number
}

/**
 * Aperçu des zooms sans rendu : le cadre `frame` épouse l'image de la vidéo dans la scène,
 * la vidéo y est agrandie à chaque image selon la même courbe que le rendu ffmpeg.
 */
export function useZoomPreview(
  frameRef: RefObject<HTMLDivElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  zooms: readonly Zoom[],
  segments: Segment[],
  timeMs: number,
): { readonly current: ZoomView } {
  const view = useRef<ZoomView>({ scale: 1, x: 0.5, y: 0.5 })
  const input = useRef({ zooms, segments, timeMs })
  useEffect(() => {
    input.current = { zooms, segments, timeMs }
  })

  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const frame = frameRef.current
      const v = videoRef.current
      const stage = frame?.parentElement
      if (!frame || !v || !stage) return
      // Cadre = image de la vidéo, centrée dans la scène sans déformation.
      const sw = stage.clientWidth
      const sh = stage.clientHeight
      const ratio = v.videoWidth && v.videoHeight ? v.videoWidth / v.videoHeight : sw / sh
      const w = Math.min(sw, sh * ratio)
      const h = w / ratio
      frame.style.left = `${(sw - w) / 2}px`
      frame.style.top = `${(sh - h) / 2}px`
      frame.style.width = `${w}px`
      frame.style.height = `${h}px`
      const { zooms: list, segments: segs, timeMs: out } = input.current
      const at = fromOutput(segs, out)
      const z =
        at?.track === SELF && list.length
          ? zoomAt(list, v.paused ? at.t : v.currentTime * 1000)
          : { scale: 1, x: 0.5, y: 0.5 }
      view.current = z
      v.style.transformOrigin = '0 0'
      v.style.transform =
        z.scale === 1
          ? ''
          : `translate(${((0.5 - z.scale * z.x) * 100).toFixed(3)}%, ${((0.5 - z.scale * z.y) * 100).toFixed(3)}%) scale(${z.scale.toFixed(4)})`
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [frameRef, videoRef])

  return view
}

/** Point de l'image sous un clic sur l'aperçu (tient compte du zoom affiché). */
export function pointOnPreview(
  ev: ReactMouseEvent,
  frame: HTMLElement,
  view: ZoomView,
): { x: number; y: number } {
  const r = frame.getBoundingClientRect()
  const fx = (ev.clientX - r.left) / Math.max(1, r.width)
  const fy = (ev.clientY - r.top) / Math.max(1, r.height)
  // Affiché : p_écran = (0,5 − s·c) + s·p_image.
  return {
    x: (fx - (0.5 - view.scale * view.x)) / view.scale,
    y: (fy - (0.5 - view.scale * view.y)) / view.scale,
  }
}
