import { create } from 'zustand'
import type { RecorderState } from '../../shared/recorder'

interface RecorderStore {
  state: RecorderState | null
}

/** Miroir de l'état d'enregistrement détenu par le processus principal. */
export const useRecorderStore = create<RecorderStore>(() => ({ state: null }))

export const useRecorder = () => useRecorderStore((s) => s.state)

let started = false
export function connectRecorderStore() {
  if (started || typeof window.sargo === 'undefined') return
  started = true
  window.sargo.recorder.onState((state) => useRecorderStore.setState({ state }))
  void window.sargo.recorder.getState().then((state) => useRecorderStore.setState({ state }))
}
