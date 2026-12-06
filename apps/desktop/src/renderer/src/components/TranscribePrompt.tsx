import { Button, IconCaptions } from '@sargo/ui'
import { useState } from 'react'
import { t } from '../../../shared/i18n'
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
      <span className={s.title}>{t('composants.pasDeSousTitres')}</span>
      <span>{t('composants.transcriptionLocale')}</span>
      {running ? (
        <div className={s.progress} role="status">
          <div
            className={s.bar}
            role="progressbar"
            aria-label={t('composants.transcription')}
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
                  ? t('composants.enAttenteModele')
                  : t('composants.enAttente')
                : t('composants.transcriptionPourcentage', { percent: pct })}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void api('transcription.cancel', videoId)}
            >
              {t('composants.annuler')}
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
            {t('composants.genererSousTitres')}
          </Button>
        </>
      )}
      <ModelDialog open={consent} onClose={() => setConsent(false)} videoId={videoId} />
    </div>
  )
}
