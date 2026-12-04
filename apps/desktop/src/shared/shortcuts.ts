import { RECORDING_MODES, type RecordingMode } from './recorder'
/** Raccourcis globaux (CAHIER_DES_CHARGES.md §3) — configurables à l'étape 5 (écran 9). */
export type Platform = 'darwin' | 'win32' | 'linux' | string

export interface Shortcut {
  /** Accélérateur Electron. */
  accelerator: string
  /** Touches affichées (composant KbdCombo). */
  keys: string[]
}

export function captureShortcut(platform: Platform): Shortcut {
  return platform === 'darwin'
    ? { accelerator: 'Alt+Shift+S', keys: ['⌥', '⇧', 'S'] }
    : { accelerator: 'Ctrl+Shift+S', keys: ['Ctrl', '⇧', 'S'] }
}

export function recordShortcut(platform: Platform): Shortcut {
  return platform === 'darwin'
    ? { accelerator: 'Alt+Shift+R', keys: ['⌥', '⇧', 'R'] }
    : { accelerator: 'Ctrl+Shift+R', keys: ['Ctrl', '⇧', 'R'] }
}

/** ⌥⇧M (Ctrl+Maj+M hors macOS) : ajouter un repère, pendant l'enregistrement seulement. */
export function markerShortcut(platform: Platform): Shortcut {
  return platform === 'darwin'
    ? { accelerator: 'Alt+Shift+M', keys: ['⌥', '⇧', 'M'] }
    : { accelerator: 'Ctrl+Shift+M', keys: ['Ctrl', '⇧', 'M'] }
}

/** ⌥⇧1 à ⌥⇧4 (Ctrl+Maj+1 à 4 hors macOS) : ouvrir la barre de lancement sur un mode. */
export function modeShortcuts(
  platform: Platform,
): ReadonlyArray<Shortcut & { mode: RecordingMode }> {
  const mac = platform === 'darwin'
  return RECORDING_MODES.map((mode, i) => ({
    mode,
    accelerator: `${mac ? 'Alt' : 'Ctrl'}+Shift+${i + 1}`,
    keys: [mac ? '⌥' : 'Ctrl', '⇧', String(i + 1)],
  }))
}
