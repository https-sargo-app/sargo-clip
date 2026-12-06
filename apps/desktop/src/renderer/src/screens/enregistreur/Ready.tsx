import { Badge, Button, IconCheck, IconClose, IconFolder, IconShare } from '@sargo/ui'
import { useEffect, useRef } from 'react'
import { t } from '../../../../shared/i18n'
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
              aria-label={t('enregistreur.fermer')}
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
                  {t('enregistreur.videoPrete')}
                </h1>
                <p id="ready-sub" className={s.readySub}>
                  {t('enregistreur.enregistreeLocalement')}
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
                  {t('enregistreur.afficherDansDossier')}
                </Button>
              </div>
              <Button
                variant="primary"
                size="lg"
                block
                onClick={() => void api.recordings.open(result.id)}
              >
                {t('enregistreur.ouvrirVideo')}
              </Button>
              <Button
                variant="secondary"
                block
                onClick={() => void api.window.openRoute(`/video/${result.id}?partager=1`)}
              >
                <IconShare />
                {t('enregistreur.partager')}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={s.again}
                onClick={() => void api.recorder.command('restart')}
              >
                {t('enregistreur.refaireEnregistrement')}
              </Button>
            </>
          ) : (
            <>
              <div className={s.readyHead}>
                <h1 id="ready-title" className={s.readyTitle}>
                  {t('enregistreur.finalisation')}
                </h1>
                <p id="ready-sub" className={s.readySub}>
                  {t('enregistreur.conversionLocale')}
                </p>
              </div>
              <div className={s.progressRow}>
                <div
                  role="progressbar"
                  aria-label={t('enregistreur.conversionVideo')}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                  className={s.progress}
                >
                  <div className={s.progressFill} style={{ width: `${percent}%` }} />
                </div>
                <span className={`${s.progressText} sc-num`}>
                  {t('enregistreur.pourcentage', { value: percent })}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
