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
import { brandCredit } from '../../../shared/brand'
import { t } from '../../../shared/i18n'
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
const kinds = (): { value: Kind; label: string }[] => [
  { value: 'video', label: t('partage.formatVideo') },
  { value: 'vertical', label: t('partage.formatVerticale') },
  { value: 'square', label: t('partage.formatCarree') },
  { value: 'gif', label: t('partage.formatGif') },
  { value: 'audio', label: t('partage.formatAudio') },
]
const framingLabel = (f: Framing): string =>
  ({
    center: t('partage.cadrageCentre'),
    left: t('partage.cadrageGauche'),
    right: t('partage.cadrageDroite'),
    fit: t('partage.cadrageImageEntiere'),
  })[f]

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
        toast(t('partage.preparationEchouee', { message: err.message }))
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
  // Textes propres au type de fichier (phrases entières, accords selon la langue).
  const txt = isVideo
    ? {
        preparing: t('partage.preparationVideo'),
        preparingPct: (percent: number) => t('partage.preparationVideoPourcentage', { percent }),
        copy: t('partage.copierVideo'),
        copyHelp: t('partage.copierVideoAide'),
        copied: t('partage.videoCopiee'),
        exported: (folder: string) => t('partage.videoExportee', { folder }),
      }
    : kind === 'gif'
      ? {
          preparing: t('partage.preparationGif'),
          preparingPct: (percent: number) => t('partage.preparationGifPourcentage', { percent }),
          copy: t('partage.copierGif'),
          copyHelp: t('partage.copierGifAide'),
          copied: t('partage.gifCopie'),
          exported: (folder: string) => t('partage.gifExporte', { folder }),
        }
      : {
          preparing: t('partage.preparationAudio'),
          preparingPct: (percent: number) => t('partage.preparationAudioPourcentage', { percent }),
          copy: t('partage.copierAudio'),
          copyHelp: t('partage.copierAudioAide'),
          copied: t('partage.audioCopie'),
          exported: (folder: string) => t('partage.audioExporte', { folder }),
        }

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
      } else if (res.reason === 'failed') toast(res.message ?? t('partage.partageEchoue'))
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
      () => t('partage.copieDansDossier', { folder: folderName(folder) }),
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
    ? t('partage.qualiteOptimiseeTaille', { size: formatSize(files['optimized'].sizeBytes) })
    : t('partage.qualiteOptimisee')
  const originalLabel = files['original']
    ? t('partage.qualiteOriginaleTaille', { size: formatSize(files['original'].sizeBytes) })
    : info
      ? t('partage.qualiteOriginaleTaille', { size: formatSize(info.sourceBytes) })
      : t('partage.qualiteOriginale')

  return (
    <Dialog
      open
      onClose={onClose}
      title={t('partage.titre')}
      width={520}
      closeLabel={t('partage.fermer')}
    >
      <div className={s.preview}>
        <div
          className={s.thumb}
          draggable={ready}
          onDragStart={onDragStart}
          aria-disabled={!ready}
          title={t('partage.glisserVers')}
        >
          {video.thumbnailUrl && <img src={video.thumbnailUrl} alt="" />}
        </div>
        <div className={s.previewText}>
          <span className={s.videoTitle}>{video.title}</span>
          <span className={`${s.hint} sc-num`}>
            {file ? file.fileName : formatDuration(video.durationMs)}
            {sizeBytes !== undefined ? ` · ${formatSize(sizeBytes)}` : ''}
          </span>
          <span className={s.hint}>{t('partage.glisserMiniature')}</span>
        </div>
      </div>

      <div className={s.quality}>
        <span className={s.label}>{t('partage.format')}</span>
        <Seg label={t('partage.format')} value={kind} onChange={setKind} options={kinds()} />
        {kind === 'video' && (
          <>
            <Seg
              label={t('partage.qualite')}
              value={quality}
              onChange={setQuality}
              options={[
                { value: 'original', label: originalLabel },
                { value: 'optimized', label: optimizedLabel },
              ]}
            />
            <span className={s.hint}>{t('partage.aideOptimisee')}</span>
          </>
        )}
        {(kind === 'vertical' || kind === 'square') && (
          <>
            <Seg
              label={t('partage.cadrage')}
              value={framing}
              onChange={setFraming}
              options={FRAMINGS.map((f) => ({ value: f, label: framingLabel(f) }))}
            />
            <span className={s.hint}>
              {kind === 'vertical'
                ? framing === 'fit'
                  ? t('partage.aideVerticaleEntiere')
                  : t('partage.aideVerticaleRecadree')
                : framing === 'fit'
                  ? t('partage.aideCarreeEntiere')
                  : t('partage.aideCarreeRecadree')}
            </span>
          </>
        )}
        {kind === 'gif' && (
          <span className={`${s.hint} sc-num`}>
            {t('partage.aideGif', {
              seconds: GIF_MS / 1000,
              position: formatDuration(gifStart),
            })}
          </span>
        )}
        {kind === 'audio' && (
          <span className={s.hint}>{noAudio ? t('partage.pasDeSon') : t('partage.sonSeul')}</span>
        )}
        {isVideo && video.hasCaptions && (
          <div className={s.switchRow}>
            <span className={s.switchText}>
              <span id="share-cc">{t('partage.sousTitresIncrustes')}</span>
              <span className={s.hint}>{t('partage.sousTitresIncrustesAide')}</span>
            </span>
            <Switch labelledBy="share-cc" checked={captions} onCheckedChange={setCaptions} />
          </div>
        )}
        {kind !== 'audio' && (
          <span className={s.hint}>{t('partage.mention', { credit: brandCredit() })}</span>
        )}
        {preparing !== null && (
          <div className={s.progress} role="status">
            <div
              role="progressbar"
              aria-label={txt.preparing}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(preparing * 100)}
              className={s.bar}
            >
              <div className={s.fill} style={{ width: `${Math.round(preparing * 100)}%` }} />
            </div>
            <span className="sc-num">{txt.preparingPct(Math.round(preparing * 100))}</span>
          </div>
        )}
        {tooBig && (
          <div className={s.warning} role="note">
            {plain && quality === 'original' ? t('partage.tropLourde') : t('partage.depasseLimite')}
          </div>
        )}
      </div>

      <div className={s.actions}>
        <Row
          icon={<IconCopy />}
          title={txt.copy}
          help={txt.copyHelp}
          disabled={!ready}
          onClick={() =>
            void run(
              () => api.copy(video.id, format),
              () => txt.copied,
            )
          }
        />
        <Row
          icon={<IconShare />}
          title={info?.systemShare ? t('partage.partager') : t('partage.afficherDansDossier')}
          help={
            info?.systemShare ? t('partage.partagerAide') : t('partage.afficherDansDossierAide')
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
          title={t('partage.exporter')}
          help={t('partage.exporterAide')}
          disabled={!ready}
          onClick={() =>
            void run(
              () => api.exportFile(video.id, format),
              (r) =>
                r.path ? txt.exported(folderName(r.path.replace(/[\\/][^\\/]+$/, ''))) : null,
            )
          }
        />
        <Row
          icon={<IconFolder />}
          title={
            info?.shareFolder
              ? t('partage.envoyerDossierPartage')
              : t('partage.choisirDossierPartage')
          }
          help={
            info?.shareFolder
              ? t('partage.envoyerDossierPartageAide', { folder: folderName(info.shareFolder) })
              : t('partage.choisirDossierPartageAide')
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
            {t('partage.changerDossier')}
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
