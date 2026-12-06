import { Button, IconFullscreen, IconFullscreenExit, cx } from '@sargo/ui'
import { useEffect, useRef, useState } from 'react'
import { t } from '../../../../shared/i18n'
import type { RecordingSetup } from '../../../../shared/recorder'
import { mediaErrorMessage } from '../../format'
import { useSettings } from '../../settings/useSettings'
import s from './CameraStage.module.css'

/**
 * Mode Caméra seule : grand aperçu de la caméra avant l'enregistrement, au centre de
 * l'écran, avec un bouton « Plein écran ». La vidéo enregistre la caméra telle quelle ;
 * l'aperçu suit le réglage « miroir » comme la bulle.
 */
export function CameraStage() {
  const api = window.sargo
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cameraId, setCameraId] = useState<string | null | undefined>(undefined)
  const [full, setFull] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { settings } = useSettings()

  useEffect(() => {
    const apply = (setup: RecordingSetup) => setCameraId(setup.cameraId ?? null)
    void api.setup.get().then(apply)
    return api.setup.onChange(apply)
  }, [api])

  useEffect(() => {
    if (cameraId === undefined) return
    let stream: MediaStream | null = null
    let cancelled = false
    navigator.mediaDevices
      .getUserMedia({
        audio: false,
        video: {
          ...(cameraId ? { deviceId: { exact: cameraId } } : {}),
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          frameRate: { ideal: 30 },
        },
      })
      .then((st) => {
        if (cancelled) return st.getTracks().forEach((t) => t.stop())
        stream = st
        setError(null)
        const video = videoRef.current
        if (video) video.srcObject = st
      })
      .catch((err: unknown) => setError(mediaErrorMessage(err)))
    return () => {
      cancelled = true
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [cameraId])

  const toggle = async (next: boolean) => setFull(await api.cameraStage.setFullscreen(next))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && full) void toggle(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <main aria-label={t('enregistreur.apercuCamera')} className={cx(s.stage, full && s.full)}>
      <h1 className="sc-sr">{t('enregistreur.cameraSeule')}</h1>
      <p className={s.pill}>{t('enregistreur.cameraSeule')}</p>
      <div className={s.frame}>
        <video
          ref={videoRef}
          className={s.video}
          data-mirror={settings.mirrorCamera}
          autoPlay
          muted
          playsInline
          aria-label={t('enregistreur.imageCamera')}
        />
        {error && (
          <p className={s.error} role="alert">
            {error}
          </p>
        )}
      </div>
      <Button
        size="sm"
        shape="pill"
        className={s.toggle}
        onClick={() => void toggle(!full)}
        aria-keyshortcuts={full ? 'Escape' : undefined}
      >
        {full ? <IconFullscreenExit size={16} /> : <IconFullscreen size={16} />}
        {full ? t('enregistreur.quitterPleinEcran') : t('enregistreur.pleinEcran')}
      </Button>
    </main>
  )
}
