import type { WebPreferences } from 'electron'

/**
 * Préférences de sécurité de toutes les fenêtres (CLAUDE.md) :
 * isolation du contexte, pas de Node dans le renderer, bac à sable Chromium.
 * Seul le ralentissement en arrière-plan peut être désactivé (fenêtre de capture cachée).
 */
export function secureWebPreferences(
  preload: string,
  extra: Pick<WebPreferences, 'backgroundThrottling'> = {},
): WebPreferences {
  return {
    ...extra,
    // Le vumètre du lanceur (AudioContext) doit fonctionner dès l'ouverture depuis la barre des menus.
    autoplayPolicy: 'no-user-gesture-required',
    preload,
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
    webSecurity: true,
    allowRunningInsecureContent: false,
  }
}
