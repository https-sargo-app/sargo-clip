import {
  CloseButton,
  IconCamera,
  IconChevronDown,
  IconImage,
  IconPerson,
  IconPipette,
  IconSliders,
  cx,
} from '@sargo/ui'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  BUBBLE_COLORS,
  BUBBLE_FILTERS,
  BUBBLE_MAX,
  BUBBLE_MIN,
  BUBBLE_STEP,
  clampBubbleSize,
  faceSize,
  shapeRadius,
  type BubbleBackground,
  type BubbleFilter,
  type BubbleSettings,
  type BubbleShape,
} from '../../../../shared/bubble'
import { t, type Key } from '../../../../shared/i18n'
import { isBusyPhase, type RecordingSetup } from '../../../../shared/recorder'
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
 * Écran 2 — bulle caméra, visible dès l'ouverture de la barre (lot Studio) : on se place
 * avant d'enregistrer. Déplaçable ; sous elle, au survol, le panneau des captures de
 * référence : curseur de taille, réglages, formes, couper la caméra. Protégée de la
 * capture : la caméra est incrustée dans la vidéo par le compositeur (capture/compositor.ts)
 * à la même place et avec le même rendu (capture/bubbleRender.ts).
 */
export function Bubble() {
  const state = useRecorder()
  const api = window.sargo
  const frameRef = useRef<HTMLElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<BubblePreview | null>(null)
  const drag = useRef<{ x: number; y: number } | null>(null)
  const recording = state ? isBusyPhase(state.phase) : false
  const saved = useSavedSetup()
  const cameraId = (recording ? state?.setup?.cameraId : saved?.cameraId) ?? null
  const hidden = recording && (state?.bubbleHidden ?? false)
  const { settings } = useSettings()
  const bubble = settings.bubble
  const [size, setSize] = useState(bubble.size)
  const [panel, setPanel] = useState(false)
  const panelButton = useRef<HTMLButtonElement>(null)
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
      aria-label={t('enregistreur.camera')}
      className={cx(s.bubbleFrame, panel && s.bubbleOpen)}
      data-hidden={hidden}
      onKeyDown={onKeyDown}
    >
      <h1 className={s.visuallyHidden}>{t('enregistreur.bulleTitre')}</h1>
      {hidden && (
        <button
          type="button"
          className={s.bubbleShow}
          aria-label={t('enregistreur.afficherCamera')}
          onClick={() => void api.recorder.setBubbleHidden(false)}
        >
          <IconCamera size={20} />
        </button>
      )}
      <div className={s.bubble} style={{ width: face.width, height: face.height }} hidden={hidden}>
        <div
          ref={hostRef}
          className={s.bubbleFace}
          style={{ borderRadius: radius }}
          role="img"
          aria-label={t('enregistreur.apercuCamera')}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
      </div>
      <section
        className={s.bubbleTools}
        aria-label={t('enregistreur.tailleEtFormeBulle')}
        hidden={hidden}
      >
        <input
          type="range"
          className={s.bubbleRange}
          aria-label={t('enregistreur.tailleBulle')}
          min={BUBBLE_MIN}
          max={BUBBLE_MAX}
          step={BUBBLE_STEP}
          value={size}
          onChange={(e) => onSize(Number(e.target.value))}
        />
        <div className={s.bubbleRow}>
          <button
            ref={panelButton}
            type="button"
            className={s.bubbleTool}
            aria-label={t('enregistreur.reglagesCamera')}
            aria-expanded={panel}
            onClick={() => setPanel((v) => !v)}
          >
            <IconSliders size={18} />
          </button>
          <ShapePicker value={bubble.shape} onChange={(shape) => save({ shape })} />
        </div>
        {panel && (
          <BubblePanel
            bubble={bubble}
            mirror={settings.mirrorCamera}
            cameraId={cameraId}
            segmentation={segmentation}
            onChange={save}
            onClose={() => {
              setPanel(false)
              panelButton.current?.focus()
            }}
          />
        )}
      </section>
    </main>
  )
}

/** Réglages de la barre (caméra choisie, mode), suivis hors enregistrement. */
function useSavedSetup(): RecordingSetup | null {
  const api = window.sargo
  const [setup, setSetup] = useState<RecordingSetup | null>(null)
  useEffect(() => {
    void api.setup.get().then((saved) => setSetup((cur) => cur ?? saved))
    return api.setup.onChange(setSetup)
  }, [api])
  return setup
}

/** Formes, dans l'ordre des captures de référence : carré, rond, paysage, portrait. */
const SHAPE_ORDER: BubbleShape[] = ['rounded', 'circle', 'landscape', 'portrait']

const SHAPE_LABEL: Record<BubbleShape, Key> = {
  rounded: 'enregistreur.formeCarre',
  circle: 'enregistreur.formeRond',
  landscape: 'enregistreur.formePaysage',
  portrait: 'enregistreur.formePortrait',
}

const SHAPE_ICON: Record<BubbleShape, ReactNode> = {
  rounded: <rect x="6" y="6" width="12" height="12" rx="3" />,
  circle: <circle cx="12" cy="12" r="6.5" />,
  landscape: <rect x="4" y="7" width="16" height="10" rx="2" />,
  portrait: <rect x="7" y="4" width="10" height="16" rx="2" />,
}

function ShapePicker({
  value,
  onChange,
}: {
  value: BubbleShape
  onChange: (shape: BubbleShape) => void
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const index = SHAPE_ORDER.indexOf(value)
  const move = (e: KeyboardEvent, i: number) => {
    const delta =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? -1
          : 0
    if (!delta) return
    e.preventDefault()
    const next = (i + delta + SHAPE_ORDER.length) % SHAPE_ORDER.length
    onChange(SHAPE_ORDER[next]!)
    refs.current[next]?.focus()
  }
  return (
    <div role="radiogroup" aria-label={t('enregistreur.forme')} className={s.shapes}>
      {SHAPE_ORDER.map((shape, i) => (
        <button
          key={shape}
          ref={(el) => {
            refs.current[i] = el
          }}
          type="button"
          role="radio"
          aria-checked={shape === value}
          aria-label={t(SHAPE_LABEL[shape])}
          tabIndex={i === index ? 0 : -1}
          className={s.shape}
          onClick={() => onChange(shape)}
          onKeyDown={(e) => move(e, i)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {SHAPE_ICON[shape]}
          </svg>
        </button>
      ))}
    </div>
  )
}

/** Réglages de la caméra (sous les formes) : caméra, filtre, arrière-plan, miroir. */
function BubblePanel({
  bubble,
  mirror,
  cameraId,
  segmentation,
  onChange,
  onClose,
}: {
  bubble: BubbleSettings
  mirror: boolean
  cameraId: string | null
  segmentation: SegmentationState
  onChange: (patch: Partial<BubbleSettings>) => void
  onClose: () => void
}) {
  const api = window.sargo
  const devices = useMediaDevices()
  const cameras = deviceOptions(devices, 'videoinput', t('enregistreur.camera'))
  const bg = bubble.background
  const setBackground = (background: BubbleBackground) => onChange({ background })
  const customColor =
    bg.kind === 'color' && !BUBBLE_COLORS.some((c) => c.value === bg.color) ? bg.color : null
  const camera = cameraId ?? cameras[0]?.value ?? ''

  return (
    <div className={s.bubblePanel}>
      <div className={s.panelHead}>
        <span className={s.panelTitle}>{t('enregistreur.reglagesCamera')}</span>
        <CloseButton
          label={t('enregistreur.fermerPanneauCamera')}
          className={s.panelClose}
          onClick={onClose}
        />
      </div>
      <div className={s.panelField}>
        <label className={s.panelLabel} htmlFor="bulle-camera">
          {t('enregistreur.camera')}
        </label>
        <span className={s.panelSelect}>
          <select
            id="bulle-camera"
            value={camera}
            disabled={cameras.length === 0}
            onChange={(e) => void api.recorder.setCamera(e.target.value)}
          >
            {cameras.length === 0 && <option value="">{t('enregistreur.aucuneCamera')}</option>}
            {cameras.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <IconChevronDown size={14} />
        </span>
      </div>

      <div className={s.panelField}>
        <label className={s.panelLabel} htmlFor="bulle-filtre">
          {t('enregistreur.filtre')}
        </label>
        <span className={s.panelSelect}>
          <select
            id="bulle-filtre"
            value={bubble.filter}
            onChange={(e) => onChange({ filter: e.target.value as BubbleSettings['filter'] })}
          >
            {BUBBLE_FILTERS.map((f) => (
              <option key={f.value} value={f.value}>
                {t(FILTER_LABEL[f.value])}
              </option>
            ))}
          </select>
          <IconChevronDown size={14} />
        </span>
      </div>

      <div className={s.panelField}>
        <span className={s.panelLabel} id="bulle-fond">
          {t('enregistreur.arrierePlan')}
        </span>
        <div role="group" aria-labelledby="bulle-fond" className={s.swatches}>
          <Swatch
            label={t('enregistreur.aucunArrierePlan')}
            pressed={bg.kind === 'none'}
            className={s.swatchNone}
            onClick={() => setBackground({ kind: 'none' })}
          />
          {BLURS.map((b) => (
            <Swatch
              key={b.value}
              label={t(b.label)}
              pressed={bg.kind === 'blur' && bg.strength === b.value}
              className={b.value === 'light' ? s.swatchBlurLight : s.swatchBlurStrong}
              onClick={() => setBackground({ kind: 'blur', strength: b.value })}
            >
              <IconPerson size={16} />
            </Swatch>
          ))}
          {BUBBLE_COLORS.map((c) => (
            <Swatch
              key={c.value}
              label={colorLabel(c)}
              pressed={bg.kind === 'color' && bg.color === c.value}
              style={{ background: c.value }}
              onClick={() => setBackground({ kind: 'color', color: c.value })}
            />
          ))}
          <label
            className={s.swatchCustom}
            data-pressed={customColor !== null}
            style={customColor ? { background: customColor } : undefined}
          >
            <span className={s.visuallyHidden}>{t('enregistreur.couleurLibre')}</span>
            <IconPipette size={16} />
            <input
              type="color"
              value={customColor ?? '#2563EB'}
              onChange={(e) =>
                setBackground({ kind: 'color', color: e.target.value.toUpperCase() })
              }
            />
          </label>
          <Swatch
            label={t('enregistreur.imageArrierePlan')}
            pressed={bg.kind === 'image'}
            className={s.swatchImage}
            onClick={() => void api.bubble.pickImage()}
          >
            <IconImage size={16} />
          </Swatch>
        </div>
        {segmentation === 'loading' && bg.kind !== 'none' && (
          <p className={s.panelNote}>{t('enregistreur.preparationDetourage')}</p>
        )}
        {segmentation === 'failed' && (
          <p className={s.panelNote} role="status">
            {t('enregistreur.arrierePlansIndisponibles')}
          </p>
        )}
      </div>

      <div className={s.panelSwitch}>
        <span id="bulle-miroir">{t('enregistreur.effetMiroir')}</span>
        <button
          type="button"
          role="switch"
          aria-checked={mirror}
          aria-labelledby="bulle-miroir"
          className={s.panelToggle}
          onClick={() => void saveSettings({ mirrorCamera: !mirror })}
        />
      </div>
    </div>
  )
}

function Swatch({
  label,
  pressed,
  className,
  style,
  onClick,
  children,
}: {
  label: string
  pressed: boolean
  className?: string
  style?: CSSProperties
  onClick: () => void
  children?: ReactNode
}) {
  return (
    <button
      type="button"
      className={cx(s.swatch, className)}
      style={style}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

const BLURS: { value: 'light' | 'strong'; label: Key }[] = [
  { value: 'light', label: 'enregistreur.flouLeger' },
  { value: 'strong', label: 'enregistreur.flouFort' },
]

const FILTER_LABEL: Record<BubbleFilter, Key> = {
  none: 'enregistreur.filtreAucun',
  bright: 'enregistreur.filtreLumineux',
  warm: 'enregistreur.filtreChaud',
  cool: 'enregistreur.filtreFroid',
  mono: 'enregistreur.filtreNoirEtBlanc',
}

/** Noms des couleurs de fond proposées (la couleur libre n'en a pas). */
const COLOR_LABEL: Partial<Record<string, Key>> = {
  '#F5F5F5': 'enregistreur.fondGrisClair',
  '#E7E7E7': 'enregistreur.fondGris',
  '#0A0A0A': 'enregistreur.fondNoir',
}

function colorLabel(c: { value: string; label: string }) {
  const key = COLOR_LABEL[c.value]
  return key ? t(key) : c.label
}
