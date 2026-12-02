import { useEffect, useRef, useState } from 'react'
import { segmentsDuration, type Segment } from '../../../../shared/transcript'

/** Marge avant la fin d'un segment où l'on passe au suivant (une image environ). */
const EDGE_MS = 30

interface PlayerState {
  segments: Segment[]
  urls: Record<string, string>
  /** Segment lu, piste chargée dans l'élément <video>, instant de la vidéo finale. */
  seg: number
  track: string
  out: number
  wantPlay: boolean
}

function segmentIndex(segments: Segment[], t: number): number {
  for (let i = 0; i < segments.length; i++) {
    const s = segments[i]!
    if (t < s.outStart + s.end - s.start) return i
  }
  return segments.length - 1
}

/** Place la lecture à l'instant `t` de la vidéo finale ; renvoie l'instant retenu. */
function placeAt(v: HTMLVideoElement, st: PlayerState, t: number): number {
  if (!st.segments.length) return 0
  const out = Math.max(0, Math.min(t, segmentsDuration(st.segments)))
  const i = segmentIndex(st.segments, out)
  const seg = st.segments[i]!
  const src = Math.min(seg.end, seg.start + Math.max(0, out - seg.outStart))
  st.seg = i
  st.out = out
  if (st.track !== seg.track) {
    const url = st.urls[seg.track]
    if (!url) return out
    st.track = seg.track
    v.src = url
    v.addEventListener(
      'loadedmetadata',
      () => {
        v.currentTime = src / 1000
        if (st.wantPlay) void v.play().catch(() => undefined)
      },
      { once: true },
    )
    return out
  }
  v.currentTime = src / 1000
  return out
}

/**
 * Aperçu du montage sans rendu (écran 5) : lit les fichiers sources segment par segment,
 * saute les passages coupés et change de fichier pour les clips ajoutés.
 * Les temps sont ceux de la vidéo finale.
 */
export function useMontagePlayer(segments: Segment[], urls: Record<string, string>) {
  const ref = useRef<HTMLVideoElement>(null)
  const state = useRef<PlayerState>({
    segments: [],
    urls: {},
    seg: 0,
    track: '',
    out: 0,
    wantPlay: false,
  })
  const [timeMs, setTimeMs] = useState(0)
  const [playing, setPlaying] = useState(false)
  const total = segmentsDuration(segments)

  // Montage modifié : même instant, nouveaux segments.
  useEffect(() => {
    const st = state.current
    st.segments = segments
    st.urls = urls
    const v = ref.current
    if (v && segments.length) placeAt(v, st, st.out)
  }, [segments, urls])

  // Pendant la lecture : position, et passage au segment suivant au bord d'une coupe.
  useEffect(() => {
    if (!playing) return
    let raf = 0
    const tick = () => {
      const v = ref.current
      const st = state.current
      const seg = st.segments[st.seg]
      if (v && seg && st.track === seg.track && !v.seeking) {
        const src = v.currentTime * 1000
        if (src >= seg.end - EDGE_MS || v.ended) {
          const next = st.segments[st.seg + 1]
          if (!next) {
            st.wantPlay = false
            st.out = segmentsDuration(st.segments)
            v.pause()
            setTimeMs(st.out)
            setPlaying(false)
            return
          }
          setTimeMs(placeAt(v, st, next.outStart))
        } else if (src >= seg.start - EDGE_MS) {
          st.out = seg.outStart + Math.max(0, src - seg.start)
          setTimeMs(st.out)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const seek = (t: number) => {
    const v = ref.current
    if (v) setTimeMs(placeAt(v, state.current, t))
  }
  const pause = () => {
    state.current.wantPlay = false
    ref.current?.pause()
    setPlaying(false)
  }
  const play = () => {
    const v = ref.current
    const st = state.current
    if (!v || !st.segments.length) return
    if (st.out >= segmentsDuration(st.segments) - EDGE_MS) setTimeMs(placeAt(v, st, 0))
    st.wantPlay = true
    void v.play().catch(() => undefined)
    setPlaying(true)
  }
  const toggle = () => (playing ? pause() : play())

  return { ref, timeMs: Math.min(timeMs, total), playing, total, toggle, pause, seek }
}
