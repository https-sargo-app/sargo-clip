import { IconNotes, IconPause, IconPlay, IconRestart, IconTrash } from '@sargo/ui'
import { useEffect, useRef, useState } from 'react'
import { elapsedMs, formatDuration } from '../../../../shared/recorder'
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
  useEffect(() => {
    void api.notes.isOpen().then(setNotesOpen)
    return api.notes.onVisible(setNotesOpen)
  }, [api])
  if (!state) return <div ref={ref} />
  const paused = state.phase === 'paused'
  const cmd = (c: Parameters<typeof api.recorder.command>[0]) => () => void api.recorder.command(c)

  return (
    <div ref={ref} className={s.controlsFrame}>
      <div role="toolbar" aria-label="Contrôles d’enregistrement" className={s.toolbar}>
        <button
          type="button"
          className={`${s.pc} ${s.stop}`}
          aria-label="Arrêter et terminer"
          onClick={cmd('stop')}
        >
          <span className={s.stopSquare} />
        </button>
        <button
          type="button"
          className={s.pc}
          aria-label={paused ? 'Reprendre' : 'Pause'}
          onClick={cmd(paused ? 'resume' : 'pause')}
        >
          {paused ? <IconPlay size={18} /> : <IconPause size={18} />}
        </button>
        <span className={`${s.time} sc-num`} role="timer" aria-label="Durée enregistrée">
          {formatDuration(elapsedMs(state, now))}
        </span>
        <span aria-hidden="true" className={s.sep} />
        <button
          type="button"
          className={s.pc}
          aria-label="Notes de l’orateur"
          aria-pressed={notesOpen}
          onClick={() => void api.notes.toggle()}
        >
          <IconNotes size={18} />
        </button>
        <button type="button" className={s.pc} aria-label="Recommencer" onClick={cmd('restart')}>
          <IconRestart size={18} />
        </button>
        <button
          type="button"
          className={s.pc}
          aria-label="Annuler et supprimer"
          onClick={cmd('cancel')}
        >
          <IconTrash size={18} />
        </button>
      </div>
    </div>
  )
}
