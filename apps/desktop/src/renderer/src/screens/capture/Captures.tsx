import { Badge, Button, Dialog, IconTrash, KbdCombo, cx } from '@sargo/ui'
import { useState } from 'react'
import type { CaptureDto } from '../../../../shared/capture'
import { t } from '../../../../shared/i18n'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { VideoGrid } from '../../components/VideoCard'
import v from '../../components/VideoCard.module.css'
import { timeAgo } from '../../format'
import { routes } from '../../routes'
import s from './Captures.module.css'

export const captureCount = (n: number) => t('capture.nbCaptures', { count: n })

/** Onglet « Captures d'écran » : aperçus annotés, ouverture dans l'éditeur, suppression. */
export function CaptureList({
  captures,
  loading,
  onRemoved,
}: {
  captures: CaptureDto[]
  loading: boolean
  onRemoved: (id: string) => void
}) {
  const [confirm, setConfirm] = useState<CaptureDto | null>(null)
  const keys = window.sargo?.shortcuts.capture.keys ?? []

  const remove = async (c: CaptureDto) => {
    setConfirm(null)
    try {
      await api('captures.delete', c.id)
      onRemoved(c.id)
      toast(t('capture.captureSupprimee'))
    } catch (err) {
      toast(errorMessage(err))
    }
  }

  if (!loading && captures.length === 0) {
    const [orBefore, orAfter] = t('capture.ouRaccourci').split('{keys}')
    return (
      <div className={s.empty}>
        <span className={s.emptyIcon} aria-hidden="true">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </span>
        <div className={s.emptyTitle}>{t('capture.aucuneCapture')}</div>
        <div className={s.emptyText}>{t('capture.aucuneCaptureTexte')}</div>
        <div className={s.emptyActions}>
          <Button variant="primary" shape="pill" onClick={() => void window.sargo.shot.take()}>
            {t('capture.prendreCapture')}
          </Button>
          <span className={s.or}>
            {orBefore}
            <KbdCombo keys={keys} />
            {orAfter}
          </span>
        </div>
      </div>
    )
  }

  return (
    <>
      <VideoGrid>
        {captures.map((c) => {
          const href = `#${routes.capture(c.id)}`
          const n = c.annotations.length
          return (
            <div key={c.id} className={v.card}>
              <a href={href} className={v.thumbLink} aria-label={c.title}>
                <div className={v.thumb}>
                  <img
                    className={s.thumbImg}
                    src={c.previewUrl ?? c.imageUrl}
                    alt=""
                    loading="lazy"
                  />
                  <div className={v.badges}>
                    <Badge className="sc-num">
                      {c.width} × {c.height}
                    </Badge>
                  </div>
                </div>
              </a>
              <a href={href} className={v.title}>
                {c.title}
              </a>
              <div className={v.meta}>
                <span className={v.ago}>
                  {timeAgo(c.createdAt)} · {t('capture.nbAnnotations', { count: n })}
                </span>
              </div>
              <div className={cx(v.hover, v.menu)}>
                <Button
                  variant="secondary"
                  size="sm"
                  shape="pill"
                  iconOnly
                  aria-label={t('capture.supprimerCapture', { title: c.title })}
                  className={v.menuBtn}
                  onClick={() => setConfirm(c)}
                >
                  <IconTrash size={14} />
                </Button>
              </div>
            </div>
          )
        })}
      </VideoGrid>
      <Dialog
        open={!!confirm}
        onClose={() => setConfirm(null)}
        role="alertdialog"
        tone="danger"
        title={t('capture.supprimerCaptureTitre')}
        description={t('capture.supprimerCaptureTexte')}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              {t('capture.annuler')}
            </Button>
            <Button variant="danger" onClick={() => confirm && void remove(confirm)}>
              {t('capture.supprimer')}
            </Button>
          </>
        }
      />
    </>
  )
}
