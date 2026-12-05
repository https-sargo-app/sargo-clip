import {
  Button,
  CloseButton,
  cx,
  IconCamera,
  IconChevronDown,
  IconClose,
  IconMic,
  IconMonitor,
  IconMore,
  KbdCombo,
  nextIndexFromKey,
  Switch,
} from '@sargo/ui'
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  missingPermissions,
  type PermissionKind,
  type PermissionMap,
} from '../../../../shared/permissions'
import {
  DEFAULT_SETUP,
  isBusyPhase,
  RECORDING_MODES,
  type CaptureSource,
  type RecordingMode,
  type RecordingSetup,
} from '../../../../shared/recorder'
import { useFitWindow } from '../../hooks/useFitWindow'
import { deviceOptions, useMediaDevices } from '../../hooks/useMediaDevices'
import { useMicLevel } from '../../hooks/useMicLevel'
import { useSettings } from '../../settings/useSettings'
import { blurSummary } from '../../../../shared/blur'
import { useRecorder } from '../../store'
import s from './Lanceur.module.css'
import { BackdropPanel, backdropSummary, RecordingPanel, StudioPanel } from './OptionsPanels'
import { fillBackground } from '../../capture/backdropImages'

/** Modes de la barre et pictogrammes (traits 24 × 24). */
const MODES: Record<RecordingMode, { label: string; d: string }> = {
  screen: { label: 'Écran', d: 'M3 4h18v12H3zM8 20h8M12 16v4' },
  window: { label: 'Fenêtre', d: 'M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01' },
  zone: { label: 'Zone', d: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4' },
  cam: { label: 'Caméra seule', d: 'M3 6h13v12H3zM16 10l5-3v10l-5-3' },
}

const PERMISSION_LABEL: Record<PermissionKind, string> = {
  screen: 'Enregistrement de l’écran',
  camera: 'Caméra',
  microphone: 'Micro',
}

const METER_BARS = 20

type Panel = 'source' | 'camera' | 'mic' | 'more' | 'backdrop' | 'recording' | 'studio'

/**
 * Écran 18 — barre de lancement flottante, centrée en bas de l'écran (décision du 4 déc.
 * 2026) : mode, caméra, micro, fond d'écran, options, puis « Enregistrer ». Icônes seules,
 * nom au survol (lot Studio). Les panneaux s'ouvrent au-dessus de la barre ; la fenêtre
 * suit la taille du contenu.
 */
export function Lanceur() {
  const api = window.sargo
  const rootRef = useRef<HTMLElement>(null)
  useFitWindow(rootRef, { width: true })
  const recorder = useRecorder()
  const busy = recorder ? isBusyPhase(recorder.phase) : false
  const panelId = useId()

  const [setup, setSetup] = useState<RecordingSetup | null>(null)
  const [sources, setSources] = useState<CaptureSource[]>([])
  const [permissions, setPermissions] = useState<PermissionMap | null>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [focusTick, setFocusTick] = useState(0)
  const [picking, setPicking] = useState(false)

  useEffect(() => {
    void api.setup.get().then((saved) => setSetup((cur) => cur ?? saved))
    const offSetup = api.setup.onChange((next) => setSetup(next))
    const refresh = () => setFocusTick((n) => n + 1)
    window.addEventListener('focus', refresh)
    return () => {
      offSetup()
      window.removeEventListener('focus', refresh)
    }
  }, [api])
  useEffect(() => {
    void api.sources.list().then(setSources)
    void api.permissions.get().then(setPermissions)
  }, [api, focusTick, recorder?.phase, setup?.sourceId])

  const { settings } = useSettings()
  const [blurCount, setBlurCount] = useState(0)
  useEffect(() => {
    void api.blur.get().then((zones) => setBlurCount(zones.length))
    return api.blur.onChange((zones) => setBlurCount(zones.length))
  }, [api])
  const devices = useMediaDevices(permissions)
  const cameras = deviceOptions(devices, 'videoinput', 'Caméra')
  const mics = deviceOptions(devices, 'audioinput', 'Micro')

  const current = setup ?? DEFAULT_SETUP
  const missing = permissions ? missingPermissions(current, permissions) : []
  const micOn = current.micId !== 'none'
  const micId = current.micId === 'none' ? null : (current.micId ?? mics[0]?.value ?? null)
  const cameraId = current.cameraId ?? cameras[0]?.value ?? null
  const { level } = useMicLevel(
    micId ?? 'none',
    current.noiseSuppression,
    panel === 'mic' && micOn && permissions?.microphone === 'granted' && !busy,
    METER_BARS,
  )

  const update = useCallback(
    (patch: Partial<RecordingSetup>) => {
      setSetup((cur) => {
        const next = { ...(cur ?? DEFAULT_SETUP), ...patch }
        void api.setup.set(next)
        return next
      })
    },
    [api],
  )

  const screens = sources.filter((src) => src.kind === 'screen')
  const windowSource =
    current.mode === 'window'
      ? sources.find((src) => src.kind === 'window' && src.id === current.sourceId)
      : undefined
  const screenSource = screens.find((src) => src.id === current.sourceId) ?? screens[0]

  const pickZone = async () => {
    setPanel(null)
    setPicking(true)
    const zone = await api.zone.pick()
    setPicking(false)
    if (zone) update({ mode: 'zone', zone })
    return zone
  }

  /** Fenêtre : survol puis clic sur la fenêtre (vignettes si le système ne le permet pas). */
  const pickWindow = async () => {
    setPanel(null)
    setPicking(true)
    // Liste indisponible ou erreur : la barre revient et le choix par vignettes s'ouvre.
    const live = await api.windowPick.start().catch((err: unknown) => {
      console.warn('Choix de la fenêtre au survol indisponible', err)
      return false
    })
    setPicking(false)
    if (!live) setPanel('source')
  }

  const chooseMode = (mode: RecordingMode) => {
    const again = mode === current.mode
    update({ mode })
    if (mode === 'zone' && (again || !current.zone)) void pickZone()
    else if (mode === 'window') void pickWindow()
    else if (panel === 'source') setPanel(null)
  }

  const start = async () => {
    if (busy || missing.length > 0) return
    if (current.mode === 'window' && !windowSource) return pickWindow()
    let zone = current.zone
    if (current.mode === 'zone' && !zone) {
      zone = await pickZone()
      if (!zone) return
    }
    setPanel(null)
    await api.recorder.start({
      ...current,
      zone,
      sourceId:
        current.mode === 'window'
          ? (windowSource?.id ?? null)
          : current.mode === 'screen'
            ? (screenSource?.id ?? null)
            : null,
      cameraId,
      micId: micOn ? micId : 'none',
    })
  }

  const askPermission = async (kind: PermissionKind) => {
    const status = permissions?.[kind]
    if (status === 'denied' || status === 'restricted') await api.permissions.openSettings(kind)
    else await api.permissions.request(kind)
    setPermissions(await api.permissions.get())
  }

  // Échap : ferme le panneau ouvert, sinon la barre.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (panel) setPanel(null)
      else void api.launcher.hide()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api, panel])

  // Glisser la barre par sa poignée.
  const drag = useRef<{ x: number; y: number } | null>(null)
  const onGripDown = (e: PointerEvent<HTMLSpanElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.screenX, y: e.screenY }
  }
  const onGripMove = (e: PointerEvent<HTMLSpanElement>) => {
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

  const toggle = (p: Panel) => setPanel((cur) => (cur === p ? null : p))
  const panelProps = (p: Panel) => ({
    'aria-expanded': panel === p,
    'aria-controls': panel === p ? panelId : undefined,
    onClick: () => toggle(p),
  })

  const modeRefs = useRef<Array<HTMLButtonElement | null>>([])
  const modeIndex = RECORDING_MODES.indexOf(current.mode)
  const shortcutOf = (mode: RecordingMode) =>
    api.shortcuts.modes.find((m) => m.mode === mode)?.keys ?? []

  const sourceLabel =
    current.mode === 'zone'
      ? current.zone
        ? `${current.zone.rect.width} × ${current.zone.rect.height}`
        : 'Choisir une zone'
      : current.mode === 'window'
        ? (windowSource?.label.replace(/^Fenêtre · /, '') ?? 'Choisir une fenêtre')
        : (screenSource?.label.replace(/^Plein écran · /, '') ?? 'Écran principal')
  // Plusieurs écrans : choix de l'écran (Fenêtre et Zone se choisissent depuis leur mode).
  const showSource = current.mode === 'screen' && screens.length > 1
  const modeDetail = (mode: RecordingMode) =>
    mode !== current.mode
      ? undefined
      : mode === 'zone' && current.zone
        ? sourceLabel
        : mode === 'window' && windowSource
          ? sourceLabel
          : undefined

  return (
    <main ref={rootRef} className={s.frame} aria-label="Nouvel enregistrement">
      {panel && (
        <div
          id={panelId}
          role="dialog"
          aria-label={PANEL_LABEL[panel]}
          className={cx(s.sheet, panel === 'source' && s.sheetWide)}
        >
          {panel === 'source' && (
            <SourcePanel
              kind={current.mode === 'window' ? 'window' : 'screen'}
              selected={current.mode === 'window' ? windowSource?.id : screenSource?.id}
              onSelect={(src) => {
                // La fenêtre a pu s'ouvrir après le dernier chargement de la liste.
                setSources((list) => (list.some((x) => x.id === src.id) ? list : [...list, src]))
                update({ sourceId: src.id })
                setPanel(null)
              }}
            />
          )}
          {panel === 'camera' && (
            <>
              <span className={s.sheetTitle}>Caméra</span>
              <DeviceList
                label="Caméra"
                options={cameras}
                value={cameraId}
                empty="Aucune caméra détectée"
                onSelect={(id) => update({ cameraId: id, camera: true })}
              />
            </>
          )}
          {panel === 'mic' && (
            <>
              <span className={s.sheetTitle}>Micro</span>
              <DeviceList
                label="Micro"
                options={mics}
                value={micOn ? micId : null}
                empty="Aucun micro détecté"
                onSelect={(id) => update({ micId: id })}
              />
              <span
                role="meter"
                aria-label="Niveau du micro"
                aria-valuemin={0}
                aria-valuemax={METER_BARS}
                aria-valuenow={level}
                className={s.meter}
              >
                {Array.from({ length: METER_BARS }, (_, i) => (
                  <span
                    key={i}
                    className={cx(s.level, i < level && (i > 15 ? s.levelHot : s.levelOn))}
                  />
                ))}
              </span>
              <label className={s.switchRow}>
                <span id="noise-label">Réduire le bruit de fond</span>
                <Switch
                  labelledBy="noise-label"
                  checked={current.noiseSuppression}
                  onCheckedChange={(noiseSuppression) => update({ noiseSuppression })}
                />
              </label>
            </>
          )}
          {panel === 'backdrop' && <BackdropPanel mode={current.mode} />}
          {panel === 'studio' && <StudioPanel />}
          {panel === 'recording' && <RecordingPanel mode={current.mode} />}
          {panel === 'more' && <span className={s.sheetTitle}>Plus d’options</span>}
          {panel === 'more' && (
            <div className={s.menu}>
              <button
                type="button"
                className={s.menuRow}
                onClick={() => {
                  setPanel(null)
                  void api.notes.toggle(true)
                }}
              >
                Notes de l’orateur
              </button>
              <button type="button" className={s.menuRow} onClick={() => setPanel('backdrop')}>
                Fond
                <span className={s.menuValue}>
                  {settings ? backdropSummary(settings.backdrop.fill) : ''}
                </span>
              </button>
              {(current.mode === 'screen' || current.mode === 'zone') && (
                <button
                  type="button"
                  className={s.menuRow}
                  onClick={() => {
                    setPanel(null)
                    void api.blur.pick()
                  }}
                >
                  Flou
                  <span className={s.menuValue}>{blurSummary(blurCount)}</span>
                </button>
              )}
              <button type="button" className={s.menuRow} onClick={() => setPanel('recording')}>
                Réglages d’enregistrement
              </button>
              <span className={s.menuSep} aria-hidden="true" />
              <button
                type="button"
                className={s.menuRow}
                onClick={() => void api.window.openLibrary()}
              >
                Bibliothèque
              </button>
              <button
                type="button"
                className={s.menuRow}
                onClick={() => {
                  setPanel(null)
                  void api.shot.take()
                }}
              >
                Capture d’écran
                <KbdCombo keys={api.shortcuts.capture.keys} />
              </button>
              <button
                type="button"
                className={s.menuRow}
                onClick={() => void api.window.openRoute('/reglages')}
              >
                Réglages
              </button>
            </div>
          )}
          <CloseButton
            label="Fermer le panneau"
            className={s.sheetClose}
            onClick={() => setPanel(null)}
          />
        </div>
      )}

      {missing.length > 0 && permissions && (
        <section className={s.sheet} aria-labelledby="perms-title">
          <span id="perms-title" className={s.sheetTitle}>
            Autorisations nécessaires
          </span>
          <p className={s.text}>
            Votre système demande votre accord avant que Sargo Clip puisse filmer. Rien n’est
            enregistré sans que vous cliquiez sur « Enregistrer ».
          </p>
          {missing.map((kind) => {
            const blocked = permissions[kind] === 'denied' || permissions[kind] === 'restricted'
            return (
              <div key={kind} className={s.permRow}>
                <span>{PERMISSION_LABEL[kind]}</span>
                <Button
                  variant="secondary"
                  size="sm"
                  shape="pill"
                  onClick={() => void askPermission(kind)}
                >
                  {blocked ? 'Ouvrir les réglages' : 'Autoriser'}
                </Button>
              </div>
            )
          })}
          {missing.includes('screen') && (
            <p className={s.text}>
              Après avoir autorisé l’enregistrement de l’écran, quittez puis relancez Sargo Clip.
            </p>
          )}
        </section>
      )}

      {recorder?.phase === 'error' && recorder.error && (
        <div role="alert" className={s.alert}>
          {recorder.error}
        </div>
      )}

      <div role="toolbar" aria-label="Barre d’enregistrement" className={s.bar}>
        <span
          className={s.grip}
          aria-hidden="true"
          onPointerDown={onGripDown}
          onPointerMove={onGripMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
        <Tip label="Fermer" keys={['Échap']}>
          <button
            type="button"
            className={s.icon}
            aria-label="Fermer"
            onClick={() => void api.launcher.hide()}
          >
            <IconClose size={16} />
          </button>
        </Tip>

        <div role="radiogroup" aria-label="Mode" className={s.modes}>
          {RECORDING_MODES.map((mode, i) => (
            <Tip
              key={mode}
              label={
                modeDetail(mode) ? `${MODES[mode].label} · ${modeDetail(mode)}` : MODES[mode].label
              }
              keys={shortcutOf(mode)}
            >
              <button
                aria-label={MODES[mode].label}
                aria-describedby={modeDetail(mode) ? `${panelId}-${mode}` : undefined}
                ref={(el) => {
                  modeRefs.current[i] = el
                }}
                type="button"
                role="radio"
                aria-checked={mode === current.mode}
                tabIndex={i === modeIndex ? 0 : -1}
                className={s.mode}
                onClick={() => chooseMode(mode)}
                onKeyDown={(e) => {
                  const next = nextIndexFromKey(e, i, RECORDING_MODES.length)
                  if (next === null) return
                  e.preventDefault()
                  chooseMode(RECORDING_MODES[next]!)
                  modeRefs.current[next]?.focus()
                }}
              >
                <ModeIcon d={MODES[mode].d} />
              </button>
              {modeDetail(mode) && (
                <span id={`${panelId}-${mode}`} className="sc-sr">
                  {modeDetail(mode)}
                </span>
              )}
            </Tip>
          ))}
        </div>

        {showSource && (
          <Tip label={`Écran · ${sourceLabel}`}>
            <button
              type="button"
              className={s.caret}
              aria-label={`Écran : ${sourceLabel}`}
              disabled={picking}
              {...panelProps('source')}
            >
              <IconMonitor size={18} />
              <IconChevronDown size={12} />
            </button>
          </Tip>
        )}

        <span className={s.divider} aria-hidden="true" />

        {current.mode !== 'cam' && (
          <div className={s.pair}>
            <Tip label={current.camera ? 'Désactiver la caméra' : 'Activer la caméra'}>
              <button
                type="button"
                className={cx(s.icon, !current.camera && s.off)}
                aria-label="Caméra"
                aria-pressed={current.camera}
                onClick={() => update({ camera: !current.camera })}
              >
                <IconCamera size={18} />
              </button>
            </Tip>
            <button
              type="button"
              className={s.caret}
              aria-label="Choisir la caméra"
              {...panelProps('camera')}
            >
              <IconChevronDown size={12} />
            </button>
          </div>
        )}
        {current.mode === 'cam' && (
          <button
            type="button"
            className={s.caret}
            aria-label="Choisir la caméra"
            {...panelProps('camera')}
          >
            <IconCamera size={18} />
            <IconChevronDown size={12} />
          </button>
        )}
        <div className={s.pair}>
          <Tip label={micOn ? 'Couper le micro' : 'Activer le micro'}>
            <button
              type="button"
              className={cx(s.icon, !micOn && s.off)}
              aria-label="Micro"
              aria-pressed={micOn}
              onClick={() => update({ micId: micOn ? 'none' : (mics[0]?.value ?? null) })}
            >
              <IconMic size={18} />
            </button>
          </Tip>
          <button
            type="button"
            className={s.caret}
            aria-label="Choisir le micro"
            {...panelProps('mic')}
          >
            <IconChevronDown size={12} />
          </button>
        </div>
        {settings && (
          <Tip label="Fond d’écran">
            <button
              type="button"
              className={s.icon}
              aria-label="Fond d’écran"
              {...panelProps('studio')}
            >
              <span
                className={s.studioSwatch}
                style={{ background: fillBackground(settings.studio, 'transparent') }}
                data-none={settings.studio.kind === 'none'}
                aria-hidden="true"
              />
            </button>
          </Tip>
        )}
        <Tip label="Plus d’options">
          <button
            type="button"
            className={s.icon}
            aria-label="Plus d’options"
            {...panelProps('more')}
          >
            <IconMore size={18} />
          </button>
        </Tip>

        <Tip
          label={busy ? 'Enregistrement en cours' : 'Enregistrer'}
          keys={api.shortcuts.record.keys}
        >
          <button
            type="button"
            className={s.record}
            aria-label={busy ? 'Enregistrement en cours' : 'Enregistrer'}
            onClick={() => void start()}
            disabled={busy || missing.length > 0 || setup === null || picking}
          >
            <span className={s.recordDot} aria-hidden="true" />
          </button>
        </Tip>
      </div>
    </main>
  )
}

const PANEL_LABEL: Record<Panel, string> = {
  source: 'Choisir ce qui est enregistré',
  camera: 'Caméra',
  mic: 'Micro',
  more: 'Plus d’options',
  backdrop: 'Fond',
  recording: 'Réglages d’enregistrement',
  studio: 'Fond d’écran',
}

function ModeIcon({ d }: { d: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

/** Info-bulle au survol et au focus, avec le raccourci clavier. */
function Tip({
  label,
  keys,
  children,
}: {
  label: string
  keys?: readonly string[]
  children: ReactNode
}) {
  return (
    <span className={s.tipAnchor}>
      {children}
      <span className={s.tip} aria-hidden="true">
        {label}
        {keys && keys.length > 0 && <KbdCombo keys={[...keys]} className={s.tipKeys} />}
      </span>
    </span>
  )
}

function DeviceList({
  label,
  options,
  value,
  empty,
  onSelect,
}: {
  label: string
  options: ReadonlyArray<{ value: string; label: string }>
  value: string | null
  empty: string
  onSelect: (id: string) => void
}) {
  if (options.length === 0) return <p className={s.text}>{empty}</p>
  return (
    <div role="radiogroup" aria-label={label} className={s.menu}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className={s.menuRow}
          onClick={() => onSelect(o.value)}
        >
          <span className={s.check} aria-hidden="true" />
          {o.label}
        </button>
      ))}
    </div>
  )
}

/** Choix d'un écran ou d'une fenêtre, avec vignettes. */
function SourcePanel({
  kind,
  selected,
  onSelect,
}: {
  kind: 'screen' | 'window'
  selected: string | undefined
  onSelect: (source: CaptureSource) => void
}) {
  const [list, setList] = useState<CaptureSource[] | null>(null)
  useEffect(() => {
    let alive = true
    void window.sargo.sources.list(true).then((all) => {
      if (alive) setList(all.filter((src) => src.kind === kind))
    })
    return () => {
      alive = false
    }
  }, [kind])
  const title = kind === 'window' ? 'Choisir une fenêtre' : 'Choisir un écran'
  return (
    <>
      <span className={s.sheetTitle}>{title}</span>
      {list === null && <p className={s.text}>Recherche…</p>}
      {list?.length === 0 && (
        <p className={s.text}>
          {kind === 'window' ? 'Aucune fenêtre ouverte à enregistrer.' : 'Aucun écran détecté.'}
        </p>
      )}
      {list && list.length > 0 && (
        <div role="radiogroup" aria-label={title} className={s.thumbs}>
          {list.map((src) => (
            <button
              key={src.id}
              type="button"
              role="radio"
              aria-checked={src.id === selected}
              className={s.thumbBtn}
              onClick={() => onSelect({ ...src, thumbnail: undefined })}
            >
              {src.thumbnail ? (
                <img className={s.thumb} src={src.thumbnail} alt="" />
              ) : (
                <span className={s.thumb} />
              )}
              <span className={s.thumbLabel}>
                {src.label.replace(/^(Fenêtre|Plein écran) · /, '')}
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}
