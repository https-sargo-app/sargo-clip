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
import { locale, t, upperText, type Key } from '../../../../shared/i18n'
import {
  addLineAt,
  editLineText,
  findMatches,
  LANGUAGES,
  newId,
  removeLine,
  replaceAll,
  splitLine,
  type CaptionPosition,
  type CaptionPreset,
  type CaptionStyle,
  type Track,
} from '../../../../shared/transcript'
import { api, errorMessage } from '../../api'
import { CaptionOverlay, lineAt } from '../../components/CaptionOverlay'
import { POSITIONS, PRESET_ORDER, presetSample } from '../../components/captions'
import { toast } from '../../components/toast'
import { TranscribePrompt } from '../../components/TranscribePrompt'
import { useAsync } from '../../hooks/useAsync'
import { useCaptions } from '../../hooks/useCaptions'
import { routes } from '../../routes'
import { useJob } from '../../transcription-store'
import e from './editor.module.css'
import s from './SousTitres.module.css'
import { clock, ticks, useCaptionScale, useVideoClock } from './useVideoClock'

const SAVE_STATUS = {
  saved: 'sousTitres.statutEnregistre',
  dirty: 'sousTitres.statutNonEnregistre',
  error: 'sousTitres.statutEchec',
} as const satisfies Record<string, Key>

const PRESET_LABEL: Record<CaptionPreset, Key> = {
  box: 'sousTitres.presetBox',
  outline: 'sousTitres.presetOutline',
  karaoke: 'sousTitres.presetKaraoke',
  social: 'sousTitres.presetSocial',
  minimal: 'sousTitres.presetMinimal',
  band: 'sousTitres.presetBand',
}

const POSITION_LABEL: Record<CaptionPosition, Key> = {
  top: 'sousTitres.positionHaut',
  middle: 'sousTitres.positionMilieu',
  bottom: 'sousTitres.positionBas',
}

/** Nom d'une langue parlée dans la langue de l'interface (« français », « English »…). */
function languageName(code: string): string {
  try {
    const names = new Intl.DisplayNames([locale()], { type: 'language', fallback: 'none' })
    return names.of(code) ?? upperText(code)
  } catch {
    return upperText(code)
  }
}

/** Nom de langue en tête de libellé (menu, bouton) : initiale en capitale. */
function languageLabel(code: string): string {
  const name = languageName(code)
  return upperText(name.charAt(0)) + name.slice(1)
}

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
      if (res.ok) toast(t('sousTitres.sousTitresExportes'))
      else if (res.reason === 'failed') toast(res.message ?? t('sousTitres.exportImpossible'))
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
        <a href={`#${routes.video(id)}`} className={e.back} aria-label={t('editeur.retourVideo')} />
        <div className={e.titles}>
          <h1 className={e.title}>{v?.title ?? ''}</h1>
          <span className={e.status} role="status">
            <span className={e.dot} data-state={cap.saving} />
            {t(SAVE_STATUS[cap.saving])}
          </span>
        </div>
        <Button variant="ghost" size="sm" className={e.h36} onClick={() => void cancel()}>
          {t('editeur.annuler')}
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
          {t('sousTitres.exporterSrt')}
        </Button>
        <Button
          variant="primary"
          size="sm"
          shape="pill"
          className={e.h36wide}
          onClick={() => void saveAndQuit()}
        >
          {t('editeur.enregistrerEtQuitter')}
        </Button>
      </header>

      <div className={e.body}>
        <aside className={s.aside}>
          <div className={s.tabsBar}>
            <Seg
              label={t('sousTitres.sousTitres')}
              value={tab}
              onChange={setTab}
              options={[
                { value: 'edit', label: t('sousTitres.texte') },
                { value: 'style', label: t('sousTitres.style') },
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
                      label={t('sousTitres.langueTranscription')}
                      placement="bottom-start"
                      width={240}
                      trigger={(props) => (
                        <Button variant="secondary" className={s.langBtn} {...props}>
                          {languageLabel(cap.dto?.language ?? 'fr')}
                          {cap.dto?.autoLanguage && (
                            <Pill className={s.auto}>{t('sousTitres.auto')}</Pill>
                          )}
                          <IconChevronDown size={14} strokeWidth={2} color="#737373" />
                        </Button>
                      )}
                    >
                      <MenuItem onSelect={() => setRelaunch({ code: null })}>
                        {t('sousTitres.detecterAuto')}
                      </MenuItem>
                      <MenuSeparator />
                      {Object.keys(LANGUAGES).map((code) => (
                        <MenuItem key={code} onSelect={() => setRelaunch({ code })}>
                          {languageLabel(code)}
                        </MenuItem>
                      ))}
                    </Menu>
                    <Field
                      label={t('sousTitres.rechercherRemplacer')}
                      hideLabel
                      placeholder={t('sousTitres.rechercherRemplacer')}
                      icon={<IconSearch size={14} strokeWidth={2} />}
                      value={query}
                      onChange={(ev) => setQuery(ev.target.value)}
                      wrapperClassName={s.search}
                    />
                  </div>
                  {query.trim() && (
                    <div className={s.replace}>
                      <Field
                        label={t('sousTitres.remplacerPar')}
                        hideLabel
                        placeholder={t('sousTitres.remplacerPar')}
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
                          toast(t('sousTitres.nbRemplacements', { count: n }))
                          setQuery('')
                        }}
                      >
                        {t('sousTitres.toutRemplacer')}
                      </Button>
                    </div>
                  )}
                  <div className={`${s.hint} sc-num`}>
                    {query.trim()
                      ? t('sousTitres.nbResultats', { count: matches })
                      : t('sousTitres.aideLignes', { count: cap.lines.length })}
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
                            aria-label={t('sousTitres.allerA', { time: clock(l.start) })}
                          >
                            <span className={s.tcStart}>{clock(l.start)}</span>
                            <span>{clock(l.end)}</span>
                          </button>
                          <div className={s.capBody}>
                            <label className="sc-sr" htmlFor={`ligne-${l.id}`}>
                              {t('sousTitres.ligneN', { n: i + 1 })}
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
                                aria-label={t('sousTitres.scinderLigne', { n: i + 1 })}
                                onClick={() =>
                                  cap.update((d) => ({
                                    ...d,
                                    tracks: splitLine(d.tracks, ref, l.text),
                                  }))
                                }
                              >
                                {t('sousTitres.scinder')}
                              </Button>
                              <Button
                                variant="danger-ghost"
                                size="sm"
                                className={s.small}
                                aria-label={t('sousTitres.supprimerLigne', { n: i + 1 })}
                                onClick={() =>
                                  cap.update((d) => ({ ...d, tracks: removeLine(d.tracks, ref) }))
                                }
                              >
                                {t('sousTitres.supprimer')}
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
                        tracks: addLineAt(
                          d.tracks,
                          cap.segments,
                          timeMs,
                          t('sousTitres.nouvelleLigne'),
                          lineId,
                        ).tracks,
                      }))
                      setFocusId(lineId)
                    }}
                  >
                    <IconPlus size={14} strokeWidth={2} />
                    <span className="sc-num">
                      {t('sousTitres.ajouterLigneA', { time: clock(timeMs) })}
                    </span>
                  </Button>
                </>
              )}
            </div>
          )}

          {tab === 'style' && style && (
            <div className={s.stylePanel}>
              <div className={s.group}>
                <div className={s.label}>{t('sousTitres.prereglages')}</div>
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
                        <span style={presetSample(p)}>{t('sousTitres.exemple')}</span>
                      </span>
                      <span className={s.presetName}>{t(PRESET_LABEL[p])}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className={s.group}>
                <div className={s.label}>{t('sousTitres.position')}</div>
                <Seg
                  label={t('sousTitres.position')}
                  value={style.position}
                  onChange={(position) =>
                    cap.update((d) => ({ ...d, style: { ...d.style, position } }))
                  }
                  options={POSITIONS.map((p) => ({
                    value: p.value,
                    label: t(POSITION_LABEL[p.value]),
                  }))}
                />
              </div>
              <label className={s.rangeLabel}>
                <span className={s.rangeHead}>
                  <span className={s.label}>{t('sousTitres.tailleTexte')}</span>
                  <span className={`${s.rangeValue} sc-num`}>
                    {t('sousTitres.taillePx', { size: style.size })}
                  </span>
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
                  <span className={s.label}>{t('sousTitres.caracteresParLigne')}</span>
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
                aria-label={t('sousTitres.video')}
              />
            )}
            {style && <CaptionOverlay line={current} timeMs={timeMs} style={style} />}
          </div>

          <div className={e.controls}>
            <Button
              variant="primary"
              iconOnly
              className={e.round}
              aria-label={playing ? t('editeur.pause') : t('editeur.lire')}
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
                <Pill className={s.pill}>{t(PRESET_LABEL[style.preset])}</Pill>
                <Pill className={s.pill}>{t(POSITION_LABEL[style.position])}</Pill>
                <Pill className={`${s.pill} sc-num`}>
                  {t('sousTitres.taillePx', { size: style.size })}
                </Pill>
              </>
            )}
            <span aria-hidden="true" className={e.sep} />
            <div className={e.zoom}>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={t('editeur.dezoomerFrise')}
                onClick={() => setZoom((z) => Math.max(1, z / 2))}
              >
                <IconZoomOut size={16} />
              </Button>
              <span className={`${e.zoomLabel} sc-num`}>{t('editeur.facteurZoom', { zoom })}</span>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={t('editeur.zoomerFrise')}
                onClick={() => setZoom((z) => Math.min(4, z * 2))}
              >
                <IconZoomIn size={16} />
              </Button>
            </div>
          </div>

          <div className={`${e.card} ${e.timelineCard}`}>
            <div className={s.timeline} style={{ width: `${zoom * 100}%` }}>
              <div className={`${e.ticks} sc-num`}>
                {ticks(duration, zoom).map((tick) => (
                  <span
                    key={tick}
                    className={e.tick}
                    style={{ left: `calc(82px + (100% - 82px) * ${(tick / duration).toFixed(4)})` }}
                  >
                    {clock(tick)}
                  </span>
                ))}
              </div>
              <div className={s.trackRow}>
                <span className={s.trackName}>{t('sousTitres.sousTitres')}</span>
                <div className={s.blocks}>
                  {cap.lines.map((l, i) => (
                    <button
                      key={`${l.track}:${l.id}`}
                      type="button"
                      className={s.blk}
                      aria-current={current?.id === l.id && current.track === l.track}
                      aria-label={t('sousTitres.ligneN', { n: i + 1 })}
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
                <span className={s.trackName}>{t('sousTitres.pisteAudio')}</span>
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
        title={t('sousTitres.retranscrireTitre')}
        closeLabel={t('editeur.fermer')}
        description={
          relaunch?.code
            ? t('sousTitres.retranscrireLangue', { language: languageName(relaunch.code) })
            : t('sousTitres.retranscrireAuto')
        }
        footer={
          <>
            <Button variant="ghost" onClick={() => setRelaunch(null)}>
              {t('editeur.annuler')}
            </Button>
            <Button variant="primary" onClick={() => retranscribe(relaunch?.code ?? null)}>
              {t('sousTitres.transcrire')}
            </Button>
          </>
        }
      />
    </div>
  )
}
