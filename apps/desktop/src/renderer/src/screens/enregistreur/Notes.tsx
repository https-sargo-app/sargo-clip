import { Button, IconClose, IconPause, IconPlay } from '@sargo/ui'
import { useEffect, useRef, useState } from 'react'
import {
  DEFAULT_NOTES,
  noteBlocks,
  NOTES_SPEED_MAX,
  NOTES_SPEED_MIN,
  scrollSpeed,
  type SpeakerNotes,
} from '../../../../shared/notes'
import s from './Notes.module.css'

/**
 * Notes de l'orateur — fenêtre flottante, protégée de la capture comme la bulle : texte
 * libre (« # » pour un titre), lu en défilement automatique pendant l'enregistrement.
 */
export function Notes() {
  const api = window.sargo
  const [notes, setNotes] = useState<SpeakerNotes | null>(null)
  const [editing, setEditing] = useState(false)
  const [playing, setPlaying] = useState(false)
  const readerRef = useRef<HTMLDivElement>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    void api.notes.get().then((saved) => {
      setNotes(saved)
      // Aucune note : on commence par les écrire.
      if (!saved.text.trim()) setEditing(true)
    })
  }, [api])

  const save = (next: SpeakerNotes, delay = 0) => {
    setNotes(next)
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => void api.notes.set(next), delay)
  }

  // Défilement automatique : quelques pixels par image, jusqu'à la fin du texte.
  const speed = notes?.speed ?? DEFAULT_NOTES.speed
  useEffect(() => {
    const el = readerRef.current
    if (!playing || editing || !el) return
    let frame = 0
    let last = performance.now()
    let carry = el.scrollTop
    const step = (now: number) => {
      carry += (scrollSpeed(speed) * (now - last)) / 1000
      last = now
      el.scrollTop = carry
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) return setPlaying(false)
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [playing, editing, speed])

  if (!notes) return <main className={s.root} aria-label="Notes de l’orateur" />
  const blocks = noteBlocks(notes.text)

  return (
    <main className={s.root} aria-label="Notes de l’orateur">
      <header className={s.head}>
        <h1 className={s.title}>Notes</h1>
        <Button
          size="sm"
          variant={editing ? 'primary' : 'secondary'}
          className={s.noDrag}
          onClick={() => {
            setPlaying(false)
            setEditing((e) => !e)
          }}
        >
          {editing ? 'Terminer' : 'Modifier'}
        </Button>
        <button
          type="button"
          className={`${s.icon} ${s.noDrag}`}
          aria-label="Fermer les notes"
          onClick={() => void api.notes.toggle(false)}
        >
          <IconClose size={16} />
        </button>
      </header>

      {editing ? (
        <textarea
          className={s.editor}
          aria-label="Texte des notes"
          placeholder={
            '# Introduction\nÉcrivez vos notes ici. Une ligne qui commence par # devient un titre.'
          }
          value={notes.text}
          autoFocus
          onChange={(e) => save({ ...notes, text: e.target.value }, 400)}
        />
      ) : (
        <div ref={readerRef} className={s.reader} tabIndex={0} aria-label="Texte des notes">
          {blocks.length === 0 ? (
            <p className={s.empty}>Aucune note. Choisissez « Modifier » pour les écrire.</p>
          ) : (
            blocks.map((b, i) =>
              b.kind === 'heading' ? (
                <h2 key={i} className={s.heading}>
                  {b.text}
                </h2>
              ) : (
                <p key={i} className={s.paragraph}>
                  {b.text}
                </p>
              ),
            )
          )}
        </div>
      )}

      {!editing && (
        <footer className={s.foot}>
          <button
            type="button"
            className={s.play}
            aria-pressed={playing}
            aria-label={playing ? 'Mettre le défilement en pause' : 'Lancer le défilement'}
            disabled={blocks.length === 0}
            onClick={() => {
              const el = readerRef.current
              // Arrivé à la fin : on repart du début.
              if (!playing && el && el.scrollTop + el.clientHeight >= el.scrollHeight - 1)
                el.scrollTop = 0
              setPlaying((p) => !p)
            }}
          >
            {playing ? <IconPause size={16} /> : <IconPlay size={16} />}
          </button>
          <label className={s.speed}>
            <span>Vitesse</span>
            <input
              type="range"
              min={NOTES_SPEED_MIN}
              max={NOTES_SPEED_MAX}
              step={1}
              value={notes.speed}
              aria-label="Vitesse du défilement"
              onChange={(e) => save({ ...notes, speed: Number(e.target.value) })}
            />
          </label>
          <span className={`${s.speedValue} sc-num`} aria-hidden="true">
            {notes.speed}
          </span>
        </footer>
      )}
    </main>
  )
}
