import {
  IconFlag,
  IconMic,
  IconNotes,
  IconPause,
  IconPen,
  IconPlay,
  IconRestart,
  IconRewind,
  IconTrash,
} from '@sargo/ui'
import { useEffect, useRef, useState } from 'react'
import { t } from '../../../../shared/i18n'
import { MIC_BARS, micBars, MUTE_AFTER_MS, nextSilence } from '../../../../shared/mic'
import { formatDuration, recordedMs } from '../../../../shared/recorder'
import { useFitWindow } from '../../hooks/useFitWindow'
import { useNow } from '../../hooks/useNow'
import { useRecorder } from '../../store'
import s from './Enregistreur.module.css'

/** Écran 2 — barre de contrôle flottante (exclue de la vidéo). */
export function Controls() {
  const state = useRecorder()
  const api = window.sargo
  const ref = useRef<HTMLDivElement>(null)
  useFitWindow(ref, { width: true })
  const recording = state?.phase === 'recording'
  const now = useNow(recording)
  const [notesOpen, setNotesOpen] = useState(false)
  const [drawing, setDrawing] = useState(false)
  const [markers, setMarkers] = useState(0)
  // Lot 10 : niveau du micro et silence cumulé (alerte « Micro muet ? »).
  const [mic, setMic] = useState({ level: 0, silentMs: 0 })
  useEffect(() => {
    void api.notes.isOpen().then(setNotesOpen)
    void api.draw.get().then((d) => setDrawing(d.on))
    const offNotes = api.notes.onVisible(setNotesOpen)
    const offDraw = api.draw.onState((d) => setDrawing(d.on))
    const offMarker = api.recorder.onMarker(setMarkers)
    const offMic = api.recorder.onMicLevel((level) =>
      setMic((m) => ({ level, silentMs: nextSilence(m.silentMs, level) })),
    )
    return () => {
      offMic()
      offNotes()
      offDraw()
      offMarker()
    }
  }, [api])
  if (!state) return <div ref={ref} />
  const markerCount = markers
  const mac = api.platform === 'darwin'
  const markerKeys = api.shortcuts.marker.keys.join(mac ? '' : '+')
  const paused = state.phase === 'paused'
  const cmd = (c: Parameters<typeof api.recorder.command>[0]) => () => void api.recorder.command(c)
  // Le dessin est filmé avec l'écran : modes Écran et Zone seulement.
  const canDraw = state.setup?.mode === 'screen' || state.setup?.mode === 'zone'
  const hasMic = state.setup?.micId !== 'none'
  const muted = hasMic && mic.silentMs >= MUTE_AFTER_MS
  const bars = micBars(mic.level)

  return (
    <div ref={ref} className={s.controlsFrame}>
      <div
        role="toolbar"
        aria-label={t('enregistreur.controlesEnregistrement')}
        className={s.toolbar}
      >
        <button
          type="button"
          className={`${s.pc} ${s.stop}`}
          aria-label={t('enregistreur.arreterEtTerminer')}
          onClick={cmd('stop')}
        >
          <span className={s.stopSquare} />
        </button>
        <button
          type="button"
          className={s.pc}
          aria-label={paused ? t('enregistreur.reprendre') : t('enregistreur.pause')}
          onClick={cmd(paused ? 'resume' : 'pause')}
        >
          {paused ? <IconPlay size={18} /> : <IconPause size={18} />}
        </button>
        <button
          type="button"
          className={s.pc}
          aria-label={t('enregistreur.revenirEtRogner')}
          onClick={() => void api.trim.open()}
        >
          <IconRewind size={18} />
        </button>
        <span
          className={`${s.time} sc-num`}
          role="timer"
          aria-label={t('enregistreur.dureeEnregistree')}
        >
          {formatDuration(recordedMs(state, now))}
        </span>
        {hasMic && !muted && (
          <span
            role="meter"
            aria-label={t('enregistreur.niveauMicro')}
            aria-valuemin={0}
            aria-valuemax={MIC_BARS}
            aria-valuenow={bars}
            className={s.micMeter}
          >
            {Array.from({ length: MIC_BARS }, (_, i) => (
              <span key={i} className={i < bars ? s.micOn : s.micOff} />
            ))}
          </span>
        )}
        <span role="alert" className={muted ? s.micAlert : s.visuallyHidden}>
          {muted && (
            <>
              <IconMic size={14} />
              <span title={t('enregistreur.microMuetDetail')}>{t('enregistreur.microMuet')}</span>
            </>
          )}
        </span>
        <span aria-hidden="true" className={s.sep} />
        <span className={s.marked}>
          <button
            type="button"
            className={s.pc}
            aria-label={t('enregistreur.ajouterRepere')}
            title={t('enregistreur.ajouterRepereRaccourci', { keys: markerKeys })}
            onClick={() => void api.recorder.marker()}
          >
            <IconFlag size={18} />
          </button>
          {markerCount > 0 && (
            <span aria-hidden="true" className={`${s.markerCount} sc-num`}>
              {markerCount}
            </span>
          )}
        </span>
        <span role="status" className={s.visuallyHidden}>
          {markerCount > 0 ? t('enregistreur.repereAjoute', { number: markerCount }) : ''}
        </span>
        {canDraw && (
          <button
            type="button"
            className={s.pc}
            aria-label={t('enregistreur.dessinerEcran')}
            aria-pressed={drawing}
            onClick={() => void api.draw.toggle()}
          >
            <IconPen size={18} />
          </button>
        )}
        <button
          type="button"
          className={s.pc}
          aria-label={t('enregistreur.notesOrateur')}
          aria-pressed={notesOpen}
          onClick={() => void api.notes.toggle()}
        >
          <IconNotes size={18} />
        </button>
        <button
          type="button"
          className={s.pc}
          aria-label={t('enregistreur.recommencer')}
          onClick={cmd('restart')}
        >
          <IconRestart size={18} />
        </button>
        <button
          type="button"
          className={s.pc}
          aria-label={t('enregistreur.annulerEtSupprimer')}
          onClick={cmd('cancel')}
        >
          <IconTrash size={18} />
        </button>
      </div>
    </div>
  )
}
