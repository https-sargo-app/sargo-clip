import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CaptionsDto } from '../../../shared/api-ops'
import {
  identitySegments,
  outputLines,
  planSegments,
  type CaptionStyle,
  type Track,
} from '../../../shared/transcript'
import { api, errorMessage } from '../api'
import { useAsync } from './useAsync'

const SAVE_DELAY_MS = 700

/** Sous-titres d'une vidéo, modifiables, avec sauvegarde automatique (écran 4). */
export function useCaptions(videoId: string) {
  const remote = useAsync(() => api('captions.get', videoId), [videoId])
  const [draft, setDraft] = useState<{ tracks: Record<string, Track>; style: CaptionStyle } | null>(
    null,
  )
  const [saving, setSaving] = useState<'saved' | 'dirty' | 'error'>('saved')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latest = useRef(draft)

  const dto: CaptionsDto | undefined = remote.data
  const tracks = useMemo(() => draft?.tracks ?? dto?.tracks ?? {}, [draft, dto])
  const style = draft?.style ?? dto?.style ?? null

  const segments = useMemo(
    () =>
      dto ? (dto.plan ? planSegments(dto.plan, tracks) : identitySegments(dto.durationMs)) : [],
    [dto, tracks],
  )
  const lines = useMemo(() => outputLines(tracks, segments), [tracks, segments])

  const flush = useCallback(async () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
    const d = latest.current
    if (!d) return
    try {
      await api('captions.save', videoId, d)
      if (latest.current === d) setSaving('saved')
    } catch (err) {
      setSaving('error')
      throw new Error(errorMessage(err))
    }
  }, [videoId])

  const update = useCallback(
    (
      fn: (d: { tracks: Record<string, Track>; style: CaptionStyle }) => {
        tracks: Record<string, Track>
        style: CaptionStyle
      },
    ) => {
      if (!dto) return
      setDraft((prev) => {
        const next = fn(prev ?? { tracks: dto.tracks, style: dto.style })
        latest.current = next
        return next
      })
      setSaving('dirty')
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => void flush().catch(() => undefined), SAVE_DELAY_MS)
    },
    [dto, flush],
  )

  // Sauvegarde en quittant l'écran.
  useEffect(
    () => () => {
      if (timer.current) void flush().catch(() => undefined)
    },
    [flush],
  )

  return { dto, error: remote.error, tracks, style, segments, lines, update, flush, saving }
}
