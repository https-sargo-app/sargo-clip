import { useEffect, useRef, useState, type RefObject } from 'react'

/** Lecture d'un élément <video> : position (ms), lecture/pause, déplacement. */
export function useVideoClock(src: string | undefined) {
  const ref = useRef<HTMLVideoElement>(null)
  const [timeMs, setTimeMs] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    let raf = 0
    const tick = () => {
      setTimeMs(v.currentTime * 1000)
      if (!v.paused) raf = requestAnimationFrame(tick)
    }
    const onPlay = () => {
      setPlaying(true)
      raf = requestAnimationFrame(tick)
    }
    const onPause = () => {
      setPlaying(false)
      cancelAnimationFrame(raf)
      setTimeMs(v.currentTime * 1000)
    }
    const onSeek = () => setTimeMs(v.currentTime * 1000)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    v.addEventListener('ended', onPause)
    v.addEventListener('seeked', onSeek)
    v.addEventListener('timeupdate', onSeek)
    return () => {
      cancelAnimationFrame(raf)
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('ended', onPause)
      v.removeEventListener('seeked', onSeek)
      v.removeEventListener('timeupdate', onSeek)
    }
  }, [src])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) void v.play()
    else v.pause()
  }

  const seek = (ms: number) => {
    const v = ref.current
    if (!v) return
    const max = Number.isFinite(v.duration) ? v.duration * 1000 : ms
    const t = Math.max(0, Math.min(ms, max))
    v.currentTime = t / 1000
    setTimeMs(t)
  }

  return { ref, timeMs, playing, toggle, seek }
}

/** Échelle des sous-titres : leur taille est donnée pour une image de 960 px de large. */
export function useCaptionScale(el: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = el.current
    if (!node) return
    const apply = () => node.style.setProperty('--sc-caption-scale', String(node.clientWidth / 960))
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(node)
    return () => ro.disconnect()
  }, [el])
}

/** m:ss (ou h:mm:ss). */
export function clock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

/** Graduations de la frise : environ 5 à 9 repères, plus serrés quand on zoome. */
export function ticks(durationMs: number, zoom: number): number[] {
  const steps = [5, 10, 15, 30, 60, 120, 300, 600].map((s) => s * 1000)
  const step = steps.find((s) => durationMs / s <= 8 * zoom) ?? 600_000
  const out: number[] = []
  for (let t = 0; t < durationMs; t += step) out.push(t)
  return out
}
