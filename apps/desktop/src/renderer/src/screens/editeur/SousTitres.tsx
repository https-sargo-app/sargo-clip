import {
  Button,
  Dialog,
  Field,
  IconChevronDown,
  IconDownload,
  IconPause,
  IconPlay,
  IconPlus,
  IconSearch,
  IconZoomIn,
  IconZoomOut,
  Menu,
  MenuItem,
  MenuSeparator,
  Pill,
  Seg,
} from '@sargo/ui'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  addLineAt,
  editLineText,
  findMatches,
  LANGUAGES,
  languageName,
  newId,
  removeLine,
  replaceAll,
  splitLine,
  type CaptionStyle,
  type Track,
} from '../../../../shared/transcript'
import { api, errorMessage } from '../../api'
import { CaptionOverlay, lineAt } from '../../components/CaptionOverlay'
import { POSITIONS, PRESET_ORDER, PRESETS, presetSample } from '../../components/captions'
import { toast } from '../../components/toast'
import { TranscribePrompt } from '../../components/TranscribePrompt'
import { useAsync } from '../../hooks/useAsync'
import { useCaptions } from '../../hooks/useCaptions'
import { routes } from '../../routes'
import { useJob } from '../../transcription-store'
import e from './editor.module.css'
import s from './SousTitres.module.css'
import { clock, ticks, useCaptionScale, useVideoClock } from './useVideoClock'

const SAVE_LABEL = {
  saved: 'Enregistré',
  dirty: 'Modifications non enregistrées',
  error: 'Échec de l’enregistrement',
} as const

/** Écran 4 — sous-titres : correction ligne par ligne, style, export .srt. */
export function SousTitres() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const video = useAsync(() => api('videos.get', id), [id])
  const v = video.data
  const cap = useCaptions(id)
  const job = useJob(id)
  const [tab, setTab] = useState<'edit' | 'style'>('edit')
  const [zoom, setZoom] = useState(1)
  const [query, setQuery] = useState('')
  const [replacement, setReplacement] = useState('')
  const [relaunch, setRelaunch] = useState<{ code: string | null } | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const { ref: videoRef, timeMs, playing, toggle, seek } = useVideoClock(v?.videoUrl)
  useCaptionScale(stageRef)
  const wave = useAsync(() => api('media.waveform', id, 96), [id, v?.updatedAt])

  // État à l'ouverture, pour « Annuler ».
  const initial = useRef<{ tracks: Record<string, Track>; style: CaptionStyle } | null>(null)
  useEffect(() => {
    if (cap.dto && !initial.current)
      initial.current = { tracks: cap.dto.tracks, style: cap.dto.style }
  }, [cap.dto])

  // Nouvelle ligne : focus sur son texte.
  useEffect(() => {
    if (!focusId) return
    document.getElementById(`ligne-${focusId}`)?.focus()
  }, [focusId, cap.lines])

  const style = cap.style
  const duration = cap.dto?.durationMs || v?.durationMs || 1
  const current = lineAt(cap.lines, timeMs)
  const shown = useMemo(
    () => (query.trim() ? cap.lines.filter((l) => findMatches(l.text, query).length) : cap.lines),
    [cap.lines, query],
  )
  const matches = useMemo(
    () => (query.trim() ? cap.lines.reduce((n, l) => n + findMatches(l.text, query).length, 0) : 0),
    [cap.lines, query],
  )
  const peaks = wave.data ?? []
  const maxPeak = Math.max(0.001, ...peaks)
  const transcribed = !!cap.dto && (cap.dto.transcribed || cap.lines.length > 0)
  const busy = !!job && job.state !== 'error'

  const exportSrt = async () => {
    try {
      await cap.flush()
      const res = await window.sargo.media.exportSrt(id)
      if (res.ok) toast('Sous-titres exportés')
      else if (res.reason === 'failed') toast(res.message ?? 'Export impossible.')
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  const saveAndQuit = async () => {
    try {
      await cap.flush()
      navigate(routes.video(id))
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  const cancel = async () => {
    try {
      if (initial.current && cap.saving !== 'saved') await cap.flush()
      if (initial.current) await api('captions.save', id, initial.current)
    } catch {
      // Rien à défaire si l'état initial ne peut pas être rétabli.
    }
    navigate(routes.video(id))
  }
  const retranscribe = (code: string | null) => {
    setRelaunch(null)
    api('transcription.start', id, code).catch((err) => toast(errorMessage(err)))
  }

  if (video.error) return <div className={e.notice}>{video.error}</div>

  return (
    <div className={e.page}>
      <header className={e.header}>
        <a href={`#${routes.video(id)}`} className={e.back} aria-label="Retour à la vidéo" />
        <div className={e.titles}>
          <h1 className={e.title}>{v?.title ?? ''}</h1>
          <span className={e.status} role="status">
            <span className={e.dot} data-state={cap.saving} />
            Sous-titres · {SAVE_LABEL[cap.saving]}
          </span>
        </div>
        <Button variant="ghost" size="sm" className={e.h36} onClick={() => void cancel()}>
          Annuler
        </Button>
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          className={e.h36}
          disabled={!cap.lines.length}
          onClick={() => void exportSrt()}
        >
          <IconDownload size={14} strokeWidth={2} />
          Exporter .srt
        </Button>
        <Button
          variant="primary"
          size="sm"
          shape="pill"
          className={e.h36wide}
          onClick={() => void saveAndQuit()}
        >
          Enregistrer et quitter
        </Button>
      </header>

      <div className={e.body}>
        <aside className={s.aside}>
          <div className={s.tabsBar}>
            <Seg
              label="Sous-titres"
              value={tab}
              onChange={setTab}
              options={[
                { value: 'edit', label: 'Texte' },
                { value: 'style', label: 'Style' },
              ]}
            />
          </div>

          {tab === 'edit' && (
            <div className={s.panel}>
              {!transcribed || busy ? (
                <TranscribePrompt videoId={id} />
              ) : (
                <>
                  <div className={s.row}>
                    <Menu
                      label="Langue de la transcription"
                      placement="bottom-start"
                      width={240}
                      trigger={(props) => (
                        <Button variant="secondary" className={s.langBtn} {...props}>
                          {languageName(cap.dto?.language ?? 'fr')}
                          {cap.dto?.autoLanguage && <Pill className={s.auto}>auto</Pill>}
                          <IconChevronDown size={14} strokeWidth={2} color="#737373" />
                        </Button>
                      )}
                    >
                      <MenuItem onSelect={() => setRelaunch({ code: null })}>
                        Détecter automatiquement
                      </MenuItem>
                      <MenuSeparator />
                      {Object.entries(LANGUAGES).map(([code, name]) => (
                        <MenuItem key={code} onSelect={() => setRelaunch({ code })}>
                          {name}
                        </MenuItem>
                      ))}
                    </Menu>
                    <Field
                      label="Rechercher et remplacer"
                      hideLabel
                      placeholder="Rechercher et remplacer"
                      icon={<IconSearch size={14} strokeWidth={2} />}
                      value={query}
                      onChange={(ev) => setQuery(ev.target.value)}
                      wrapperClassName={s.search}
                    />
                  </div>
                  {query.trim() && (
                    <div className={s.replace}>
                      <Field
                        label="Remplacer par"
                        hideLabel
                        placeholder="Remplacer par"
                        value={replacement}
                        onChange={(ev) => setReplacement(ev.target.value)}
                        wrapperClassName={s.search}
                      />
                      <Button
                        variant="secondary"
                        disabled={!matches}
                        onClick={() => {
                          const n = matches
                          cap.update((d) => ({
                            ...d,
                            tracks: replaceAll(d.tracks, cap.segments, query, replacement).tracks,
                          }))
                          toast(n > 1 ? `${n} remplacements` : '1 remplacement')
                          setQuery('')
                        }}
                      >
                        Tout remplacer
                      </Button>
                    </div>
                  )}
                  <div className={s.hint}>
                    {query.trim() ? (
                      <>
                        <span className="sc-num">{matches}</span>{' '}
                        {matches > 1 ? 'résultats' : 'résultat'}
                      </>
                    ) : (
                      <>
                        <span className="sc-num">{cap.lines.length}</span> lignes · cliquez sur un
                        texte pour le corriger, la vidéo se place au bon moment.
                      </>
                    )}
                  </div>
                  <div className={s.list}>
                    {shown.map((l, i) => {
                      const max = (style?.maxChars ?? 42) * 2
                      const ref = { track: l.track, id: l.id }
                      return (
                        <div
                          key={`${l.track}:${l.id}`}
                          className={s.cap}
                          data-active={current?.id === l.id && current.track === l.track}
                        >
                          <button
                            type="button"
                            className={s.tc}
                            onClick={() => seek(l.start)}
                            aria-label={`Aller à ${clock(l.start)}`}
                          >
                            <span className={s.tcStart}>{clock(l.start)}</span>
                            <span>{clock(l.end)}</span>
                          </button>
                          <div className={s.capBody}>
                            <label className="sc-sr" htmlFor={`ligne-${l.id}`}>
                              Ligne {i + 1}
                            </label>
                            <textarea
                              id={`ligne-${l.id}`}
                              rows={2}
                              value={l.text}
                              onChange={(ev) => {
                                const text = ev.target.value
                                cap.update((d) => ({
                                  ...d,
                                  tracks: editLineText(d.tracks, ref, text),
                                }))
                              }}
                              onFocus={() => seek(l.start)}
                            />
                            <div className={s.capFoot}>
                              <span className={`${s.len} sc-num`} data-over={l.text.length > max}>
                                {l.text.length} / {max}
                              </span>
                              <span className={e.spacer} />
                              <Button
                                variant="ghost"
                                size="sm"
                                className={s.small}
                                aria-label={`Scinder la ligne ${i + 1}`}
                                onClick={() =>
                                  cap.update((d) => ({
                                    ...d,
                                    tracks: splitLine(d.tracks, ref, l.text),
                                  }))
                                }
                              >
                                Scinder
                              </Button>
                              <Button
                                variant="danger-ghost"
                                size="sm"
                                className={s.small}
                                aria-label={`Supprimer la ligne ${i + 1}`}
                                onClick={() =>
                                  cap.update((d) => ({ ...d, tracks: removeLine(d.tracks, ref) }))
                                }
                              >
                                Supprimer
                              </Button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <Button
                    variant="secondary"
                    block
                    className={s.add}
                    onClick={() => {
                      const lineId = newId('l')
                      cap.update((d) => ({
                        ...d,
                        tracks: addLineAt(d.tracks, cap.segments, timeMs, 'Nouvelle ligne', lineId)
                          .tracks,
                      }))
                      setFocusId(lineId)
                    }}
                  >
                    <IconPlus size={14} strokeWidth={2} />
                    Ajouter une ligne à <span className="sc-num">{clock(timeMs)}</span>
                  </Button>
                </>
              )}
            </div>
          )}

          {tab === 'style' && style && (
            <div className={s.stylePanel}>
              <div className={s.group}>
                <div className={s.label}>Préréglages</div>
                <div className={s.presets}>
                  {PRESET_ORDER.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={s.preset}
                      aria-pressed={style.preset === p}
                      onClick={() =>
                        cap.update((d) => ({ ...d, style: { ...d.style, preset: p } }))
                      }
                    >
                      <span className={s.sample}>
                        <span style={presetSample(p)}>Bonjour à tous</span>
                      </span>
                      <span className={s.presetName}>{PRESETS[p].label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className={s.group}>
                <div className={s.label}>Position</div>
                <Seg
                  label="Position"
                  value={style.position}
                  onChange={(position) =>
                    cap.update((d) => ({ ...d, style: { ...d.style, position } }))
                  }
                  options={POSITIONS}
                />
              </div>
              <label className={s.rangeLabel}>
                <span className={s.rangeHead}>
                  <span className={s.label}>Taille du texte</span>
                  <span className={`${s.rangeValue} sc-num`}>{style.size} px</span>
                </span>
                <input
                  className={s.range}
                  type="range"
                  min={14}
                  max={40}
                  value={style.size}
                  onChange={(ev) => {
                    const size = Number(ev.target.value)
                    cap.update((d) => ({ ...d, style: { ...d.style, size } }))
                  }}
                />
              </label>
              <label className={s.rangeLabel}>
                <span className={s.rangeHead}>
                  <span className={s.label}>Caractères par ligne</span>
                  <span className={`${s.rangeValue} sc-num`}>{style.maxChars}</span>
                </span>
                <input
                  className={s.range}
                  type="range"
                  min={24}
                  max={60}
                  value={style.maxChars}
                  onChange={(ev) => {
                    const maxChars = Number(ev.target.value)
                    cap.update((d) => ({ ...d, style: { ...d.style, maxChars } }))
                  }}
                />
              </label>
            </div>
          )}
        </aside>

        <main className={s.main}>
          <div ref={stageRef} className={`${e.stage} ${s.stage}`}>
            {v && (
              <video
                ref={videoRef}
                className={e.video}
                src={v.videoUrl}
                poster={v.thumbnailUrl ?? undefined}
                preload="metadata"
                playsInline
                onClick={toggle}
                aria-label="Vidéo"
              />
            )}
            {style && <CaptionOverlay line={current} timeMs={timeMs} style={style} />}
          </div>

          <div className={e.controls}>
            <Button
              variant="primary"
              iconOnly
              className={e.round}
              aria-label={playing ? 'Pause' : 'Lire'}
              onClick={toggle}
            >
              {playing ? <IconPause size={16} /> : <IconPlay size={16} style={{ marginLeft: 2 }} />}
            </Button>
            <span className={`${e.time} sc-num`}>
              {clock(timeMs)} <span className={e.total}>/ {clock(duration)}</span>
            </span>
            <span className={e.spacer} />
            {style && (
              <>
                <Pill className={s.pill}>{PRESETS[style.preset].label}</Pill>
                <Pill className={s.pill}>
                  {POSITIONS.find((p) => p.value === style.position)?.label}
                </Pill>
                <Pill className={`${s.pill} sc-num`}>{style.size} px</Pill>
              </>
            )}
            <span aria-hidden="true" className={e.sep} />
            <div className={e.zoom}>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label="Dézoomer la frise"
                onClick={() => setZoom((z) => Math.max(1, z / 2))}
              >
                <IconZoomOut size={16} />
              </Button>
              <span className={`${e.zoomLabel} sc-num`}>{zoom}×</span>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label="Zoomer la frise"
                onClick={() => setZoom((z) => Math.min(4, z * 2))}
              >
                <IconZoomIn size={16} />
              </Button>
            </div>
          </div>

          <div className={e.card}>
            <div className={s.timeline} style={{ width: `${zoom * 100}%` }}>
              <div className={`${e.ticks} sc-num`}>
                {ticks(duration, zoom).map((t) => (
                  <span
                    key={t}
                    className={e.tick}
                    style={{ left: `calc(82px + (100% - 82px) * ${(t / duration).toFixed(4)})` }}
                  >
                    {clock(t)}
                  </span>
                ))}
              </div>
              <div className={s.trackRow}>
                <span className={s.trackName}>Sous-titres</span>
                <div className={s.blocks}>
                  {cap.lines.map((l, i) => (
                    <button
                      key={`${l.track}:${l.id}`}
                      type="button"
                      className={s.blk}
                      aria-current={current?.id === l.id && current.track === l.track}
                      aria-label={`Ligne ${i + 1}`}
                      onClick={() => seek(l.start)}
                      style={{
                        left: `${((l.start / duration) * 100).toFixed(2)}%`,
                        width: `calc(${(((l.end - l.start) / duration) * 100).toFixed(2)}% - 2px)`,
                      }}
                    >
                      {l.text}
                    </button>
                  ))}
                </div>
              </div>
              <div className={s.trackRow}>
                <span className={s.trackName}>Audio</span>
                <div
                  className={s.wave}
                  aria-hidden="true"
                  onClick={(ev) => {
                    const r = ev.currentTarget.getBoundingClientRect()
                    seek(((ev.clientX - r.left) / r.width) * duration)
                  }}
                >
                  {peaks.map((p, i) => (
                    <span
                      key={i}
                      className={s.bar2}
                      style={{ height: `${Math.max(4, Math.round((p / maxPeak) * 100))}%` }}
                    />
                  ))}
                </div>
              </div>
              <span
                aria-hidden="true"
                className={e.playhead}
                style={{
                  left: `calc(82px + (100% - 82px) * ${Math.min(1, timeMs / duration).toFixed(4)})`,
                }}
              />
            </div>
          </div>
        </main>
      </div>

      <Dialog
        open={!!relaunch}
        onClose={() => setRelaunch(null)}
        title="Transcrire à nouveau ?"
        closeLabel="Fermer"
        description={
          relaunch?.code
            ? `La vidéo sera transcrite en ${languageName(relaunch.code).toLowerCase()}. Vos corrections seront remplacées.`
            : 'La langue sera détectée automatiquement. Vos corrections seront remplacées.'
        }
        footer={
          <>
            <Button variant="ghost" onClick={() => setRelaunch(null)}>
              Annuler
            </Button>
            <Button variant="primary" onClick={() => retranscribe(relaunch?.code ?? null)}>
              Transcrire
            </Button>
          </>
        }
      />
    </div>
  )
}
