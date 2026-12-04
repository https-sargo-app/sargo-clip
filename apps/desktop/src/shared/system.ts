/**
 * Fonctions qui dépendent du système (lot 5 de l'enregistreur) : son de l'ordinateur,
 * clics surlignés, icônes du bureau masquées. Proposées seulement là où elles existent.
 */

export interface SystemCapabilities {
  platform: string
  /** Son de l'ordinateur : Windows, macOS 13 et plus. */
  systemAudio: boolean
  /** Clics surlignés : écoute globale de la souris (uiohook). */
  clicks: boolean
  /** Icônes du bureau masquées : Windows et macOS. */
  desktopIcons: boolean
}

/** `release` : version du noyau (`os.release()`) ; Darwin 22 = macOS 13. */
export function systemCapabilities(platform: string, release: string): SystemCapabilities {
  const major = Number.parseInt(release, 10)
  if (platform === 'darwin') {
    return { platform, systemAudio: major >= 22, clicks: true, desktopIcons: true }
  }
  if (platform === 'win32') return { platform, systemAudio: true, clicks: true, desktopIcons: true }
  return { platform, systemAudio: false, clicks: true, desktopIcons: false }
}

/** Clic à surligner, en fractions de la zone filmée (même repère que la bulle). */
export interface ClickPoint {
  x: number
  y: number
}

/** Durée de l'onde d'un clic, en millisecondes. */
export const CLICK_MS = 600
/** Rayon maximal de l'onde, en fraction de la hauteur de la zone filmée. */
export const CLICK_RADIUS = 0.024

/** Onde d'un clic `age` ms après lui : rayon (fraction de la hauteur) et opacité ; null : finie. */
export function clickRipple(age: number): { radius: number; alpha: number } | null {
  if (age < 0 || age >= CLICK_MS) return null
  const p = age / CLICK_MS
  // Départ rapide, puis ralentissement (ease-out).
  const eased = 1 - (1 - p) * (1 - p)
  return { radius: CLICK_RADIUS * (0.35 + 0.65 * eased), alpha: 1 - p }
}
