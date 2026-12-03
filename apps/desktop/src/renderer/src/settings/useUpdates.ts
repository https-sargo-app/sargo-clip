import { useEffect } from 'react'
import { create } from 'zustand'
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
      return 'Aucune recherche de mise à jour depuis le démarrage.'
    case 'checking':
      return 'Recherche d’une nouvelle version…'
    case 'none':
      return 'Vous avez la dernière version.'
    case 'available':
      return `Version ${u.version} disponible, téléchargement…`
    case 'downloading':
      return `Téléchargement de la version ${u.version} : ${Math.round(u.ratio * 100)} %`
    case 'ready':
      return `La version ${u.version} est prête. Redémarrez pour l’installer.`
    case 'error':
      return u.message
    case 'unsupported':
      return 'Les mises à jour automatiques sont disponibles dans l’application installée. Les nouvelles versions se téléchargent depuis la page du projet.'
  }
}
