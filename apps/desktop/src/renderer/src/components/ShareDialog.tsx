import {
  Button,
  Dialog,
  IconCopy,
  IconDownload,
  IconFolder,
  IconShare,
  Seg,
  Switch,
} from '@sargo/ui'
import { useEffect, useState, type DragEvent, type ReactNode } from 'react'
import { BRAND_CREDIT } from '../../../shared/brand'
import type { VideoDto } from '../../../shared/library'
import { formatDuration } from '../../../shared/recorder'
import {
  EMAIL_LIMIT_BYTES,
  formatKey,
  formatSize,
  FRAMINGS,
  GIF_MS,
  type Framing,
  type ShareFile,
  type ShareFormat,
  type ShareInfo,
  type ShareQuality,
  type ShareResult,
} from '../../../shared/share'
import { toast } from './toast'
import s from './ShareDialog.module.css'

const folderName = (path: string) => path.split(/[\\/]/).filter(Boolean).pop() ?? path

type Kind = 'video' | 'vertical' | 'square' | 'gif' | 'audio'
const KINDS: { value: Kind; label: string }[] = [
  { value: 'video', label: 'Vidéo' },
  { value: 'vertical', label: 'Verticale 9:16' },
  { value: 'square', label: 'Carrée' },
  { value: 'gif', label: 'GIF' },
  { value: 'audio', label: 'Audio' },
]
const FRAMING_LABELS: Record<Framing, string> = {
  center: 'Centre',
  left: 'Gauche',
  right: 'Droite',
  fit: 'Image entière',
}

/**
 * Étape 3 — partage local : la vidéo part sous forme de fichier (copier, glisser, feuille de
 * partage du système, export, dossier synchronisé). Lot 9 : autres formats (verticale 9:16,
 * carrée, GIF, audio seul) et sous-titres incrustés.
 */
export function ShareDialog({
  video,
  atMs = 0,
  onClose,
}: {
  video: VideoDto | null
  /** Position de lecture : début de l'extrait GIF. */
  atMs?: number
  onClose: () => void
}) {
  const api = window.sargo.share
  const [info, setInfo] = useState<ShareInfo | null>(null)
  const [files, setFiles] = useState<Record<string, ShareFile>>({})
  const [kind, setKind] = useState<Kind>('video')
  const [quality, setQuality] = useState<ShareQuality>('original')
  const [framing, setFraming] = useState<Framing>('center')
  const [captions, setCaptions] = useState(false)
  const [progress, setProgress] = useState<Record<string, number | undefined>>({})
  const [busy, setBusy] = useState(false)
  const id = video?.id ?? null
  const gifStart = Math.max(0, Math.min(atMs, (video?.durationMs ?? 0) - 1000))
  const withCaptions = captions && !!video?.hasCaptions
  const format: ShareFormat =
    kind === 'audio'
      ? 'audio'
      : kind === 'gif'
        ? formatKey({ kind: 'gif', startMs: gifStart })
        : formatKey({
            kind: 'video',
            quality: kind === 'video' ? quality : 'original',
            shape: kind === 'video' ? 'landscape' : kind,
            framing,
            captions: withCaptions,
          })

  // Ouverture : fichiers déjà prêts, dossier de partage, et choix par défaut selon le poids.
  useEffect(() => {
    if (!id) return
    let alive = true
    void api.info(id).then((i) => {
      if (!alive) return
      setInfo(i)
      setFiles((f) => ({
        ...f,
        ...(i.original ? { original: i.original } : {}),
        ...(i.optimized ? { optimized: i.optimized } : {}),
      }))
      setQuality(i.sourceBytes > EMAIL_LIMIT_BYTES ? 'optimized' : 'original')
    })
    const off = api.onProgress((videoId, f, ratio) => {
      if (videoId === id) setProgress((p) => ({ ...p, [f]: ratio }))
    })
    return () => {
      alive = false
      off()
    }
  }, [api, id])

  // Le fichier est préparé dès qu'on choisit son format (mention Sargo Digital incrustée),
  // une seule fois, puis gardé en cache.
  const noAudio = kind === 'audio' && info?.hasAudio === false
  const missing = info !== null && !files[format] && !noAudio ? format : null
  useEffect(() => {
    if (!id || !missing) return
    let alive = true
    api.prepare(id, missing).then(
      (file) => {
        if (!alive) return
        setFiles((f) => ({ ...f, [missing]: file }))
        setProgress((p) => ({ ...p, [missing]: undefined }))
      },
      (err: Error) => {
        if (!alive) return
        setProgress((p) => ({ ...p, [missing]: undefined }))
        toast(`Le fichier n’a pas pu être préparé. ${err.message}`)
      },
    )
    return () => {
      alive = false
    }
  }, [api, id, missing])

  if (!video) return null
  const file: ShareFile | null = files[format] ?? null
  const ready = file !== null && !busy
  // Préparation en cours : avancement reçu, ou 0 % en attendant le premier.
  const preparing = missing ? (progress[missing] ?? 0) : null
  const isVideo = kind !== 'gif' && kind !== 'audio'
  const plain = kind === 'video' && !withCaptions
  const sizeBytes =
    file?.sizeBytes ?? (plain && quality === 'original' ? info?.sourceBytes : undefined)
  const tooBig = isVideo && sizeBytes !== undefined && sizeBytes > EMAIL_LIMIT_BYTES
  const noun = kind === 'gif' ? 'GIF' : 'Fichier audio'
  const what = kind === 'gif' ? 'du GIF' : kind === 'audio' ? 'de l’audio' : 'de la vidéo'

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
      () => api.toFolder(video.id, format),
      () =>
        `Copié dans « ${folderName(folder)} » : copiez le lien depuis votre service de stockage.`,
    )
  }

  const changeFolder = async () => {
    const folder = await api.chooseFolder()
    if (folder) setInfo((i) => (i ? { ...i, shareFolder: folder } : i))
  }

  const onDragStart = (e: DragEvent) => {
    e.preventDefault()
    if (ready) api.startDrag(video.id, format)
  }

  const optimizedLabel = files['optimized']
    ? `Optimisée · 720p · ${formatSize(files['optimized'].sizeBytes)}`
    : 'Optimisée · 720p'
  const originalLabel = files['original']
    ? `Originale · ${formatSize(files['original'].sizeBytes)}`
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
            {file ? file.fileName : formatDuration(video.durationMs)}
            {sizeBytes !== undefined ? ` · ${formatSize(sizeBytes)}` : ''}
          </span>
          <span className={s.hint}>
            Faites glisser la miniature vers un e-mail ou une conversation.
          </span>
        </div>
      </div>

      <div className={s.quality}>
        <span className={s.label}>Format</span>
        <Seg label="Format" value={kind} onChange={setKind} options={KINDS} />
        {kind === 'video' && (
          <>
            <Seg
              label="Qualité"
              value={quality}
              onChange={setQuality}
              options={[
                { value: 'original', label: originalLabel },
                { value: 'optimized', label: optimizedLabel },
              ]}
            />
            <span className={s.hint}>
              « Optimisée » : version 720p plus légère, pensée pour l’e-mail et les messageries.
            </span>
          </>
        )}
        {(kind === 'vertical' || kind === 'square') && (
          <>
            <Seg
              label="Cadrage"
              value={framing}
              onChange={setFraming}
              options={FRAMINGS.map((f) => ({ value: f, label: FRAMING_LABELS[f] }))}
            />
            <span className={s.hint}>
              {kind === 'vertical'
                ? 'Pour les stories et vidéos courtes'
                : 'Pour les fils d’actualité'}
              {framing === 'fit'
                ? ' : toute l’image, sur un fond flou.'
                : ' : l’image est recadrée, choisissez la partie gardée.'}
            </span>
          </>
        )}
        {kind === 'gif' && (
          <span className={`${s.hint} sc-num`}>
            Extrait de {GIF_MS / 1000} s à partir de {formatDuration(gifStart)} (position de
            lecture), sans son. Pour l’insérer dans un e-mail ou un ticket.
          </span>
        )}
        {kind === 'audio' && (
          <span className={s.hint}>
            {noAudio ? 'Cette vidéo n’a pas de son.' : 'Le son seul, au format M4A (AAC).'}
          </span>
        )}
        {isVideo && video.hasCaptions && (
          <div className={s.switchRow}>
            <span className={s.switchText}>
              <span id="share-cc">Sous-titres incrustés</span>
              <span className={s.hint}>
                Avec le style de l’écran Sous-titres, toujours visibles.
              </span>
            </span>
            <Switch labelledBy="share-cc" checked={captions} onCheckedChange={setCaptions} />
          </div>
        )}
        {kind !== 'audio' && (
          <span className={s.hint}>
            La mention « {BRAND_CREDIT} » est ajoutée au fichier partagé.
          </span>
        )}
        {preparing !== null && (
          <div className={s.progress} role="status">
            <div
              role="progressbar"
              aria-label={`Préparation ${what}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(preparing * 100)}
              className={s.bar}
            >
              <div className={s.fill} style={{ width: `${Math.round(preparing * 100)}%` }} />
            </div>
            <span className="sc-num">
              Préparation {what}… {Math.round(preparing * 100)} %
            </span>
          </div>
        )}
        {tooBig && (
          <div className={s.warning} role="note">
            {plain && quality === 'original'
              ? 'Trop lourde pour la plupart des e-mails (limite d’environ 25 Mo). Choisissez « Optimisée » ou passez par votre dossier de partage.'
              : 'Le fichier dépasse 25 Mo : préférez votre dossier de partage pour obtenir un lien.'}
          </div>
        )}
      </div>

      <div className={s.actions}>
        <Row
          icon={<IconCopy />}
          title={isVideo ? 'Copier la vidéo' : kind === 'gif' ? 'Copier le GIF' : 'Copier l’audio'}
          help={`Puis collez-${isVideo ? 'la' : 'le'} dans un e-mail ou une messagerie`}
          disabled={!ready}
          onClick={() =>
            void run(
              () => api.copy(video.id, format),
              () =>
                isVideo
                  ? 'Vidéo copiée : collez-la dans un e-mail ou une conversation.'
                  : `${noun} copié : collez-le dans un e-mail ou une conversation.`,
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
              () => api.system(video.id, format),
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
              () => api.exportFile(video.id, format),
              (r) =>
                r.path
                  ? `${isVideo ? 'Vidéo exportée' : `${noun} exporté`} dans « ${folderName(r.path.replace(/[\\/][^\\/]+$/, ''))} »`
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
