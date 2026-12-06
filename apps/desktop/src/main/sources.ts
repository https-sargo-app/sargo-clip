import { t } from '../shared/i18n'
import type { CaptureSource } from '../shared/recorder'

/** Sous-ensemble d'`Electron.Display` utile ici. */
export interface DisplayInfo {
  id: number
  label?: string
  internal?: boolean
}

/** Sous-ensemble d'`Electron.DesktopCapturerSource`. */
export interface RawSource {
  id: string
  name: string
  display_id: string
}

/** « Écran intégré », sinon le nom fourni par le système, sinon « Écran 2 ». */
export function screenName(display: DisplayInfo | undefined, index: number): string {
  if (display?.internal) return t('principal.ecranIntegre')
  if (display?.label) return display.label
  return t('principal.ecranNumero', { n: index + 1 })
}

/**
 * Sources proposées dans « Zone » : chaque écran (« Plein écran · … »), puis les fenêtres
 * (« Fenêtre · … »), sauf celles de Sargo Clip.
 */
export function toCaptureSources(
  raw: readonly RawSource[],
  displays: readonly DisplayInfo[],
  ownWindowSourceIds: ReadonlySet<string>,
): CaptureSource[] {
  const screens = raw.filter((s) => s.id.startsWith('screen:'))
  const windows = raw.filter((s) => s.id.startsWith('window:') && !ownWindowSourceIds.has(s.id))
  return [
    ...screens.map((s, i): CaptureSource => {
      const displayIndex = displays.findIndex((d) => String(d.id) === s.display_id)
      const display = displayIndex >= 0 ? displays[displayIndex] : undefined
      const name = screenName(display, displayIndex >= 0 ? displayIndex : i)
      return {
        id: s.id,
        kind: 'screen',
        label: t('principal.sourcePleinEcran', { name }),
        name,
        displayId: display?.id ?? null,
      }
    }),
    ...windows
      .filter((s) => s.name.trim() !== '')
      .map((s): CaptureSource => ({
        id: s.id,
        kind: 'window',
        label: t('principal.sourceFenetre', { name: s.name }),
        name: s.name,
        displayId: null,
      })),
  ]
}
