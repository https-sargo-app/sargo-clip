import { Button, Dialog, IconCopy, IconDownload, IconFolder, IconShare, Seg } from '@sargo/ui'
import { useEffect, useState, type DragEvent, type ReactNode } from 'react'
import { BRAND_CREDIT } from '../../../shared/brand'
import type { VideoDto } from '../../../shared/library'
import { formatDuration } from '../../../shared/recorder'
import {
  EMAIL_LIMIT_BYTES,
  formatSize,
  type ShareFile,
  type ShareInfo,
  type ShareQuality,
  type ShareResult,
} from '../../../shared/share'
import { toast } from './toast'
import s from './ShareDialog.module.css'

const folderName = (path: string) => path.split(/[\\/]/).filter(Boolean).pop() ?? path

/**
 * Étape 3 — partage local : la vidéo part sous forme de fichier (copier, glisser, feuille de
 * partage du système, export, dossier synchronisé), en qualité originale ou 720p.
 */
export function ShareDialog({ video, onClose }: { video: VideoDto | null; onClose: () => void }) {
  const api = window.sargo.share
  const [info, setInfo] = useState<ShareInfo | null>(null)
  const [quality, setQuality] = useState<ShareQuality>('original')
  const [progress, setProgress] = useState<Partial<Record<ShareQuality, number>>>({})
  const [busy, setBusy] = useState(false)
  const id = video?.id ?? null

  // Ouverture : fichiers déjà prêts, dossier de partage, et choix par défaut selon le poids.
  useEffect(() => {
    if (!id) return
    let alive = true
    void api.info(id).then((i) => {
      if (!alive) return
      setInfo(i)
      setQuality(i.sourceBytes > EMAIL_LIMIT_BYTES ? 'optimized' : 'original')
    })
    const off = api.onProgress((videoId, q, ratio) => {
      if (videoId === id) setProgress((p) => ({ ...p, [q]: ratio }))
    })
    return () => {
      alive = false
      off()
    }
  }, [api, id])

  // Le fichier partagé est préparé dès qu'on choisit sa qualité (mention Sargo Digital
  // incrustée, 720p pour « Optimisée »), une seule fois, puis gardé en cache.
  const missing = info !== null && info[quality] === null ? quality : null
  useEffect(() => {
    if (!id || !missing) return
    let alive = true
    api.prepare(id, missing).then(
      (file) => {
        if (!alive) return
        setInfo((i) => (i ? { ...i, [missing]: file } : i))
        setProgress((p) => ({ ...p, [missing]: undefined }))
      },
      (err: Error) => {
        if (!alive) return
        setProgress((p) => ({ ...p, [missing]: undefined }))
        toast(`La vidéo n’a pas pu être préparée. ${err.message}`)
      },
    )
    return () => {
      alive = false
    }
  }, [api, id, missing])

  if (!video) return null
  const file: ShareFile | null = info ? info[quality] : null
  const ready = file !== null && !busy
  // Préparation en cours : avancement reçu, ou 0 % en attendant le premier.
  const preparing = missing ? (progress[missing] ?? 0) : null
  const sizeBytes = file?.sizeBytes ?? (quality === 'original' ? info?.sourceBytes : undefined)
  const tooBig = sizeBytes !== undefined && sizeBytes > EMAIL_LIMIT_BYTES

  const run = async (
    action: () => Promise<ShareResult>,
    success: (r: { path?: string }) => string | null,
  ) => {
    if (!file) return
    setBusy(true)
    try {
      const res = await action()
      if (res.ok) {
        const message = success(res)
        if (message) toast(message)
      } else if (res.reason === 'failed') toast(res.message ?? 'Le partage a échoué.')
    } finally {
      setBusy(false)
    }
  }

  const sendToFolder = async () => {
    let folder = info?.shareFolder ?? null
    if (!folder) {
      folder = await api.chooseFolder()
      if (!folder) return
      setInfo((i) => (i ? { ...i, shareFolder: folder } : i))
    }
    await run(
      () => api.toFolder(video.id, quality),
      () =>
        `Copiée dans « ${folderName(folder)} » : copiez le lien depuis votre service de stockage.`,
    )
  }

  const changeFolder = async () => {
    const folder = await api.chooseFolder()
    if (folder) setInfo((i) => (i ? { ...i, shareFolder: folder } : i))
  }

  const onDragStart = (e: DragEvent) => {
    e.preventDefault()
    if (ready) api.startDrag(video.id, quality)
  }

  const optimizedLabel = info?.optimized
    ? `Optimisée · 720p · ${formatSize(info.optimized.sizeBytes)}`
    : 'Optimisée · 720p'
  const originalLabel = info?.original
    ? `Originale · ${formatSize(info.original.sizeBytes)}`
    : info
      ? `Originale · ${formatSize(info.sourceBytes)}`
      : 'Originale'

  return (
    <Dialog open onClose={onClose} title="Partager la vidéo" width={520} closeLabel="Fermer">
      <div className={s.preview}>
        <div
          className={s.thumb}
          draggable={ready}
          onDragStart={onDragStart}
          aria-disabled={!ready}
          title="Faites glisser vers un e-mail ou une conversation"
        >
          {video.thumbnailUrl && <img src={video.thumbnailUrl} alt="" />}
        </div>
        <div className={s.previewText}>
          <span className={s.videoTitle}>{video.title}</span>
          <span className={`${s.hint} sc-num`}>
            {formatDuration(video.durationMs)}
            {sizeBytes !== undefined ? ` · ${formatSize(sizeBytes)}` : ''}
          </span>
          <span className={s.hint}>
            Faites glisser la miniature vers un e-mail ou une conversation.
          </span>
        </div>
      </div>

      <div className={s.quality}>
        <span className={s.label} id="share-quality">
          Qualité
        </span>
        <Seg
          label="Qualité"
          value={quality}
          onChange={setQuality}
          options={[
            {
              value: 'original',
              label: originalLabel,
            },
            { value: 'optimized', label: optimizedLabel },
          ]}
        />
        <span className={s.hint}>
          « Optimisée » : version 720p plus légère, pensée pour l’e-mail et les messageries. La
          mention « {BRAND_CREDIT} » est ajoutée à la vidéo partagée.
        </span>
        {preparing !== null && (
          <div className={s.progress} role="status">
            <div
              role="progressbar"
              aria-label="Préparation de la vidéo"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(preparing * 100)}
              className={s.bar}
            >
              <div className={s.fill} style={{ width: `${Math.round(preparing * 100)}%` }} />
            </div>
            <span className="sc-num">Préparation de la vidéo… {Math.round(preparing * 100)} %</span>
          </div>
        )}
        {tooBig && (
          <div className={s.warning} role="note">
            {quality === 'original'
              ? 'Trop lourde pour la plupart des e-mails (limite d’environ 25 Mo). Choisissez « Optimisée pour l’envoi » ou passez par votre dossier de partage.'
              : 'Même optimisée, la vidéo dépasse 25 Mo : préférez votre dossier de partage pour obtenir un lien.'}
          </div>
        )}
      </div>

      <div className={s.actions}>
        <Row
          icon={<IconCopy />}
          title="Copier la vidéo"
          help="Puis collez-la dans un e-mail ou une messagerie"
          disabled={!ready}
          onClick={() =>
            void run(
              () => api.copy(video.id, quality),
              () => 'Vidéo copiée : collez-la dans un e-mail ou une conversation.',
            )
          }
        />
        <Row
          icon={<IconShare />}
          title={info?.systemShare ? 'Partager…' : 'Afficher dans le dossier'}
          help={
            info?.systemShare
              ? 'AirDrop, Mail, Messages et vos autres applications'
              : 'Pour la joindre ou la glisser depuis l’explorateur de fichiers'
          }
          disabled={!ready}
          onClick={() =>
            void run(
              () => api.system(video.id, quality),
              () => null,
            )
          }
        />
        <Row
          icon={<IconDownload />}
          title="Exporter…"
          help="Enregistrer une copie où vous voulez"
          disabled={!ready}
          onClick={() =>
            void run(
              () => api.exportFile(video.id, quality),
              (r) =>
                r.path
                  ? `Vidéo exportée dans « ${folderName(r.path.replace(/[\\/][^\\/]+$/, ''))} »`
                  : null,
            )
          }
        />
        <Row
          icon={<IconFolder />}
          title={
            info?.shareFolder
              ? 'Envoyer vers mon dossier de partage'
              : 'Choisir un dossier de partage…'
          }
          help={
            info?.shareFolder
              ? `${folderName(info.shareFolder)} · puis copiez le lien depuis votre service`
              : 'Un dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud) pour obtenir un lien'
          }
          disabled={!ready}
          onClick={() => void sendToFolder()}
        />
        {info?.shareFolder && (
          <Button
            variant="ghost"
            size="sm"
            className={s.change}
            onClick={() => void changeFolder()}
          >
            Changer de dossier
          </Button>
        )}
      </div>
    </Dialog>
  )
}

function Row({
  icon,
  title,
  help,
  disabled,
  onClick,
}: {
  icon: ReactNode
  title: string
  help: string
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button type="button" className={s.row} disabled={disabled} onClick={onClick}>
      <span className={s.tile} aria-hidden="true">
        {icon}
      </span>
      <span className={s.rowText}>
        <span className={s.rowTitle}>{title}</span>
        <span className={s.rowHelp}>{help}</span>
      </span>
    </button>
  )
}
