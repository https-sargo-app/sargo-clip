import { Badge, Button, IconCheck, IconClose, IconFolder, IconShare } from '@sargo/ui'
import { useEffect, useRef } from 'react'
import { formatDuration } from '../../../../shared/recorder'
import { useFitWindow } from '../../hooks/useFitWindow'
import { useRecorder } from '../../store'
import s from './Enregistreur.module.css'

/** Écran 2 — « Vidéo prête » (version locale de l'étape 1 : pas encore de lien de partage). */
export function Ready() {
  const state = useRecorder()
  const api = window.sargo
  const ref = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  useFitWindow(ref)

  const done = state?.phase === 'done' && state.result
  useEffect(() => {
    // Focus sur le dialogue (sans anneau) : Tab mène ensuite aux actions.
    if (done) dialogRef.current?.focus()
  }, [done])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void api.recorder.command('dismiss')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api])

  if (!state) return <div ref={ref} />
  const result = state.result
  const percent = Math.round(state.progress * 100)
  const duration = result?.durationMs ?? state.timing.accumulatedMs

  return (
    <div ref={ref} className={s.readyFrame}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-labelledby="ready-title"
        aria-describedby="ready-sub"
        className={s.dialog}
      >
        <div className={s.preview}>
          <div className={s.previewPage} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Badge className={s.previewBadge}>{formatDuration(duration)}</Badge>
          {result && (
            <Button
              variant="ghost"
              iconOnly
              shape="pill"
              aria-label="Fermer"
              className={s.closeOnMedia}
              onClick={() => void api.recorder.command('dismiss')}
            >
              <IconClose />
            </Button>
          )}
        </div>
        <div className={s.readyBody}>
          {result ? (
            <>
              <div className={s.readyHead}>
                <h1 id="ready-title" className={s.readyTitle}>
                  <span className={s.check} aria-hidden="true">
                    <IconCheck size={12} strokeWidth={3} />
                  </span>
                  Votre vidéo est prête
                </h1>
                <p id="ready-sub" className={s.readySub}>
                  Enregistrée sur cet ordinateur, au format MP4.
                </p>
              </div>
              <div className={s.fileField}>
                <IconFolder />
                <span className={s.fileName} title={result.filePath}>
                  {result.fileName}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => void api.recordings.reveal(result.id)}
                >
                  Afficher dans le dossier
                </Button>
              </div>
              <Button
                variant="primary"
                size="lg"
                block
                onClick={() => void api.recordings.open(result.id)}
              >
                Ouvrir la vidéo
              </Button>
              <Button
                variant="secondary"
                block
                onClick={() => void api.window.openRoute(`/video/${result.id}?partager=1`)}
              >
                <IconShare />
                Partager
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={s.again}
                onClick={() => void api.recorder.command('restart')}
              >
                Refaire un enregistrement
              </Button>
            </>
          ) : (
            <>
              <div className={s.readyHead}>
                <h1 id="ready-title" className={s.readyTitle}>
                  Finalisation de la vidéo…
                </h1>
                <p id="ready-sub" className={s.readySub}>
                  Conversion en MP4 sur cet ordinateur.
                </p>
              </div>
              <div className={s.progressRow}>
                <div
                  role="progressbar"
                  aria-label="Conversion de la vidéo"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                  className={s.progress}
                >
                  <div className={s.progressFill} style={{ width: `${percent}%` }} />
                </div>
                <span className={`${s.progressText} sc-num`}>{percent} %</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
