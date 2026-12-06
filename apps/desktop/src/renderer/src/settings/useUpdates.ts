import { useEffect } from 'react'
import { create } from 'zustand'
import { t } from '../../../shared/i18n'
import type { UpdateState } from '../../../shared/settings'
import { api } from '../api'

const useUpdateStore = create<{ state: UpdateState }>(() => ({ state: { state: 'idle' } }))

let subscribed = false

/** État des mises à jour (GitHub Releases), diffusé par le processus principal. */
export function useUpdates(): UpdateState {
  useEffect(() => {
    if (subscribed || !window.sargo) return
    subscribed = true
    window.sargo.app.onUpdate((state) => useUpdateStore.setState({ state }))
    void api('updates.status')
      .then((state) => useUpdateStore.setState({ state }))
      .catch(() => undefined)
  }, [])
  return useUpdateStore((s) => s.state)
}

export async function checkForUpdates() {
  const state = await api('updates.check')
  useUpdateStore.setState({ state })
}

/** Texte d'état affiché dans « À propos ». */
export function updateLabel(u: UpdateState): string {
  switch (u.state) {
    case 'idle':
      return t('reglages.majEtatAucune')
    case 'checking':
      return t('reglages.majEtatRecherche')
    case 'none':
      return t('reglages.majEtatAJour')
    case 'available':
      return t('reglages.majEtatDisponible', { version: u.version })
    case 'downloading':
      return t('reglages.majEtatTelechargement', {
        version: u.version,
        percent: Math.round(u.ratio * 100),
      })
    case 'ready':
      return t('reglages.majEtatPrete', { version: u.version })
    case 'error':
      return u.message
    case 'unsupported':
      return t('reglages.majEtatNonPrisEnCharge')
  }
}
