import { useEffect, useRef, type PointerEvent } from 'react'
import { BUBBLE_PX, type BubbleSize } from '../../../../shared/recorder'
import { mediaErrorMessage } from '../../format'
import { useSettings } from '../../settings/useSettings'
import { useRecorder } from '../../store'
import s from './Enregistreur.module.css'

const SIZES: BubbleSize[] = ['S', 'M', 'L']

/**
 * Écran 2 — bulle caméra, déplaçable et redimensionnable. Protégée de la capture : la caméra
 * est incrustée dans la vidéo par le compositeur (capture/compositor.ts) à la même place.
 */
export function Bubble() {
  const state = useRecorder()
  const api = window.sargo
  const videoRef = useRef<HTMLVideoElement>(null)
  const drag = useRef<{ x: number; y: number } | null>(null)
  const cameraId = state?.setup?.cameraId ?? null
  const size = state?.bubbleSize ?? 'M'
  const { settings } = useSettings()

  useEffect(() => {
    let stream: MediaStream | null = null
    let cancelled = false
    navigator.mediaDevices
      .getUserMedia({
        audio: false,
        video: {
          ...(cameraId ? { deviceId: { exact: cameraId } } : {}),
          width: { ideal: 640 },
          height: { ideal: 640 },
          frameRate: { ideal: 30 },
        },
      })
      .then((s) => {
        if (cancelled) return s.getTracks().forEach((t) => t.stop())
        stream = s
        if (videoRef.current) videoRef.current.srcObject = s
      })
      .catch((err) => console.warn(mediaErrorMessage(err)))
    return () => {
      cancelled = true
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [cameraId])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.screenX, y: e.screenY }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const dx = e.screenX - drag.current.x
    const dy = e.screenY - drag.current.y
    if (dx === 0 && dy === 0) return
    drag.current = { x: e.screenX, y: e.screenY }
    void api.window.moveBy(dx, dy)
  }
  const endDrag = () => {
    drag.current = null
  }

  const px = BUBBLE_PX[size]
  return (
    <div className={s.bubbleFrame}>
      <div className={s.bubble} style={{ width: px, height: px }}>
        <div
          className={s.bubbleFace}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <video
            ref={videoRef}
            className={s.bubbleVideo}
            data-mirror={settings.mirrorCamera}
            autoPlay
            muted
            playsInline
            aria-label="Aperçu de la caméra"
          />
        </div>
        <div role="group" aria-label="Taille de la bulle" className={s.sizes}>
          {SIZES.map((z) => (
            <button
              key={z}
              type="button"
              className={s.size}
              aria-label={`Taille ${z}`}
              aria-pressed={z === size}
              onClick={() => void api.recorder.setBubbleSize(z)}
            >
              {z}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
