import { Button, IconCaptions } from '@sargo/ui'
import { useState } from 'react'
import { api, errorMessage } from '../api'
import { useJob, useModel } from '../transcription-store'
import { ModelDialog } from './ModelDialog'
import { toast } from './toast'
import s from './TranscribePrompt.module.css'

/** Vidéo sans sous-titres : bouton « Générer les sous-titres », avancement, erreur. */
export function TranscribePrompt({ videoId }: { videoId: string }) {
  const job = useJob(videoId)
  const model = useModel()
  const [consent, setConsent] = useState(false)

  const generate = () => {
    if (model?.state !== 'ready' && model?.state !== 'downloading') return setConsent(true)
    api('transcription.start', videoId, null).catch((err) => toast(errorMessage(err)))
  }

  const running = job && job.state !== 'error'
  const pct = Math.round((job?.progress ?? 0) * 100)
  return (
    <div className={s.box}>
      <span className={s.title}>Pas encore de sous-titres</span>
      <span>
        La transcription est faite sur votre ordinateur. Vous pourrez ensuite corriger chaque ligne
        et l’exporter en .srt.
      </span>
      {running ? (
        <div className={s.progress} role="status">
          <div
            className={s.bar}
            role="progressbar"
            aria-label="Transcription"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div className={s.fill} style={{ width: `${pct}%` }} />
          </div>
          <span className={s.row}>
            <span className="sc-num">
              {job.state === 'queued'
                ? model?.state === 'downloading'
                  ? 'En attente du modèle…'
                  : 'En attente…'
                : `Transcription… ${pct} %`}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void api('transcription.cancel', videoId)}
            >
              Annuler
            </Button>
          </span>
        </div>
      ) : (
        <>
          {job?.error && (
            <span role="alert" className={s.error}>
              {job.error}
            </span>
          )}
          <Button variant="primary" size="sm" shape="pill" onClick={generate}>
            <IconCaptions size={14} />
            Générer les sous-titres
          </Button>
        </>
      )}
      <ModelDialog open={consent} onClose={() => setConsent(false)} videoId={videoId} />
    </div>
  )
}
