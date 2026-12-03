import { useEffect } from 'react'
import { create } from 'zustand'
import { DEFAULT_SETTINGS, type AppSettings } from '../../../shared/settings'
import { api } from '../api'

interface SettingsState {
  settings: AppSettings
  loaded: boolean
}

const useSettingsStore = create<SettingsState>(() => ({
  settings: DEFAULT_SETTINGS,
  loaded: false,
}))

let subscribed = false

/** Réglages de l'application, tenus à jour quand une autre fenêtre les modifie. */
export function useSettings(): SettingsState {
  useEffect(() => {
    if (subscribed || !window.sargo) return
    subscribed = true
    window.sargo.app.onSettings((settings) => useSettingsStore.setState({ settings, loaded: true }))
    void api('settings.get')
      .then((settings) => useSettingsStore.setState({ settings, loaded: true }))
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
