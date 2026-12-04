import { Chip, IconCamera, IconEyeOff, IconImage, IconSettings, Seg, Switch, cx } from '@sargo/ui'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import {
  BUBBLE_COLORS,
  BUBBLE_FILTERS,
  BUBBLE_MAX,
  BUBBLE_MIN,
  BUBBLE_SHAPES,
  BUBBLE_STEP,
  clampBubbleSize,
  faceSize,
  shapeRadius,
  type BubbleBackground,
  type BubbleSettings,
} from '../../../../shared/bubble'
import type { SegmentationState } from '../../capture/bubbleFx'
import { BubblePreview, loadBubbleImage } from '../../capture/bubblePreview'
import type { BubbleLook } from '../../capture/bubbleRender'
import { mediaErrorMessage } from '../../format'
import { useFitWindow } from '../../hooks/useFitWindow'
import { deviceOptions, useMediaDevices } from '../../hooks/useMediaDevices'
import { saveSettings, useSettings } from '../../settings/useSettings'
import { useRecorder } from '../../store'
import s from './Enregistreur.module.css'

/** Délai entre deux enregistrements de la taille pendant le glissement du curseur. */
const SAVE_DELAY_MS = 150

/**
 * Écran 2 — bulle caméra : déplaçable, taille réglable, forme, filtre, fond, miroir.
 * Protégée de la capture : la caméra est incrustée dans la vidéo par le compositeur
 * (capture/compositor.ts) à la même place et avec le même rendu (capture/bubbleRender.ts).
 */
export function Bubble() {
  const state = useRecorder()
  const api = window.sargo
  const frameRef = useRef<HTMLElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<BubblePreview | null>(null)
  const drag = useRef<{ x: number; y: number } | null>(null)
  const cameraId = state?.setup?.cameraId ?? null
  const hidden = state?.bubbleHidden ?? false
  const { settings } = useSettings()
  const bubble = settings.bubble
  const [size, setSize] = useState(bubble.size)
  const [panel, setPanel] = useState(false)
  const [segmentation, setSegmentation] = useState<SegmentationState>('idle')
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useFitWindow(frameRef, { width: true })

  // La taille enregistrée suit les autres fenêtres, sauf pendant un glissement du curseur.
  useEffect(() => {
    if (!saveTimer.current) setSize(bubble.size)
  }, [bubble.size])

  const face = faceSize(bubble.shape, size)
  const look: BubbleLook = useMemo(
    () => ({ mirror: settings.mirrorCamera, filter: bubble.filter, background: bubble.background }),
    [settings.mirrorCamera, bubble.filter, bubble.background],
  )
  const dpr = window.devicePixelRatio || 1
  const pixels = { width: Math.round(face.width * dpr), height: Math.round(face.height * dpr) }

  // Aperçu dessiné par un worker (canevas créé ici : il ne peut être transféré qu'une fois).
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const canvas = document.createElement('canvas')
    canvas.className = s.bubbleCanvas!
    host.appendChild(canvas)
    const preview = new BubblePreview(canvas, look, pixels, setSegmentation)
    previewRef.current = preview
    return () => {
      previewRef.current = null
      preview.close()
      canvas.remove()
    }
    // Créé une fois ; les réglages suivent par les effets ci-dessous.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => previewRef.current?.setLook(look), [look])
  useEffect(
    () => previewRef.current?.setSize(pixels),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pixels.width, pixels.height],
  )

  const imageFile = bubble.background.kind === 'image' ? bubble.background.file : null
  useEffect(() => {
    let alive = true
    if (!imageFile) previewRef.current?.setImage(null)
    else
      void loadBubbleImage(imageFile).then((img) => {
        if (alive) previewRef.current?.setImage(img)
        else img?.close()
      })
    return () => {
      alive = false
    }
  }, [imageFile])

  useEffect(() => {
    let stream: MediaStream | null = null
    let cancelled = false
    navigator.mediaDevices
      .getUserMedia({
        audio: false,
        video: {
          ...(cameraId ? { deviceId: { exact: cameraId } } : {}),
          // Aperçu seulement (la vidéo a sa propre caméra, plus nette) : léger pour la machine.
          width: { ideal: 640 },
          height: { ideal: 640 },
          frameRate: { ideal: 30 },
        },
      })
      .then((st) => {
        if (cancelled) return st.getTracks().forEach((t) => t.stop())
        stream = st
        previewRef.current?.setCamera(st.getVideoTracks()[0] ?? null)
      })
      .catch((err) => console.warn(mediaErrorMessage(err)))
    return () => {
      cancelled = true
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [cameraId])

  const save = (patch: Partial<BubbleSettings>) =>
    void saveSettings({ bubble: { ...settings.bubble, ...patch } })

  const onSize = (value: number) => {
    const next = clampBubbleSize(value)
    setSize(next)
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveTimer.current = null
      save({ size: next })
    }, SAVE_DELAY_MS)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.screenX, y: e.screenY }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const dx = e.screenX - drag.current.x
    const dy = e.screenY - drag.current.y
    if (dx === 0 && dy === 0) return
    drag.current = { x: e.screenX, y: e.screenY }
    void api.window.moveBy(dx, dy)
  }
  const endDrag = () => {
    drag.current = null
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && panel) {
      e.stopPropagation()
      setPanel(false)
    }
  }

  const radius =
    bubble.shape === 'circle' ? '50%' : `${shapeRadius(bubble.shape, face.width, face.height)}px`

  return (
    <main
      ref={frameRef}
      aria-label="Caméra"
      className={cx(s.bubbleFrame, panel && s.bubbleOpen)}
      data-hidden={hidden}
      onKeyDown={onKeyDown}
    >
      <h1 className={s.visuallyHidden}>Bulle caméra</h1>
      {panel && !hidden && (
        <BubblePanel
          bubble={bubble}
          mirror={settings.mirrorCamera}
          cameraId={cameraId}
          segmentation={segmentation}
          onChange={save}
        />
      )}
      {hidden && (
        <button
          type="button"
          className={s.bubbleShow}
          aria-label="Afficher la caméra"
          onClick={() => void api.recorder.setBubbleHidden(false)}
        >
          <IconCamera size={20} />
        </button>
      )}
      <div role="toolbar" aria-label="Bulle caméra" className={s.bubbleTools} hidden={hidden}>
        <input
          type="range"
          className={s.bubbleRange}
          aria-label="Taille de la bulle"
          min={BUBBLE_MIN}
          max={BUBBLE_MAX}
          step={BUBBLE_STEP}
          value={size}
          onChange={(e) => onSize(Number(e.target.value))}
        />
        <button
          type="button"
          className={s.bubbleTool}
          aria-label="Réglages de la bulle"
          aria-expanded={panel}
          onClick={() => setPanel((v) => !v)}
        >
          <IconSettings />
        </button>
        <button
          type="button"
          className={s.bubbleTool}
          aria-label="Masquer la caméra"
          onClick={() => {
            setPanel(false)
            void api.recorder.setBubbleHidden(true)
          }}
        >
          <IconEyeOff />
        </button>
      </div>
      <div className={s.bubble} style={{ width: face.width, height: face.height }} hidden={hidden}>
        <div
          ref={hostRef}
          className={s.bubbleFace}
          style={{ borderRadius: radius }}
          role="img"
          aria-label="Aperçu de la caméra"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
      </div>
    </main>
  )
}

const BLURS: { value: 'light' | 'strong'; label: string }[] = [
  { value: 'light', label: 'Flou léger' },
  { value: 'strong', label: 'Flou fort' },
]

/** Panneau « Réglages de la bulle » : forme, caméra, filtre, fond, miroir. */
function BubblePanel({
  bubble,
  mirror,
  cameraId,
  segmentation,
  onChange,
}: {
  bubble: BubbleSettings
  mirror: boolean
  cameraId: string | null
  segmentation: SegmentationState
  onChange: (patch: Partial<BubbleSettings>) => void
}) {
  const api = window.sargo
  const devices = useMediaDevices()
  const cameras = deviceOptions(devices, 'videoinput', 'Caméra')
  const bg = bubble.background
  const setBackground = (background: BubbleBackground) => onChange({ background })
  const customColor =
    bg.kind === 'color' && !BUBBLE_COLORS.some((c) => c.value === bg.color) ? bg.color : null

  return (
    <section className={s.bubblePanel} aria-label="Réglages de la bulle">
      <h2 className={s.panelTitle}>Réglages de la bulle</h2>

      <div className={s.panelGroup}>
        <span className={s.panelLabel}>Forme</span>
        <Seg
          label="Forme"
          options={BUBBLE_SHAPES}
          value={bubble.shape}
          onChange={(shape) => onChange({ shape })}
        />
      </div>

      {cameras.length > 1 && (
        <div className={s.panelGroup}>
          <span className={s.panelLabel}>Caméra</span>
          <div role="radiogroup" aria-label="Caméra" className={s.panelList}>
            {cameras.map((c) => (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={c.value === cameraId}
                className={s.panelRow}
                onClick={() => void api.recorder.setCamera(c.value)}
              >
                <span className={s.panelCheck} aria-hidden="true" />
                {c.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={s.panelGroup}>
        <span className={s.panelLabel}>Filtre</span>
        <div role="group" aria-label="Filtre" className={s.panelChips}>
          {BUBBLE_FILTERS.map((f) => (
            <Chip
              key={f.value}
              size="sm"
              pressed={bubble.filter === f.value}
              onClick={() => onChange({ filter: f.value })}
            >
              {f.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className={s.panelGroup}>
        <span className={s.panelLabel}>Fond</span>
        <div role="group" aria-label="Fond" className={s.panelChips}>
          <Chip
            size="sm"
            pressed={bg.kind === 'none'}
            onClick={() => setBackground({ kind: 'none' })}
          >
            Aucun
          </Chip>
          {BLURS.map((b) => (
            <Chip
              key={b.value}
              size="sm"
              pressed={bg.kind === 'blur' && bg.strength === b.value}
              onClick={() => setBackground({ kind: 'blur', strength: b.value })}
            >
              {b.label}
            </Chip>
          ))}
          <Chip
            size="sm"
            pressed={bg.kind === 'image'}
            icon={<IconImage size={14} />}
            onClick={() => void api.bubble.pickImage()}
          >
            Image…
          </Chip>
        </div>
        <div role="group" aria-label="Couleur de fond" className={s.swatches}>
          {BUBBLE_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              className={s.swatch}
              style={{ background: c.value }}
              aria-label={`Fond ${c.label.toLowerCase()}`}
              aria-pressed={bg.kind === 'color' && bg.color === c.value}
              onClick={() => setBackground({ kind: 'color', color: c.value })}
            />
          ))}
          <label className={s.swatchCustom} data-pressed={customColor !== null}>
            <span className={s.visuallyHidden}>Couleur libre</span>
            <input
              type="color"
              value={customColor ?? '#2563EB'}
              onChange={(e) =>
                setBackground({ kind: 'color', color: e.target.value.toUpperCase() })
              }
            />
          </label>
        </div>
        {segmentation === 'loading' && bg.kind !== 'none' && (
          <p className={s.panelNote}>Préparation du détourage…</p>
        )}
        {segmentation === 'failed' && (
          <p className={s.panelNote} role="status">
            Les fonds ne sont pas disponibles sur cet ordinateur (accélération graphique requise).
          </p>
        )}
      </div>

      <div className={s.panelSwitch}>
        <span id="bulle-miroir">Effet miroir</span>
        <Switch
          labelledBy="bulle-miroir"
          checked={mirror}
          onCheckedChange={(mirrorCamera) => void saveSettings({ mirrorCamera })}
        />
      </div>
    </section>
  )
}
