import { useEffect } from 'react'
import { create } from 'zustand'
import type { LocaleSetting } from '../../../shared/i18n'
import { DEFAULT_SETTINGS, type AppSettings } from '../../../shared/settings'
import { api } from '../api'

interface SettingsState {
  settings: AppSettings
  loaded: boolean
  /**
   * Réglage de langue lu au premier chargement (celui de l'interface affichée) : la langue
   * choisie ensuite ne s'applique qu'au redémarrage.
   */
  startLanguage: LocaleSetting | null
}

const useSettingsStore = create<SettingsState>(() => ({
  settings: DEFAULT_SETTINGS,
  loaded: false,
  startLanguage: null,
}))

let subscribed = false

/** Réglages reçus du processus principal ; le premier chargement fixe `startLanguage`. */
function receive(settings: AppSettings) {
  useSettingsStore.setState((s) => ({
    settings,
    loaded: true,
    startLanguage: s.startLanguage ?? settings.language,
  }))
}

/** Réglages de l'application, tenus à jour quand une autre fenêtre les modifie. */
export function useSettings(): SettingsState {
  useEffect(() => {
    if (subscribed || !window.sargo) return
    subscribed = true
    window.sargo.app.onSettings(receive)
    void api('settings.get')
      .then(receive)
      .catch(() => undefined)
  }, [])
  return useSettingsStore()
}

/** Enregistre des réglages ; l'état local suit la réponse du processus principal. */
export async function saveSettings(patch: Partial<AppSettings>): Promise<AppSettings> {
  const settings = await api('settings.update', patch)
  useSettingsStore.setState({ settings, loaded: true })
  return settings
}
