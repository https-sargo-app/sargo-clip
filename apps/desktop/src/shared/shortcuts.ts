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
