import type { WebPreferences } from 'electron'

/**
 * Préférences de sécurité de toutes les fenêtres (CLAUDE.md) :
 * isolation du contexte, pas de Node dans le renderer, bac à sable Chromium.
 */
export function secureWebPreferences(preload: string): WebPreferences {
  return {
    preload,
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
    webSecurity: true,
    allowRunningInsecureContent: false,
  }
}
