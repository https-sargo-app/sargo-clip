import {
  Button,
  cx,
  IconCamera,
  IconMic,
  IconMonitor,
  KbdCombo,
  nextIndexFromKey,
  Select,
  Switch,
} from '@sargo/ui'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  missingPermissions,
  type PermissionKind,
  type PermissionMap,
} from '../../../../shared/permissions'
import {
  DEFAULT_SETUP,
  formatDuration,
  isBusyPhase,
  needsCamera,
  needsScreen,
  type CaptureSource,
  type LocalRecording,
  type RecordingMode,
  type RecordingSetup,
} from '../../../../shared/recorder'
import { recordingTitle, timeAgo } from '../../format'
import { useFitWindow } from '../../hooks/useFitWindow'
import { deviceOptions, useMediaDevices } from '../../hooks/useMediaDevices'
import { useMicLevel } from '../../hooks/useMicLevel'
import { useRecorder } from '../../store'
import s from './Lanceur.module.css'

/** Modes et pictogrammes du lanceur (Lanceur.dc.html, `M`). */
const MODES: ReadonlyArray<{ value: RecordingMode; label: string; d: string }> = [
  { value: 'both', label: 'Écran + caméra', d: 'M3 5h18v12H3zM15 13a2 2 0 1 0 0.01 0' },
  { value: 'screen', label: 'Écran', d: 'M3 4h18v12H3zM8 20h8M12 16v4' },
  { value: 'cam', label: 'Caméra', d: 'M3 6h13v12H3zM16 10l5-3v10l-5-3' },
]

const PERMISSION_LABEL: Record<PermissionKind, string> = {
  screen: 'Enregistrement de l’écran',
  camera: 'Caméra',
  microphone: 'Micro',
}

const METER_BARS = 20

/** Écran 18 — lanceur de la barre des menus / zone de notification. */
export function Lanceur() {
  const api = window.sargo
  const rootRef = useRef<HTMLDivElement>(null)
  useFitWindow(rootRef)
  const recorder = useRecorder()
  const busy = recorder ? isBusyPhase(recorder.phase) : false

  const [setup, setSetup] = useState<RecordingSetup | null>(null)
  const [sources, setSources] = useState<CaptureSource[]>([])
  const [permissions, setPermissions] = useState<PermissionMap | null>(null)
  const [recent, setRecent] = useState<LocalRecording[]>([])
  const [focusTick, setFocusTick] = useState(0)

  // Rafraîchit sources, autorisations et récentes à chaque ouverture du lanceur.
  useEffect(() => {
    void api.setup.get().then((saved) => setSetup((cur) => cur ?? saved))
    const refresh = () => setFocusTick((n) => n + 1)
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [api])
  useEffect(() => {
    void api.sources.list().then(setSources)
    void api.permissions.get().then(setPermissions)
    void api.recordings.list().then((list) => setRecent(list.slice(0, 3)))
  }, [api, focusTick, recorder?.phase])

  const devices = useMediaDevices(permissions)
  const cameras = deviceOptions(devices, 'videoinput', 'Caméra')
  const mics = deviceOptions(devices, 'audioinput', 'Micro')

  const current = setup ?? DEFAULT_SETUP
  const missing = permissions ? missingPermissions(current, permissions) : []
  const micAllowed = permissions?.microphone === 'granted'
  const micId = current.micId ?? mics[0]?.value ?? null
  const { level } = useMicLevel(
    current.micId === 'none' ? 'none' : micId,
    current.noiseSuppression,
    micAllowed && !busy,
    METER_BARS,
  )

  const update = useCallback((patch: Partial<RecordingSetup>) => {
    setSetup((cur) => ({ ...(cur ?? DEFAULT_SETUP), ...patch }))
  }, [])

  const screenSources = sources.map((src) => ({ value: src.id, label: src.label }))
  const sourceValue =
    sources.find((src) => src.id === current.sourceId)?.id ??
    sources.find((src) => src.kind === 'screen')?.id ??
    null

  const start = () => {
    if (busy || missing.length > 0) return
    void api.recorder.start({
      ...current,
      sourceId: needsScreen(current.mode) ? sourceValue : null,
      cameraId: current.cameraId ?? cameras[0]?.value ?? null,
      micId: current.micId === 'none' ? 'none' : micId,
    })
  }

  const askPermission = async (kind: PermissionKind) => {
    const status = permissions?.[kind]
    if (status === 'denied' || status === 'restricted') await api.permissions.openSettings(kind)
    else await api.permissions.request(kind)
    setPermissions(await api.permissions.get())
  }

  const modeRefs = useRef<Array<HTMLButtonElement | null>>([])
  const modeIndex = MODES.findIndex((m) => m.value === current.mode)

  return (
    <div ref={rootRef} className={s.frame}>
      <div role="dialog" aria-label="Sargo Clip — nouvel enregistrement" className={s.panel}>
        <div className={s.header}>
          <span className={s.logo} aria-hidden="true" />
          <span className={s.brand}>Sargo Clip</span>
          <Button
            variant="ghost"
            size="sm"
            className={s.headerBtn}
            onClick={() => void api.window.openLibrary()}
          >
            Bibliothèque
          </Button>
        </div>

        <div className={s.body}>
          <div role="radiogroup" aria-label="Mode" className={s.modes}>
            {MODES.map((m, i) => (
              <button
                key={m.value}
                ref={(el) => {
                  modeRefs.current[i] = el
                }}
                type="button"
                role="radio"
                aria-checked={m.value === current.mode}
                tabIndex={i === modeIndex ? 0 : -1}
                className={s.mode}
                onClick={() => update({ mode: m.value })}
                onKeyDown={(e) => {
                  const next = nextIndexFromKey(e, i, MODES.length)
                  if (next === null) return
                  e.preventDefault()
                  update({ mode: MODES[next]!.value })
                  modeRefs.current[next]?.focus()
                }}
              >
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
                  <path d={m.d} />
                </svg>
                {m.label}
              </button>
            ))}
          </div>

          {missing.length > 0 && permissions && (
            <section className={s.perms} aria-labelledby="perms-title">
              <span id="perms-title" className={s.permsTitle}>
                Autorisations nécessaires
              </span>
              <p className={s.permsText}>
                Votre système demande votre accord avant que Sargo Clip puisse filmer. Rien n’est
                enregistré sans que vous cliquiez sur « Démarrer l’enregistrement ».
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
                <p className={s.permsText}>
                  Après avoir autorisé l’enregistrement de l’écran, quittez puis relancez Sargo
                  Clip.
                </p>
              )}
            </section>
          )}

          {needsScreen(current.mode) && (
            <Select
              label="Zone"
              icon={<IconMonitor />}
              value={sourceValue}
              options={screenSources}
              placeholder="Plein écran"
              onChange={(sourceId) => update({ sourceId })}
            />
          )}
          {needsCamera(current.mode) && (
            <Select
              label="Caméra"
              icon={<IconCamera />}
              value={current.cameraId ?? cameras[0]?.value ?? null}
              options={cameras}
              placeholder="Aucune caméra détectée"
              onChange={(cameraId) => update({ cameraId })}
            />
          )}
          <div className={s.micGroup}>
            <Select
              label="Micro"
              icon={<IconMic />}
              value={current.micId === 'none' ? 'none' : micId}
              options={[...mics, { value: 'none', label: 'Pas de micro' }]}
              placeholder="Aucun micro détecté"
              onChange={(value) => update({ micId: value })}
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
                <span key={i} className={cx(s.bar, i < level && (i > 15 ? s.barHot : s.barOn))} />
              ))}
            </span>
          </div>
          <label className={s.switchRow}>
            <span id="noise-label">Réduire le bruit de fond</span>
            <Switch
              labelledBy="noise-label"
              checked={current.noiseSuppression}
              onCheckedChange={(noiseSuppression) => update({ noiseSuppression })}
            />
          </label>

          {recorder?.phase === 'error' && recorder.error && (
            <div role="alert" className={s.alert}>
              {recorder.error}
            </div>
          )}

          <button
            type="button"
            className={s.start}
            onClick={start}
            disabled={busy || missing.length > 0 || setup === null}
          >
            <span className={s.startDot} aria-hidden="true" />
            {busy ? 'Enregistrement en cours' : 'Démarrer l’enregistrement'}
          </button>
          <div className={s.hints}>
            <span className={s.hint}>
              <KbdCombo keys={api.shortcuts.record.keys} />
              enregistrer
            </span>
            <button type="button" className={s.hintLink} onClick={() => void api.shot.take()}>
              Capture
              <KbdCombo keys={api.shortcuts.capture.keys} />
            </button>
          </div>
        </div>

        {recent.length > 0 && (
          <div className={s.recent}>
            <span className={s.eyebrow} id="recent-title">
              Récentes
            </span>
            <ul aria-labelledby="recent-title" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {recent.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    className={s.recentRow}
                    onClick={() =>
                      void (r.videoId
                        ? api.window.openRoute(`/video/${r.videoId}`)
                        : api.recordings.open(r.id))
                    }
                  >
                    <span className={s.thumb} aria-hidden="true" />
                    <span className={s.recentText}>
                      <span className={s.recentTitle}>{recordingTitle(r.createdAt)}</span>
                      <span className={cx(s.recentMeta, 'sc-num')}>
                        {timeAgo(r.createdAt)} · {formatDuration(r.durationMs)}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
