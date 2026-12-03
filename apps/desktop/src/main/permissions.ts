import { desktopCapturer, shell, systemPreferences } from 'electron'
import type { PermissionKind, PermissionMap, PermissionStatus } from '../shared/permissions'

const GRANTED: PermissionMap = { screen: 'granted', camera: 'granted', microphone: 'granted' }

function status(kind: PermissionKind): PermissionStatus {
  if (process.platform === 'darwin') return systemPreferences.getMediaAccessStatus(kind)
  if (process.platform === 'win32' && kind !== 'screen') {
    return systemPreferences.getMediaAccessStatus(kind)
  }
  return 'granted'
}

export function getPermissions(): PermissionMap {
  if (process.platform !== 'darwin' && process.platform !== 'win32') return GRANTED
  return { screen: status('screen'), camera: status('camera'), microphone: status('microphone') }
}

/**
 * Déclenche la demande système, après l'écran d'explication du lanceur.
 * macOS ne propose pas de demande pour l'écran : la première capture la déclenche.
 */
export async function requestPermission(kind: PermissionKind): Promise<PermissionStatus> {
  if (process.platform !== 'darwin') return status(kind)
  if (kind === 'screen') {
    await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: 1, height: 1 } })
    return status('screen')
  }
  await systemPreferences.askForMediaAccess(kind)
  return status(kind)
}

const SETTINGS_URL: Record<string, Partial<Record<PermissionKind, string>>> = {
  darwin: {
    screen: 'x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture',
    camera: 'x-apple.systempreferences:com.apple.preference.security?Privacy_Camera',
    microphone: 'x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone',
  },
  win32: {
    camera: 'ms-settings:privacy-webcam',
    microphone: 'ms-settings:privacy-microphone',
  },
}

export async function openPermissionSettings(kind: PermissionKind): Promise<void> {
  const url = SETTINGS_URL[process.platform]?.[kind]
  if (url) await shell.openExternal(url)
}
