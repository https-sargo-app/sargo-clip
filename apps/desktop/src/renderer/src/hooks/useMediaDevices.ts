import { useEffect, useState } from 'react'
import { t } from '../../../shared/i18n'

export interface DeviceOption {
  value: string
  label: string
}

/** Pseudo-périphériques de Chromium, doublons des vrais. */
const PSEUDO = new Set(['default', 'communications'])

export function deviceOptions(
  devices: readonly MediaDeviceInfo[],
  kind: MediaDeviceKind,
  fallback: string,
): DeviceOption[] {
  return devices
    .filter((d) => d.kind === kind && d.deviceId && !PSEUDO.has(d.deviceId))
    .map((d, i) => ({
      value: d.deviceId,
      label: d.label || t('coquille.peripheriqueNumerote', { nom: fallback, numero: i + 1 }),
    }))
}

/** Caméras et micros, mis à jour quand un périphérique est branché ou retiré. */
export function useMediaDevices(refreshKey: unknown = null): MediaDeviceInfo[] {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([])
  useEffect(() => {
    let alive = true
    const load = () =>
      void navigator.mediaDevices
        .enumerateDevices()
        .then((list) => alive && setDevices(list))
        .catch(() => alive && setDevices([]))
    load()
    navigator.mediaDevices.addEventListener('devicechange', load)
    return () => {
      alive = false
      navigator.mediaDevices.removeEventListener('devicechange', load)
    }
  }, [refreshKey])
  return devices
}
