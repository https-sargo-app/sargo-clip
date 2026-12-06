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
import { t } from '../../../../shared/i18n'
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
    toast(t('montage.nbZoomsProposes', { count: n }))
  }, [proposal])

  const setZooms = (next: Zoom[], select?: string | null) => {
    if (!plan) return
    push({ ...plan, zooms: normalizeZooms(next, original) })
    if (select !== undefined) setZoomSel(select)
  }
  const addZoom = () => {
    if (!plan) return
    const src = fromOutput(segments, timeMs)
    if (!src || src.track !== SELF) return toast(t('montage.placerSurOrigine'))
    const start = src.t
    const end = Math.min(original, start + 2000)
    if (end - start < 1000) return toast(t('montage.placerAvantFin'))
    if (zooms.some((z) => start < z.end && end > z.start)) return toast(t('montage.zoomDejaIci'))
    const z: Zoom = { id: newZoomId(), start, end, x: 0.5, y: 0.5, scale: ZOOM_DEFAULT_SCALE }
    setZooms([...zooms, z], z.id)
  }
  const proposeZooms = () => {
    const list = autoZooms(clicks, original, () => newZoomId())
    setZooms(list, null)
    toast(list.length ? t('montage.zoomsProposes') : t('montage.aucunClic'))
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
    else toast(t('montage.placerLoinBord'))
  }
  const remove = () => {
    if (!plan || !sel) return
    const next = removeClip(plan, sel)
    if (!next) return toast(t('montage.garderUnClip'))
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
      setExtraTracks((prev) => ({ ...prev, [res.track]: res.data }))
      setExtraUrls((u) => ({ ...u, [res.track]: res.url }))
      const r = appendClip(plan, res.track, res.source)
      push(r.plan, r.selected)
      setAdding(false)
      toast(t('montage.clipAjoute'))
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
      toast(t('montage.montageEnregistre'))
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
      (n, p) => n + p.tokens.filter((tok) => tok.kind === 'silence').length,
      0,
    )
    return { fillers, silences }
  }, [neutral, tracks, paras])
  const transcribed = Object.keys(dto?.tracks ?? {}).length > 0 && !(job && job.state !== 'error')

  if (video.error || captions.error)
    return <div className={e.notice}>{video.error ?? captions.error}</div>

  const v = video.data
  const busy = saving || rendering !== null
  const doneLabel = mode === 'timeline' ? t('editeur.enregistrerEtQuitter') : t('montage.termine')

  return (
    <div className={e.page}>
      <header className={e.header}>
        <a href={`#${routes.video(id)}`} className={e.back} aria-label={t('editeur.retourVideo')} />
        <h1 className={`${e.title} ${s.h1}`}>{v?.title ?? ''}</h1>
        {mode === 'transcript' && (
          <Button
            variant="ghost"
            iconOnly
            aria-label={t('montage.rechercherTranscription')}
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
            aria-label={t('montage.annulerDerniereAction')}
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
            aria-label={t('montage.retablir')}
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
          {t('editeur.annuler')}
        </Button>
        <Button variant="secondary" size="sm" shape="pill" className={e.h36} onClick={revert}>
          {t('montage.revenirOriginal')}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          className={e.h36}
          onClick={() => setMode(mode === 'timeline' ? 'transcript' : 'timeline')}
        >
          {mode === 'timeline' ? t('montage.modifierTranscription') : t('montage.couperAssembler')}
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
            <span className="sc-num">
              {t('montage.progression', { percent: Math.round((rendering ?? 0) * 100) })}
            </span>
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
                  aria-label={t('montage.apercu')}
                />
              </div>
            )}
            <Badge className={`${s.clipNow} sc-num`}>
              {at
                ? t('montage.clipPosition', { n: at.index + 1, time: clock(at.offset) })
                : t('montage.fin')}
            </Badge>
          </div>

          <div className={s.controlsWrap}>
            <div className={s.controls}>
              <Button
                variant="primary"
                iconOnly
                className={e.round}
                aria-label={playing ? t('editeur.pause') : t('editeur.lire')}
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
                aria-label={t('montage.reculer')}
                onClick={() => seek(timeMs - 5000)}
              >
                <IconRestart size={16} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={t('montage.avancer')}
                onClick={() => seek(timeMs + 5000)}
              >
                <IconForward size={16} />
              </Button>
              <span className={`${s.time} sc-num`}>
                {clock(timeMs)} <span className={e.total}>/ {clock(outTotal)}</span>
              </span>
              <label className={s.seek}>
                <span className="sc-sr">{t('montage.positionLecture')}</span>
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
                    aria-label={t('editeur.dezoomerFrise')}
                    onClick={() => setScale((z) => Math.max(1, z / 2))}
                  >
                    <IconZoomOut size={16} />
                  </Button>
                  <span className={`${s.zoomLabel} sc-num`}>
                    {t('editeur.facteurZoom', { zoom: scale })}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    aria-label={t('editeur.zoomerFrise')}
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
                    <span className="sc-num">{t('montage.scinderA', { time: clock(timeMs) })}</span>
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    shape="pill"
                    disabled={plan.clips.length <= 1}
                    onClick={remove}
                  >
                    <IconTrash size={14} strokeWidth={2} />
                    {t('montage.supprimerClip')}
                  </Button>
                  <span aria-hidden="true" className={s.toolSep} />
                  <Button
                    variant="secondary"
                    size="sm"
                    shape="pill"
                    onClick={() => setAdding(true)}
                  >
                    <IconPlus size={14} strokeWidth={2} />
                    {t('montage.ajouterClip')}
                  </Button>
                  <span aria-hidden="true" className={s.toolSep} />
                  <Button variant="secondary" size="sm" shape="pill" onClick={addZoom}>
                    <IconZoomIn size={14} strokeWidth={2} />
                    {t('montage.ajouterZoom')}
                  </Button>
                  {clicks.length > 0 && (
                    <Button variant="secondary" size="sm" shape="pill" onClick={proposeZooms}>
                      {t('montage.proposerZooms')}
                    </Button>
                  )}
                </div>
                <span className={`${s.durations} sc-num`}>
                  <IconTimer size={15} />
                  {clock(original)} → {clock(outTotal)}
                </span>
                <span />
              </div>
              <div className={`${e.card} ${e.timelineCard}`}>
                <div className={s.timeline} style={{ width: `${scale * 100}%` }}>
                  <div className={`${e.ticks} sc-num`}>
                    {ticks(total, scale).map((tick) => (
                      <span
                        key={tick}
                        className={e.tick}
                        style={{ left: `${((tick / total) * 100).toFixed(2)}%` }}
                      >
                        {clock(tick)}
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
                          aria-label={t('montage.clipLabel', { n: i + 1, duration: len, title })}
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
                            {t('montage.clipPosition', { n: i + 1, time: len })}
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
                <span>{t('montage.aideRognage')}</span>
                <button type="button" className={s.helpLink} onClick={() => setHelp(true)}>
                  <IconInfo size={14} strokeWidth={2} />
                  {t('montage.enSavoirPlus')}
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
                      {t('montage.couperSilences')}{' '}
                      <span className={`${s.muted} sc-num`}>({counts.silences})</span>
                      <Switch
                        label={t('montage.couperSilences')}
                        checked={plan.cutSilences}
                        onCheckedChange={(on) => push({ ...plan, cutSilences: on })}
                      />
                    </div>
                    <div className={s.switchPill}>
                      <span className="sc-num">
                        {t('montage.nbMotsParasitesRetires', { count: counts.fillers })}
                      </span>
                      <Switch
                        label={t('montage.retirerMotsParasites')}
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
                        label={t('montage.rechercherTranscription')}
                        hideLabel
                        placeholder={t('montage.rechercherTranscription')}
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
                            label={t('montage.fermerRecherche')}
                            onClick={() => {
                              setSearching(false)
                              setQuery('')
                            }}
                          />
                        }
                      />
                    )}
                    <div className={s.note}>{t('montage.aideMots')}</div>
                    {paras.map((p) => (
                      <div key={p.key} className={s.para}>
                        <span className={`${s.paraTime} sc-num`}>
                          {p.outStart === null ? '—' : clock(p.outStart)}
                        </span>
                        <p className={s.paraText}>
                          {p.tokens.map((tok) =>
                            tok.kind === 'silence' ? (
                              <span key={tok.key}>
                                <button
                                  type="button"
                                  className={`${s.tokSil} sc-num`}
                                  aria-pressed={tok.cut}
                                  aria-label={t('montage.silenceDe', { seconds: tok.seconds })}
                                  onClick={() => push({ ...plan, cutSilences: !plan.cutSilences })}
                                >
                                  {t('montage.secondes', { seconds: tok.seconds })}
                                </button>{' '}
                              </span>
                            ) : (
                              <span key={tok.key}>
                                <button
                                  type="button"
                                  className={s.tok}
                                  data-filler={tok.filler}
                                  data-match={
                                    !!query.trim() && findMatches(tok.text, query).length > 0
                                  }
                                  aria-pressed={tok.cut}
                                  onClick={() =>
                                    tok.filler
                                      ? push({ ...plan, cutFillers: !plan.cutFillers })
                                      : push(toggleWord(plan, tok.track, tok.wordId))
                                  }
                                >
                                  {tok.text}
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
        title={t('montage.aideTitre')}
        closeLabel={t('editeur.fermer')}
        footer={
          <Button variant="primary" onClick={() => setHelp(false)}>
            {t('montage.compris')}
          </Button>
        }
      >
        <ul className={s.helpList}>
          <li>{t('montage.aideSelection')}</li>
          <li>{t('montage.aideScinder')}</li>
          <li>{t('montage.aideSupprimer')}</li>
          <li>{t('montage.aideAjouter')}</li>
          <li>{t('montage.aideOriginal')}</li>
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
      title={t('montage.ajouterClip')}
      closeLabel={t('editeur.fermer')}
      width={520}
      className={s.addDialog}
    >
      <Field
        label={t('montage.rechercher')}
        hideLabel
        placeholder={t('montage.rechercherBibliotheque')}
        icon={<IconSearch size={14} strokeWidth={2} />}
        value={query}
        onChange={(ev) => setQuery(ev.target.value)}
      />
      <div className={s.libList}>
        {list.data && !videos.length && (
          <div className={s.libEmpty}>
            {query.trim() ? t('montage.aucuneCorrespondance') : t('montage.aucuneAutreVideo')}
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
              {t('montage.ajouter')}
            </span>
          </button>
        ))}
      </div>
      <div className={s.libFoot}>{t('montage.ajouteALaFin')}</div>
    </Dialog>
  )
}
