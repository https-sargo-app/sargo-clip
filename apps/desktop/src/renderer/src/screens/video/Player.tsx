import {
  IconCaptions,
  IconForward,
  IconFullscreen,
  IconPause,
  IconPlay,
  IconRestart,
} from '@sargo/ui'
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { chapterAt, type ShownChapter } from '../../../../shared/chapters'
import type { CaptionLine, CaptionStyle } from '../../../../shared/transcript'
import { CaptionOverlay, lineAt } from '../../components/CaptionOverlay'
import { useCaptionScale } from '../editeur/useVideoClock'
import { t } from '../../../../shared/i18n'
import { formatDuration } from '../../../../shared/recorder'
import s from './Video.module.css'

const SPEEDS = [1, 1.2, 1.5, 2] as const
const SEEK_STEP = 5

export interface PlayerProps {
  src: string
  poster?: string | null
  durationMs: number
  /** Position de départ (reprise depuis l'historique). */
  startMs?: number
  /** Position de lecture, signalée régulièrement (historique). */
  onProgress?: (positionMs: number) => void
  /** Sous-titres (bouton CC affiché s'il y en a). */
  captions?: { lines: CaptionLine[]; style: CaptionStyle } | null
  /** Position courante, à chaque image (panneau Transcription). */
  onTime?: (positionMs: number) => void
  /** Chapitres (lot 8) : frise découpée, titre du chapitre en cours. */
  chapters?: ShownChapter[]
}

export interface PlayerHandle {
  seek(ms: number): void
}

/** Lecteur de l'écran 3 : lecture, ±5 s, vitesse, plein écran, raccourcis clavier. */
export const Player = forwardRef<PlayerHandle, PlayerProps>(function Player(
  { src, poster, durationMs, startMs = 0, onProgress, captions, onTime, chapters = [] },
  handle,
) {
  const video = useRef<HTMLVideoElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [cc, setCc] = useState(true)
  useCaptionScale(stage)
  useImperativeHandle(handle, () => ({
    seek(ms: number) {
      const v = video.current
      if (!v) return
      v.currentTime = Math.max(0, ms / 1000)
      setTime(v.currentTime)
    },
  }))
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(startMs / 1000)
  const [duration, setDuration] = useState(durationMs / 1000)
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1)
  const lastReport = useRef(0)
  const progressRef = useRef(onProgress)
  const timeRef = useRef(onTime)
  useEffect(() => {
    progressRef.current = onProgress
    timeRef.current = onTime
  })

  useEffect(() => {
    const v = video.current
    if (!v) return
    const report = () => progressRef.current?.(v.currentTime * 1000)
    const onTimeUpdate = () => {
      setTime(v.currentTime)
      timeRef.current?.(v.currentTime * 1000)
      if (Date.now() - lastReport.current > 5000) {
        lastReport.current = Date.now()
        report()
      }
    }
    const onMeta = () => {
      if (Number.isFinite(v.duration)) setDuration(v.duration)
      if (startMs > 0 && startMs / 1000 < v.duration - 1) v.currentTime = startMs / 1000
    }
    const onPlay = () => setPlaying(true)
    const onPause = () => {
      setPlaying(false)
      report()
    }
    v.addEventListener('timeupdate', onTimeUpdate)
    v.addEventListener('loadedmetadata', onMeta)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    v.addEventListener('ended', onPause)
    return () => {
      v.removeEventListener('timeupdate', onTimeUpdate)
      v.removeEventListener('loadedmetadata', onMeta)
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('ended', onPause)
    }
  }, [src, startMs])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) void v.play()
    else v.pause()
  }
  const seekBy = (delta: number) => {
    const v = video.current
    if (v) v.currentTime = Math.min(Math.max(0, v.currentTime + delta), duration)
  }
  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]!
    setSpeed(next)
    if (video.current) video.current.playbackRate = next
  }
  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void wrap.current?.requestFullscreen()
  }

  const pct = duration > 0 ? Math.min(100, (time / duration) * 100) : 0
  const current = chapterAt(chapters, time * 1000)
  // Frise des chapitres (Video.dc.html) : une barre par partie, remplie jusqu'à la lecture.
  const bounds = [
    0,
    ...chapters.map((c) => c.out / 1000).filter((end) => end > 0.5 && end < duration - 0.5),
    duration,
  ]
  const bars = bounds.slice(1).map((end, i) => ({ start: bounds[i]!, end }))

  return (
    <div
      ref={wrap}
      className={s.player}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === 'INPUT') return
        if (e.key === ' ' || e.key === 'k') {
          e.preventDefault()
          toggle()
        } else if (e.key === 'ArrowLeft') seekBy(-SEEK_STEP)
        else if (e.key === 'ArrowRight') seekBy(SEEK_STEP)
        else if (e.key === 'f') fullscreen()
      }}
    >
      <div ref={stage} className={s.stage}>
        <video
          ref={video}
          className={s.video}
          src={src}
          poster={poster ?? undefined}
          preload="metadata"
          playsInline
          onClick={toggle}
          aria-label={t('video.video')}
        />
        {cc && captions && (
          <CaptionOverlay
            line={lineAt(captions.lines, time * 1000)}
            timeMs={time * 1000}
            style={captions.style}
          />
        )}
        {!playing && (
          <button
            type="button"
            className={s.bigPlay}
            aria-label={t('video.lireVideo')}
            onClick={toggle}
          >
            <IconPlay size={26} style={{ marginLeft: 3 }} />
          </button>
        )}
      </div>
      <div className={s.controls}>
        <div className={s.timeline}>
          <input
            className={s.range}
            type="range"
            min={0}
            max={Math.max(duration, 0.1)}
            step={0.1}
            value={time}
            aria-label={t('video.positionLecture')}
            aria-valuetext={
              current
                ? t('video.positionSurChapitre', {
                    time: formatDuration(time * 1000),
                    total: formatDuration(duration * 1000),
                    chapter: current.title,
                  })
                : t('video.positionSur', {
                    time: formatDuration(time * 1000),
                    total: formatDuration(duration * 1000),
                  })
            }
            onChange={(e) => {
              const v = video.current
              const at = Number(e.target.value)
              if (v) v.currentTime = at
              setTime(at)
              // La page (chapitres, partage) suit aussitôt, sans attendre « timeupdate ».
              timeRef.current?.(at * 1000)
            }}
          />
          {bars.length > 1 ? (
            <span className={s.bars} aria-hidden="true">
              {bars.map((b) => (
                <span key={b.start} className={s.bar} style={{ flex: `${b.end - b.start} 1 0` }}>
                  <span
                    className={s.barFill}
                    style={{
                      width: `${Math.min(100, Math.max(0, ((time - b.start) / (b.end - b.start)) * 100))}%`,
                    }}
                  />
                </span>
              ))}
            </span>
          ) : (
            <span className={s.track} aria-hidden="true">
              <span className={s.fill} style={{ display: 'block', width: `${pct}%` }} />
            </span>
          )}
          <span className={s.knob} aria-hidden="true" style={{ left: `${pct}%` }} />
        </div>
        <div className={s.buttons}>
          <button
            type="button"
            className={s.pc}
            aria-label={playing ? t('video.pause') : t('video.lecture')}
            onClick={toggle}
          >
            {playing ? <IconPause size={18} /> : <IconPlay size={18} />}
          </button>
          <button
            type="button"
            className={s.pc}
            aria-label={t('video.reculer')}
            onClick={() => seekBy(-SEEK_STEP)}
          >
            <IconRestart size={18} />
          </button>
          <button
            type="button"
            className={s.pc}
            aria-label={t('video.avancer')}
            onClick={() => seekBy(SEEK_STEP)}
          >
            <IconForward size={18} />
          </button>
          <span className={`${s.time} sc-num`}>
            {formatDuration(time * 1000)}{' '}
            <span className={s.total}>/ {formatDuration(duration * 1000)}</span>
          </span>
          {current ? (
            <span className={s.chapterNow}>
              <span aria-hidden="true" className={s.chapterDot}>
                •
              </span>
              <span className={s.chapterNowText}>{current.title || t('video.sansTitre')}</span>
            </span>
          ) : (
            <span className={s.spacer} />
          )}
          <button
            type="button"
            className={`${s.pc} ${s.speed} sc-num`}
            aria-label={t('video.vitesseLecture', { speed: String(speed) })}
            onClick={cycleSpeed}
          >
            {t('video.vitesse', { speed })}
          </button>
          {captions && captions.lines.length > 0 && (
            <button
              type="button"
              className={s.pc}
              aria-label={t('video.sousTitres')}
              aria-pressed={cc}
              onClick={() => setCc((on) => !on)}
            >
              <IconCaptions size={20} />
            </button>
          )}
          <button
            type="button"
            className={s.pc}
            aria-label={t('video.pleinEcran')}
            onClick={fullscreen}
          >
            <IconFullscreen size={18} />
          </button>
        </div>
      </div>
    </div>
  )
})
