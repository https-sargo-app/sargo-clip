import { Button, Dialog, IconCheck } from '@sargo/ui'
import { useEffect, useRef } from 'react'
import { api, errorMessage } from '../api'
import { useModel } from '../transcription-store'
import { formatSize } from '../../../shared/share'
import { toast } from './toast'
import s from './ModelDialog.module.css'

export interface ModelDialogProps {
  open: boolean
  onClose: () => void
  /** Vidéo à transcrire dès que le modèle est prêt. */
  videoId?: string
}

/**
 * Premier usage de la transcription : accord de l'utilisateur pour télécharger le modèle
 * Whisper (une seule fois), puis progression. Rien n'est envoyé en ligne.
 */
export function ModelDialog({ open, onClose, videoId }: ModelDialogProps) {
  const model = useModel()
  const state = model?.state ?? 'absent'
  const total = model?.total ?? 0
  const pct = total ? Math.round(((model?.received ?? 0) / total) * 100) : 0
  const wasDownloading = useRef(false)

  // Fermeture automatique une fois le modèle installé.
  useEffect(() => {
    if (!open) return
    if (state === 'downloading') wasDownloading.current = true
    if (state === 'ready' && wasDownloading.current) {
      wasDownloading.current = false
      toast('Transcription activée')
      onClose()
    }
  }, [open, state, onClose])

  const start = () =>
    void (async () => {
      try {
        await api('transcription.downloadModel')
        if (videoId) await api('transcription.start', videoId, null)
      } catch (err) {
        toast(errorMessage(err))
      }
    })()

  const downloading = state === 'downloading'
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Activer la transcription"
      description="Les sous-titres sont créés sur votre ordinateur. Vos vidéos ne sont jamais envoyées en ligne."
      width={480}
      footer={
        downloading ? (
          <>
            <Button variant="ghost" onClick={onClose}>
              Continuer en arrière-plan
            </Button>
            <Button variant="secondary" onClick={() => void api('transcription.cancelDownload')}>
              Annuler le téléchargement
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={onClose}>
              Plus tard
            </Button>
            <Button variant="primary" onClick={start}>
              Télécharger ({formatSize(total)})
            </Button>
          </>
        )
      }
    >
      <div className={s.body}>
        <ul className={s.points}>
          <li>
            <IconCheck size={16} />
            Le modèle de reconnaissance vocale Whisper (OpenAI, open source) est téléchargé une
            seule fois, puis tout fonctionne hors connexion.
          </li>
          <li>
            <IconCheck size={16} />
            Langue détectée automatiquement, sous-titres modifiables et exportables en .srt.
          </li>
          <li>
            <IconCheck size={16} />
            Une vidéo de 5 minutes est transcrite en quelques minutes, selon votre ordinateur.
          </li>
        </ul>
        {downloading && (
          <div className={s.progress} role="status">
            <div
              className={s.bar}
              role="progressbar"
              aria-label="Téléchargement du modèle"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <div className={s.fill} style={{ width: `${pct}%` }} />
            </div>
            <span className="sc-num">
              Téléchargement… {formatSize(model?.received ?? 0)} sur {formatSize(total)}
            </span>
          </div>
        )}
        {state === 'error' && model?.error && (
          <div role="alert" className={s.error}>
            {model.error}
          </div>
        )}
      </div>
    </Dialog>
  )
}
