import { create } from 'zustand'
import type { TranscriptionStatus } from '../../shared/transcript'
import { api } from './api'

interface MediaStore {
  status: TranscriptionStatus | null
  /** Rendu des montages en cours, par vidéo. */
  montage: Record<string, number>
}

/** Miroir de l'état de la transcription et des montages (processus principal). */
export const useMediaStore = create<MediaStore>(() => ({ status: null, montage: {} }))

let started = false
export function connectMediaStore() {
  if (started || typeof window.sargo === 'undefined') return
  started = true
  window.sargo.media.onTranscription((status) => useMediaStore.setState({ status }))
  window.sargo.media.onMontageProgress((id, ratio) =>
    useMediaStore.setState((s) => {
      const montage = { ...s.montage }
      if (ratio === null) delete montage[id]
      else montage[id] = ratio
      return { montage }
    }),
  )
  void api('transcription.status').then((status) => useMediaStore.setState({ status }))
}

export const useTranscriptionStatus = () => useMediaStore((s) => s.status)
export const useJob = (videoId: string) => useMediaStore((s) => s.status?.jobs[videoId] ?? null)
export const useModel = () => useMediaStore((s) => s.status?.model ?? null)
export const useMontageProgress = (videoId: string) =>
  useMediaStore((s) => (videoId in s.montage ? s.montage[videoId]! : null))
