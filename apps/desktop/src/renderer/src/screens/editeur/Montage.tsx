import {
  Badge,
  Button,
  CloseButton,
  Dialog,
  Field,
  IconArrowRight,
  IconForward,
  IconInfo,
  IconPause,
  IconPlay,
  IconPlus,
  IconRedo,
  IconRestart,
  IconSearch,
  IconSplit,
  IconTimer,
  IconTrash,
  IconUndo,
  IconZoomIn,
  IconZoomOut,
  Switch,
} from '@sargo/ui'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import type { VideoDto } from '../../../../shared/library'
import {
  appendClip,
  clipAt,
  clipSpans,
  paragraphs,
  removeClip,
  samePlan,
  splitAt,
  toggleWord,
  trackDurations,
  trimClip,
} from '../../../../shared/montage-edit'
import {
  autoZooms,
  clampCenter,
  normalizeZooms,
  ZOOM_DEFAULT_SCALE,
  type Zoom,
} from '../../../../shared/zoom'
import {
  findMatches,
  fromOutput,
  initialPlan,
  SELF,
  isFiller,
  outputWords,
  planSegments,
  segmentsDuration,
  type EditPlan,
  type Track,
} from '../../../../shared/transcript'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { TranscribePrompt } from '../../components/TranscribePrompt'
import { formatDuration } from '../../../../shared/recorder'
import { timeAgo } from '../../format'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useJob, useMontageProgress } from '../../transcription-store'
import e from './editor.module.css'
import s from './Montage.module.css'
import { useMontagePlayer } from './useMontagePlayer'
import { clock, ticks } from './useVideoClock'
import { pointOnPreview, useZoomPreview, ZoomPanel, ZoomRow } from './ZoomTrack'

const newZoomId = () => `z${Math.random().toString(36).slice(2, 10)}`
const zoomsOf = (p: EditPlan): Zoom[] => p.zooms ?? []

type Mode = 'timeline' | 'transcript'

interface History {
  past: EditPlan[]
  present: EditPlan
  future: EditPlan[]
}

/** Écran 5 — montage : couper et assembler, ou modifier par la transcription. */
export function Montage() {
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const mode: Mode = params.get('mode') === 'transcription' ? 'transcript' : 'timeline'
  const setMode = (m: Mode) =>
    setParams(m === 'transcript' ? { mode: 'transcription' } : {}, { replace: true })

  const video = useAsync(() => api('videos.get', id), [id])
  const captions = useAsync(() => api('captions.get', id), [id])
  const dto = captions.data
  const job = useJob(id)
  const rendering = useMontageProgress(id)

  const [hist, setHist] = useState<History | null>(null)
  const [extraTracks, setExtraTracks] = useState<Record<string, Track>>({})
  const [extraUrls, setExtraUrls] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [adding, setAdding] = useState(false)
  const [help, setHelp] = useState(false)
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const [saving, setSaving] = useState(false)
  const [zoomSel, setZoomSel] = useState<string | null>(null)
  const clickInfo = useAsync(() => api('montage.clicks', id), [id])
  const clicks = clickInfo.data?.clicks ?? []
  const frameRef = useRef<HTMLDivElement>(null)

  // Plan à l'ouverture : le montage déjà appliqué, sinon la vidéo entière.
  const opened = useMemo(
    () => (dto ? (dto.plan ?? initialPlan(dto.sourceDurationMs)) : null),
    [dto],
  )
  // Lot 7 — zooms proposés à partir des clics, tant que le montage n'a pas été enregistré avec
  // ses zooms : piste préremplie, annulable.
  const proposal = useMemo(() => {
    const info = clickInfo.data
    if (!dto || !opened || !info || info.reviewed || dto.plan?.zooms !== undefined) return null
    const list = autoZooms(info.clicks, dto.sourceDurationMs)
    return list.length ? { ...opened, zooms: list } : null
  }, [clickInfo.data, dto, opened])
  const start: History | null = useMemo(
    () =>
      opened
        ? proposal
          ? { past: [opened], present: proposal, future: [] }
          : { past: [], present: opened, future: [] }
        : null,
    [opened, proposal],
  )
  const shown = hist ?? start
  const plan = shown?.present ?? null
  const sel = selected ?? plan?.clips[0]?.id ?? null
  const tracks = useMemo(() => ({ ...(dto?.tracks ?? {}), ...extraTracks }), [dto, extraTracks])
  const urls = useMemo(() => ({ ...(dto?.sourceUrls ?? {}), ...extraUrls }), [dto, extraUrls])
  const segments = useMemo(() => (plan ? planSegments(plan, tracks) : []), [plan, tracks])
  const spans = useMemo(() => (plan ? clipSpans(plan, segments) : []), [plan, segments])
  const clipsRef = useRef<HTMLDivElement>(null)
  const {
    ref: playerRef,
    timeMs,
    playing,
    total: outTotal,
    toggle,
    pause,
    seek,
  } = useMontagePlayer(segments, urls)
  const total = Math.max(1, outTotal)
  const original = dto?.sourceDurationMs ?? 0
  const at = plan ? clipAt(plan, segments, timeMs) : null
  const zooms = plan ? zoomsOf(plan) : []
  const zoomIndex = zooms.findIndex((z) => z.id === zoomSel)
  const zoomView = useZoomPreview(frameRef, playerRef, zooms, segments, timeMs)

  const push = (next: EditPlan, sel?: string) => {
    setHist((h) => {
      const cur = h ?? start
      return cur ? { past: [...cur.past, cur.present], present: next, future: [] } : null
    })
    if (sel) setSelected(sel)
  }
  const undo = () =>
    setHist((cur) => {
      const h = cur ?? start
      return h?.past.length
        ? { past: h.past.slice(0, -1), present: h.past.at(-1)!, future: [h.present, ...h.future] }
        : h
    })
  const redo = () =>
    setHist((cur) => {
      const h = cur ?? start
      return h?.future.length
        ? { past: [...h.past, h.present], present: h.future[0]!, future: h.future.slice(1) }
        : h
    })

  // Lot 7 — toast des zooms proposés (une fois).
  const announced = useRef(false)
  useEffect(() => {
    const n = proposal?.zooms?.length ?? 0
    if (!n || announced.current) return
    announced.current = true
    toast(
      n > 1 ? `${n} zooms proposés à partir de vos clics` : '1 zoom proposé à partir de vos clics',
    )
  }, [proposal])

  const setZooms = (next: Zoom[], select?: string | null) => {
    if (!plan) return
    push({ ...plan, zooms: normalizeZooms(next, original) })
    if (select !== undefined) setZoomSel(select)
  }
  const addZoom = () => {
    if (!plan) return
    const src = fromOutput(segments, timeMs)
    if (!src || src.track !== SELF) return toast('Placez la lecture sur la vidéo d’origine.')
    const start = src.t
    const end = Math.min(original, start + 2000)
    if (end - start < 1000) return toast('Placez la lecture à plus d’une seconde de la fin.')
    if (zooms.some((z) => start < z.end && end > z.start))
      return toast('Un zoom est déjà placé à cet endroit.')
    const z: Zoom = { id: newZoomId(), start, end, x: 0.5, y: 0.5, scale: ZOOM_DEFAULT_SCALE }
    setZooms([...zooms, z], z.id)
  }
  const proposeZooms = () => {
    const list = autoZooms(clicks, original, () => newZoomId())
    setZooms(list, null)
    toast(list.length ? 'Zooms proposés à partir de vos clics' : 'Aucun clic à zoomer')
  }
  const patchZoom = (zid: string, patch: Partial<Zoom>) =>
    setZooms(zooms.map((z) => (z.id === zid ? { ...z, ...patch } : z)))
  const onZoomEdge = (zid: string, side: 'start' | 'end', value: number) =>
    setHist((h) => {
      if (!h) return h
      const list = zoomsOf(h.present)
      const i = list.findIndex((z) => z.id === zid)
      const z = list[i]
      if (!z) return h
      const next =
        side === 'start'
          ? {
              ...z,
              start: Math.round(Math.min(Math.max(value, list[i - 1]?.end ?? 0), z.end - 500)),
            }
          : {
              ...z,
              end: Math.round(
                Math.max(Math.min(value, list[i + 1]?.start ?? original), z.start + 500),
              ),
            }
      return { ...h, present: { ...h.present, zooms: list.map((x) => (x.id === zid ? next : x)) } }
    })
  const onPreviewClick = (ev: ReactMouseEvent) => {
    const z = zooms[zoomIndex]
    if (!z || !frameRef.current) return toggle()
    const p = pointOnPreview(ev, frameRef.current, zoomView.current)
    patchZoom(z.id, clampCenter(p.x, p.y, z.scale))
  }

  const split = () => {
    if (!plan) return
    const r = splitAt(plan, segments, timeMs)
    if (r) push(r.plan, r.selected)
    else toast('Placez la lecture à plus d’une seconde du bord du clip.')
  }
  const remove = () => {
    if (!plan || !sel) return
    const next = removeClip(plan, sel)
    if (!next) return toast('Le montage doit garder au moins un clip.')
    push(next, next.clips[0]?.id)
    seek(0)
  }
  const revert = () => {
    if (!dto) return
    const next = initialPlan(dto.sourceDurationMs)
    push(next, next.clips[0]!.id)
    seek(0)
  }
  const addClip = async (other: VideoDto) => {
    if (!plan) return
    try {
      const res = await api('montage.addClip', id, other.id)
      setExtraTracks((t) => ({ ...t, [res.track]: res.data }))
      setExtraUrls((u) => ({ ...u, [res.track]: res.url }))
      const r = appendClip(plan, res.track, res.source)
      push(r.plan, r.selected)
      setAdding(false)
      toast('Clip ajouté')
    } catch (err) {
      toast(errorMessage(err))
    }
  }

  const changed = !!plan && !!opened && !samePlan(plan, opened)
  const finish = async () => {
    if (!plan) return
    if (!changed) return navigate(routes.video(id))
    pause()
    setSaving(true)
    try {
      // Zooms vus au montage (gardés, changés ou retirés) : ils ne seront plus proposés.
      await api('montage.apply', id, clicks.length ? { ...plan, zooms: zoomsOf(plan) } : plan)
      refreshData()
      toast('Montage enregistré')
      navigate(routes.video(id))
    } catch (err) {
      toast(errorMessage(err))
      setSaving(false)
    }
  }

  // Rognage : poignées du clip sélectionné.
  const drag = useRef<{ x: number; side: 'start' | 'end'; value: number; msPerPx: number } | null>(
    null,
  )
  const onGripDown = (ev: ReactPointerEvent, clipId: string, side: 'start' | 'end') => {
    if (!plan || !clipsRef.current) return
    ev.preventDefault()
    ev.stopPropagation()
    const clip = plan.clips.find((c) => c.id === clipId)
    if (!clip) return
    ;(ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId)
    drag.current = {
      x: ev.clientX,
      side,
      value: side === 'start' ? clip.start : clip.end,
      msPerPx: total / Math.max(1, clipsRef.current.clientWidth),
    }
    push(plan, clipId)
  }
  const onGripMove = (ev: ReactPointerEvent, clipId: string) => {
    const d = drag.current
    if (!d || !dto) return
    const value = d.value + (ev.clientX - d.x) * d.msPerPx
    setHist((h) =>
      h
        ? {
            ...h,
            present: trimClip(
              h.present,
              clipId,
              d.side,
              value,
              trackDurations(h.present, dto.sourceDurationMs),
            ),
          }
        : h,
    )
  }
  const onGripUp = () => {
    drag.current = null
  }

  // Mode transcription.
  const paras = useMemo(
    () => (plan ? paragraphs(plan, tracks, segments) : []),
    [plan, tracks, segments],
  )
  const neutral = useMemo(
    () => (plan ? { ...plan, cutFillers: false, cutSilences: false } : null),
    [plan],
  )
  const counts = useMemo(() => {
    if (!neutral) return { fillers: 0, silences: 0 }
    const segs = planSegments(neutral, tracks)
    const fillers = outputWords(tracks, segs).filter((w) => isFiller(w.text)).length
    const silences = paras.reduce(
      (n, p) => n + p.tokens.filter((t) => t.kind === 'silence').length,
      0,
    )
    return { fillers, silences }
  }, [neutral, tracks, paras])
  const transcribed = Object.keys(dto?.tracks ?? {}).length > 0 && !(job && job.state !== 'error')

  if (video.error || captions.error)
    return <div className={e.notice}>{video.error ?? captions.error}</div>

  const v = video.data
  const busy = saving || rendering !== null
  const doneLabel = mode === 'timeline' ? 'Enregistrer et quitter' : 'Terminé'

  return (
    <div className={e.page}>
      <header className={e.header}>
        <a href={`#${routes.video(id)}`} className={e.back} aria-label="Retour à la vidéo" />
        <h1 className={`${e.title} ${s.h1}`}>{v?.title ?? ''}</h1>
        {mode === 'transcript' && (
          <Button
            variant="ghost"
            iconOnly
            aria-label="Rechercher dans la transcription"
            aria-pressed={searching}
            onClick={() => {
              setSearching((on) => !on)
              setQuery('')
            }}
          >
            <IconSearch size={18} />
          </Button>
        )}
        <div className={s.history}>
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            className={s.histBtn}
            aria-label="Annuler la dernière action"
            disabled={!shown?.past.length}
            onClick={undo}
          >
            <IconUndo size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            className={s.histBtn}
            aria-label="Rétablir"
            disabled={!shown?.future.length}
            onClick={redo}
          >
            <IconRedo size={16} />
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className={e.h36}
          onClick={() => navigate(routes.video(id))}
        >
          Annuler
        </Button>
        <Button variant="secondary" size="sm" shape="pill" className={e.h36} onClick={revert}>
          Revenir à l’original
        </Button>
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          className={e.h36}
          onClick={() => setMode(mode === 'timeline' ? 'transcript' : 'timeline')}
        >
          {mode === 'timeline' ? 'Modifier par la transcription' : 'Couper et assembler'}
        </Button>
        <Button
          variant="primary"
          size="sm"
          shape="pill"
          className={e.h36wide}
          disabled={busy || !plan}
          onClick={() => void finish()}
        >
          {busy ? (
            <span className="sc-num">Montage… {Math.round((rendering ?? 0) * 100)} %</span>
          ) : (
            doneLabel
          )}
        </Button>
      </header>

      <div className={e.body}>
        <main className={s.main}>
          <div className={`${e.stage} ${s.stage}`}>
            {v && (
              <div ref={frameRef} className={s.zoomFrame} data-placing={zoomIndex >= 0}>
                <video
                  ref={playerRef}
                  className={e.video}
                  poster={v.thumbnailUrl ?? undefined}
                  preload="auto"
                  playsInline
                  onClick={onPreviewClick}
                  aria-label="Aperçu du montage"
                />
              </div>
            )}
            <Badge className={`${s.clipNow} sc-num`}>
              {at ? `Clip ${at.index + 1} · ${clock(at.offset)}` : 'Fin'}
            </Badge>
          </div>

          <div className={s.controlsWrap}>
            <div className={s.controls}>
              <Button
                variant="primary"
                iconOnly
                className={e.round}
                aria-label={playing ? 'Pause' : 'Lire'}
                onClick={toggle}
              >
                {playing ? (
                  <IconPause size={16} />
                ) : (
                  <IconPlay size={16} style={{ marginLeft: 2 }} />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label="Reculer de 5 secondes"
                onClick={() => seek(timeMs - 5000)}
              >
                <IconRestart size={16} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label="Avancer de 5 secondes"
                onClick={() => seek(timeMs + 5000)}
              >
                <IconForward size={16} />
              </Button>
              <span className={`${s.time} sc-num`}>
                {clock(timeMs)} <span className={e.total}>/ {clock(outTotal)}</span>
              </span>
              <label className={s.seek}>
                <span className="sc-sr">Position de lecture</span>
                <input
                  className={s.range}
                  type="range"
                  min={0}
                  max={total}
                  step={100}
                  value={Math.min(total, timeMs)}
                  onChange={(ev) => seek(Number(ev.target.value))}
                />
              </label>
              {mode === 'timeline' && (
                <div className={e.zoom}>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    aria-label="Dézoomer la frise"
                    onClick={() => setScale((z) => Math.max(1, z / 2))}
                  >
                    <IconZoomOut size={16} />
                  </Button>
                  <span className={`${s.zoomLabel} sc-num`}>{scale}×</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    aria-label="Zoomer la frise"
                    onClick={() => setScale((z) => Math.min(4, z * 2))}
                  >
                    <IconZoomIn size={16} />
                  </Button>
                </div>
              )}
            </div>
            {mode === 'transcript' && plan && (
              <div className={s.mini} aria-hidden="true">
                {plan.clips.map((c, i) => (
                  <span
                    key={c.id}
                    className={s.miniClip}
                    data-on={c.id === sel}
                    style={{ flex: `${Math.max(1, spans[i]?.duration ?? 0)} 1 0` }}
                  />
                ))}
                <span
                  className={s.miniHead}
                  style={{ left: `${((timeMs / total) * 100).toFixed(2)}%` }}
                />
              </div>
            )}
          </div>

          {mode === 'timeline' && plan && (
            <div className={s.timelineBlock}>
              <div className={s.toolbar}>
                <div className={s.tools}>
                  <Button variant="secondary" size="sm" shape="pill" onClick={split}>
                    <IconSplit size={14} strokeWidth={2} />
                    Scinder à <span className="sc-num">{clock(timeMs)}</span>
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    shape="pill"
                    disabled={plan.clips.length <= 1}
                    onClick={remove}
                  >
                    <IconTrash size={14} strokeWidth={2} />
                    Supprimer le clip
                  </Button>
                  <span aria-hidden="true" className={s.toolSep} />
                  <Button
                    variant="secondary"
                    size="sm"
                    shape="pill"
                    onClick={() => setAdding(true)}
                  >
                    <IconPlus size={14} strokeWidth={2} />
                    Ajouter un clip
                  </Button>
                  <span aria-hidden="true" className={s.toolSep} />
                  <Button variant="secondary" size="sm" shape="pill" onClick={addZoom}>
                    <IconZoomIn size={14} strokeWidth={2} />
                    Ajouter un zoom
                  </Button>
                  {clicks.length > 0 && (
                    <Button variant="secondary" size="sm" shape="pill" onClick={proposeZooms}>
                      Proposer les zooms des clics
                    </Button>
                  )}
                </div>
                <span className={`${s.durations} sc-num`}>
                  <IconTimer size={15} />
                  {clock(original)} → {clock(outTotal)}
                </span>
                <span />
              </div>
              <div className={e.card}>
                <div className={s.timeline} style={{ width: `${scale * 100}%` }}>
                  <div className={`${e.ticks} sc-num`}>
                    {ticks(total, scale).map((t) => (
                      <span
                        key={t}
                        className={e.tick}
                        style={{ left: `${((t / total) * 100).toFixed(2)}%` }}
                      >
                        {clock(t)}
                      </span>
                    ))}
                  </div>
                  <div className={s.clips} ref={clipsRef}>
                    {plan.clips.map((c, i) => {
                      const span = spans[i]
                      const on = c.id === sel
                      const title =
                        c.track === 'self' ? (v?.title ?? '') : (plan.sources[c.track]?.title ?? '')
                      const len = clock(span?.duration ?? 0)
                      return (
                        <button
                          key={c.id}
                          type="button"
                          className={s.clip}
                          aria-pressed={on}
                          aria-label={`Clip ${i + 1} · ${len}, ${title}`}
                          style={{ flex: `${Math.max(1, span?.duration ?? 0)} 1 0` }}
                          onClick={() => {
                            setSelected(c.id)
                            seek(span?.outStart ?? 0)
                          }}
                        >
                          <span aria-hidden="true" className={s.frames}>
                            {[0, 1, 2, 3, 4, 5].map((k) => (
                              <span key={k} />
                            ))}
                          </span>
                          <span aria-hidden="true" className={s.bars}>
                            {BARS.map((h, k) => (
                              <span key={k} style={{ height: `${h}%` }} />
                            ))}
                          </span>
                          <Badge className={`${s.clipBadge} sc-num`}>
                            Clip {i + 1} · {len}
                          </Badge>
                          {on && (
                            <>
                              <span
                                aria-hidden="true"
                                className={s.grip}
                                data-side="start"
                                onPointerDown={(ev) => onGripDown(ev, c.id, 'start')}
                                onPointerMove={(ev) => onGripMove(ev, c.id)}
                                onPointerUp={onGripUp}
                                onPointerCancel={onGripUp}
                                onClick={(ev) => ev.stopPropagation()}
                              />
                              <span
                                aria-hidden="true"
                                className={s.grip}
                                data-side="end"
                                onPointerDown={(ev) => onGripDown(ev, c.id, 'end')}
                                onPointerMove={(ev) => onGripMove(ev, c.id)}
                                onPointerUp={onGripUp}
                                onPointerCancel={onGripUp}
                                onClick={(ev) => ev.stopPropagation()}
                              />
                            </>
                          )}
                        </button>
                      )
                    })}
                  </div>
                  <ZoomRow
                    zooms={zooms}
                    segments={segments}
                    total={total}
                    selected={zoomSel}
                    onSelect={(z, a, b) => {
                      const off = zoomSel === z.id
                      setZoomSel(off ? null : z.id)
                      if (!off) seek(a + (b - a) / 2)
                    }}
                    onEdgeStart={() => plan && push(plan)}
                    onEdge={onZoomEdge}
                  />
                  <span
                    aria-hidden="true"
                    className={`${e.playhead} ${s.playhead}`}
                    style={{ left: `${Math.min(100, (timeMs / total) * 100).toFixed(2)}%` }}
                  />
                </div>
              </div>
              {zoomIndex >= 0 && (
                <ZoomPanel
                  zoom={zooms[zoomIndex]!}
                  index={zoomIndex}
                  onScale={(value) => {
                    const z = zooms[zoomIndex]!
                    patchZoom(z.id, { scale: value, ...clampCenter(z.x, z.y, value) })
                  }}
                  onRemove={() =>
                    setZooms(
                      zooms.filter((_, k) => k !== zoomIndex),
                      null,
                    )
                  }
                  onClose={() => setZoomSel(null)}
                />
              )}
              <div className={s.helpRow}>
                <span>
                  Rognez la vidéo en faisant glisser les poignées, puis utilisez « Scinder ».
                </span>
                <button type="button" className={s.helpLink} onClick={() => setHelp(true)}>
                  <IconInfo size={14} strokeWidth={2} />
                  En savoir plus sur le découpage
                </button>
              </div>
            </div>
          )}
        </main>

        {mode === 'transcript' && (
          <aside className={s.aside}>
            {!transcribed ? (
              <div className={s.asideBody}>
                <TranscribePrompt videoId={id} />
              </div>
            ) : (
              plan && (
                <>
                  <div className={s.asideBar}>
                    <div className={s.switchPill}>
                      Couper les silences{' '}
                      <span className={`${s.muted} sc-num`}>({counts.silences})</span>
                      <Switch
                        label="Couper les silences"
                        checked={plan.cutSilences}
                        onCheckedChange={(on) => push({ ...plan, cutSilences: on })}
                      />
                    </div>
                    <div className={s.switchPill}>
                      <span className="sc-num">{counts.fillers}</span>{' '}
                      {counts.fillers > 1 ? 'mots parasites retirés' : 'mot parasite retiré'}
                      <Switch
                        label="Retirer les mots parasites"
                        checked={plan.cutFillers}
                        onCheckedChange={(on) => push({ ...plan, cutFillers: on })}
                      />
                    </div>
                    <span className={e.spacer} />
                    <span className={`${s.totalPill} sc-num`}>
                      <span className={s.strike}>{clock(original)}</span>
                      <IconArrowRight size={12} strokeWidth={2} color="#737373" />
                      <span>{clock(segmentsDuration(segments))}</span>
                    </span>
                  </div>
                  <div className={s.asideBody}>
                    {searching && (
                      <Field
                        label="Rechercher dans la transcription"
                        hideLabel
                        placeholder="Rechercher dans la transcription"
                        icon={<IconSearch size={14} strokeWidth={2} />}
                        value={query}
                        autoFocus
                        onChange={(ev) => setQuery(ev.target.value)}
                        onKeyDown={(ev) => {
                          if (ev.key === 'Escape') {
                            ev.stopPropagation()
                            setSearching(false)
                            setQuery('')
                          }
                        }}
                        end={
                          <CloseButton
                            label="Fermer la recherche"
                            onClick={() => {
                              setSearching(false)
                              setQuery('')
                            }}
                          />
                        }
                      />
                    )}
                    <div className={s.note}>
                      Cliquez sur un mot pour le couper de la vidéo, cliquez à nouveau pour le
                      restaurer.
                    </div>
                    {paras.map((p) => (
                      <div key={p.key} className={s.para}>
                        <span className={`${s.paraTime} sc-num`}>
                          {p.outStart === null ? '—' : clock(p.outStart)}
                        </span>
                        <p className={s.paraText}>
                          {p.tokens.map((t) =>
                            t.kind === 'silence' ? (
                              <span key={t.key}>
                                <button
                                  type="button"
                                  className={`${s.tokSil} sc-num`}
                                  aria-pressed={t.cut}
                                  aria-label={`Silence de ${t.seconds} s`}
                                  onClick={() => push({ ...plan, cutSilences: !plan.cutSilences })}
                                >
                                  {t.seconds} s
                                </button>{' '}
                              </span>
                            ) : (
                              <span key={t.key}>
                                <button
                                  type="button"
                                  className={s.tok}
                                  data-filler={t.filler}
                                  data-match={
                                    !!query.trim() && findMatches(t.text, query).length > 0
                                  }
                                  aria-pressed={t.cut}
                                  onClick={() =>
                                    t.filler
                                      ? push({ ...plan, cutFillers: !plan.cutFillers })
                                      : push(toggleWord(plan, t.track, t.wordId))
                                  }
                                >
                                  {t.text}
                                </button>{' '}
                              </span>
                            ),
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )
            )}
          </aside>
        )}
      </div>

      <AddClipDialog
        open={adding}
        videoId={id}
        onClose={() => setAdding(false)}
        onPick={(other) => void addClip(other)}
      />
      <Dialog
        open={help}
        onClose={() => setHelp(false)}
        title="Découper une vidéo"
        closeLabel="Fermer"
        footer={
          <Button variant="primary" onClick={() => setHelp(false)}>
            J’ai compris
          </Button>
        }
      >
        <ul className={s.helpList}>
          <li>
            Cliquez sur un clip pour le sélectionner, puis faites glisser ses poignées noires.
          </li>
          <li>« Scinder » coupe le clip à l’endroit de la lecture.</li>
          <li>« Supprimer le clip » retire le clip sélectionné.</li>
          <li>« Ajouter un clip » place une autre vidéo de la bibliothèque à la fin.</li>
          <li>
            La vidéo d’origine est gardée : « Revenir à l’original » annule tout le montage, même
            après l’enregistrement.
          </li>
        </ul>
      </Dialog>
    </div>
  )
}

/** Hauteurs des barres d'aperçu du son dans un clip (Montage.dc.html). */
const BARS = [40, 70, 30, 90, 55, 65, 25, 60, 80, 35, 50, 75]

function AddClipDialog({
  open,
  videoId,
  onClose,
  onPick,
}: {
  open: boolean
  videoId: string
  onClose: () => void
  onPick: (v: VideoDto) => void
}) {
  const [query, setQuery] = useState('')
  const list = useAsync(
    () => (open ? api('videos.list', { state: 'active' }) : Promise.resolve([])),
    [open],
  )
  const videos = (list.data ?? []).filter(
    (v) => v.id !== videoId && (!query.trim() || findMatches(v.title, query).length > 0),
  )
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Ajouter un clip"
      closeLabel="Fermer"
      width={520}
      className={s.addDialog}
    >
      <Field
        label="Rechercher"
        hideLabel
        placeholder="Rechercher dans la bibliothèque"
        icon={<IconSearch size={14} strokeWidth={2} />}
        value={query}
        onChange={(ev) => setQuery(ev.target.value)}
      />
      <div className={s.libList}>
        {list.data && !videos.length && (
          <div className={s.libEmpty}>
            {query.trim()
              ? 'Aucune vidéo ne correspond.'
              : 'Aucune autre vidéo dans la bibliothèque.'}
          </div>
        )}
        {videos.map((v) => (
          <button key={v.id} type="button" className={s.lib} onClick={() => onPick(v)}>
            <span className={s.libThumb}>
              {v.thumbnailUrl && <img src={v.thumbnailUrl} alt="" />}
              <Badge className={`${s.libDur} sc-num`}>{formatDuration(v.durationMs)}</Badge>
            </span>
            <span className={s.libText}>
              <span className={s.libTitle}>{v.title}</span>
              <span className={s.libMeta}>{timeAgo(v.createdAt)}</span>
            </span>
            <span className={s.libAdd} aria-hidden="true">
              Ajouter
            </span>
          </button>
        ))}
      </div>
      <div className={s.libFoot}>Le clip est ajouté à la fin de la vidéo.</div>
    </Dialog>
  )
}
