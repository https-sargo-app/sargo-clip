import type { MeDto } from '@sargo/api'
import { create } from 'zustand'
import type { UploadState } from '../../shared/api-ops'
import { api } from './api'
import { refreshData } from './hooks/useAsync'

interface SessionStore {
  /** undefined : en cours de vérification ; null : déconnecté. */
  me: MeDto | null | undefined
  uploads: UploadState[]
}

/** Compte connecté et envois en cours, synchronisés avec le processus principal. */
export const useSession = create<SessionStore>(() => ({ me: undefined, uploads: [] }))

export const useMe = () => useSession((s) => s.me)
export const useWorkspace = () => useSession((s) => s.me?.workspaces[0] ?? null)
export const useUploads = () => useSession((s) => s.uploads)

let started = false
export function connectSession() {
  if (started || typeof window.sargo === 'undefined') return
  started = true
  window.sargo.auth.onChange((me) => useSession.setState({ me }))
  window.sargo.uploads.onChange((uploads) => {
    const before = useSession.getState().uploads
    useSession.setState({ uploads })
    // Une vidéo créée ou terminée sur le serveur : les listes se rafraîchissent.
    const changed = uploads.some((u) => {
      const prev = before.find((b) => b.recordingId === u.recordingId)
      return (u.videoId && !prev?.videoId) || (u.status === 'done' && prev?.status !== 'done')
    })
    if (changed) refreshData()
  })
  void api('me.get').then(
    (me) => useSession.setState({ me }),
    () => useSession.setState({ me: null }),
  )
  void window.sargo.uploads.list().then((uploads) => useSession.setState({ uploads }))
}
