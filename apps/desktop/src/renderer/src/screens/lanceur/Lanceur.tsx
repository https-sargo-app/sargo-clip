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
import { t, type Key } from '../../../../shared/i18n'
import { useRecorder } from '../../store'
import s from './Lanceur.module.css'
import { BackdropPanel, backdropSummary, RecordingPanel, StudioPanel } from './OptionsPanels'
import { fillBackground } from '../../capture/backdropImages'

/** Modes de la barre (clé du nom) et pictogrammes (traits 24 × 24). */
const MODES: Record<RecordingMode, { label: Key; d: string }> = {
  screen: { label: 'lanceur.modeEcran', d: 'M3 4h18v12H3zM8 20h8M12 16v4' },
  window: { label: 'lanceur.modeFenetre', d: 'M3 5h18v14H3zM3 9h18M6 7h.01M8.5 7h.01' },
  zone: { label: 'lanceur.modeZone', d: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4' },
  cam: { label: 'lanceur.modeCameraSeule', d: 'M3 6h13v12H3zM16 10l5-3v10l-5-3' },
}

const PERMISSION_LABEL: Record<PermissionKind, Key> = {
  screen: 'lanceur.permissionEcran',
  camera: 'lanceur.permissionCamera',
  microphone: 'lanceur.permissionMicro',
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
  const cameras = deviceOptions(devices, 'videoinput', t('lanceur.camera'))
  const mics = deviceOptions(devices, 'audioinput', t('lanceur.micro'))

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
        : t('lanceur.choisirZone')
      : current.mode === 'window'
        ? (windowSource?.label.replace(/^Fenêtre · /, '') ?? t('lanceur.choisirFenetre'))
        : (screenSource?.label.replace(/^Plein écran · /, '') ?? t('lanceur.ecranPrincipal'))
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
    <main ref={rootRef} className={s.frame} aria-label={t('lanceur.nouvelEnregistrement')}>
      {panel && (
        <div
          id={panelId}
          role="dialog"
          aria-label={t(PANEL_LABEL[panel])}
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
              <span className={s.sheetTitle}>{t('lanceur.camera')}</span>
              <DeviceList
                label={t('lanceur.camera')}
                options={cameras}
                value={cameraId}
                empty={t('lanceur.aucuneCamera')}
                onSelect={(id) => update({ cameraId: id, camera: true })}
              />
            </>
          )}
          {panel === 'mic' && (
            <>
              <span className={s.sheetTitle}>{t('lanceur.micro')}</span>
              <DeviceList
                label={t('lanceur.micro')}
                options={mics}
                value={micOn ? micId : null}
                empty={t('lanceur.aucunMicro')}
                onSelect={(id) => update({ micId: id })}
              />
              <span
                role="meter"
                aria-label={t('lanceur.niveauMicro')}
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
                <span id="noise-label">{t('lanceur.reduireBruit')}</span>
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
          {panel === 'more' && <span className={s.sheetTitle}>{t('lanceur.plusOptions')}</span>}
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
                {t('lanceur.notesOrateur')}
              </button>
              <button type="button" className={s.menuRow} onClick={() => setPanel('backdrop')}>
                {t('lanceur.fond')}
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
                  {t('lanceur.flou')}
                  <span className={s.menuValue}>
                    {blurCount === 0
                      ? t('lanceur.flouAucune')
                      : t('lanceur.flouZones', { count: blurCount })}
                  </span>
                </button>
              )}
              <button type="button" className={s.menuRow} onClick={() => setPanel('recording')}>
                {t('lanceur.reglagesEnregistrement')}
              </button>
              <span className={s.menuSep} aria-hidden="true" />
              <button
                type="button"
                className={s.menuRow}
                onClick={() => void api.window.openLibrary()}
              >
                {t('lanceur.bibliotheque')}
              </button>
              <button
                type="button"
                className={s.menuRow}
                onClick={() => {
                  setPanel(null)
                  void api.shot.take()
                }}
              >
                {t('lanceur.captureEcran')}
                <KbdCombo keys={api.shortcuts.capture.keys} />
              </button>
              <button
                type="button"
                className={s.menuRow}
                onClick={() => void api.window.openRoute('/reglages')}
              >
                {t('lanceur.reglages')}
              </button>
            </div>
          )}
          <CloseButton
            label={t('lanceur.fermerPanneau')}
            className={s.sheetClose}
            onClick={() => setPanel(null)}
          />
        </div>
      )}

      {missing.length > 0 && permissions && (
        <section className={s.sheet} aria-labelledby="perms-title">
          <span id="perms-title" className={s.sheetTitle}>
            {t('lanceur.autorisationsTitre')}
          </span>
          <p className={s.text}>{t('lanceur.autorisationsTexte')}</p>
          {missing.map((kind) => {
            const blocked = permissions[kind] === 'denied' || permissions[kind] === 'restricted'
            return (
              <div key={kind} className={s.permRow}>
                <span>{t(PERMISSION_LABEL[kind])}</span>
                <Button
                  variant="secondary"
                  size="sm"
                  shape="pill"
                  onClick={() => void askPermission(kind)}
                >
                  {blocked ? t('lanceur.ouvrirReglages') : t('lanceur.autoriser')}
                </Button>
              </div>
            )
          })}
          {missing.includes('screen') && (
            <p className={s.text}>{t('lanceur.relancerApresEcran')}</p>
          )}
        </section>
      )}

      {recorder?.phase === 'error' && recorder.error && (
        <div role="alert" className={s.alert}>
          {recorder.error}
        </div>
      )}

      <div role="toolbar" aria-label={t('lanceur.barreEnregistrement')} className={s.bar}>
        <span
          className={s.grip}
          aria-hidden="true"
          onPointerDown={onGripDown}
          onPointerMove={onGripMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
        <Tip label={t('lanceur.fermer')} keys={[t('ui.toucheEchap')]}>
          <button
            type="button"
            className={s.icon}
            aria-label={t('lanceur.fermer')}
            onClick={() => void api.launcher.hide()}
          >
            <IconClose size={16} />
          </button>
        </Tip>

        <div role="radiogroup" aria-label={t('lanceur.mode')} className={s.modes}>
          {RECORDING_MODES.map((mode, i) => (
            <Tip
              key={mode}
              label={
                modeDetail(mode)
                  ? t('lanceur.modeAvecDetail', {
                      mode: t(MODES[mode].label),
                      detail: modeDetail(mode) ?? '',
                    })
                  : t(MODES[mode].label)
              }
              keys={shortcutOf(mode)}
            >
              <button
                aria-label={t(MODES[mode].label)}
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
          <Tip label={t('lanceur.ecranInfoBulle', { source: sourceLabel })}>
            <button
              type="button"
              className={s.caret}
              aria-label={t('lanceur.ecranSource', { source: sourceLabel })}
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
            <Tip
              label={current.camera ? t('lanceur.desactiverCamera') : t('lanceur.activerCamera')}
            >
              <button
                type="button"
                className={cx(s.icon, !current.camera && s.off)}
                aria-label={t('lanceur.camera')}
                aria-pressed={current.camera}
                onClick={() => update({ camera: !current.camera })}
              >
                <IconCamera size={18} />
              </button>
            </Tip>
            <button
              type="button"
              className={s.caret}
              aria-label={t('lanceur.choisirCamera')}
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
            aria-label={t('lanceur.choisirCamera')}
            {...panelProps('camera')}
          >
            <IconCamera size={18} />
            <IconChevronDown size={12} />
          </button>
        )}
        <div className={s.pair}>
          <Tip label={micOn ? t('lanceur.couperMicro') : t('lanceur.activerMicro')}>
            <button
              type="button"
              className={cx(s.icon, !micOn && s.off)}
              aria-label={t('lanceur.micro')}
              aria-pressed={micOn}
              onClick={() => update({ micId: micOn ? 'none' : (mics[0]?.value ?? null) })}
            >
              <IconMic size={18} />
            </button>
          </Tip>
          <button
            type="button"
            className={s.caret}
            aria-label={t('lanceur.choisirMicro')}
            {...panelProps('mic')}
          >
            <IconChevronDown size={12} />
          </button>
        </div>
        {settings && (
          <Tip label={t('lanceur.fondEcran')}>
            <button
              type="button"
              className={s.icon}
              aria-label={t('lanceur.fondEcran')}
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
        <Tip label={t('lanceur.plusOptions')}>
          <button
            type="button"
            className={s.icon}
            aria-label={t('lanceur.plusOptions')}
            {...panelProps('more')}
          >
            <IconMore size={18} />
          </button>
        </Tip>

        <Tip
          label={busy ? t('lanceur.enregistrementEnCours') : t('lanceur.enregistrer')}
          keys={api.shortcuts.record.keys}
        >
          <button
            type="button"
            className={s.record}
            aria-label={busy ? t('lanceur.enregistrementEnCours') : t('lanceur.enregistrer')}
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

const PANEL_LABEL: Record<Panel, Key> = {
  source: 'lanceur.panneauSource',
  camera: 'lanceur.camera',
  mic: 'lanceur.micro',
  more: 'lanceur.plusOptions',
  backdrop: 'lanceur.fond',
  recording: 'lanceur.reglagesEnregistrement',
  studio: 'lanceur.fondEcran',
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
  const title = kind === 'window' ? t('lanceur.choisirFenetre') : t('lanceur.choisirEcran')
  return (
    <>
      <span className={s.sheetTitle}>{title}</span>
      {list === null && <p className={s.text}>{t('lanceur.recherche')}</p>}
      {list?.length === 0 && (
        <p className={s.text}>
          {kind === 'window' ? t('lanceur.aucuneFenetre') : t('lanceur.aucunEcran')}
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
