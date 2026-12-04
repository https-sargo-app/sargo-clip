import { needsCamera, needsScreen, type RecordingSetup } from './recorder'

/** Autorisations système nécessaires à l'enregistrement (macOS surtout). */
export type PermissionKind = 'screen' | 'camera' | 'microphone'
export type PermissionStatus = 'granted' | 'denied' | 'restricted' | 'not-determined' | 'unknown'

export type PermissionMap = Record<PermissionKind, PermissionStatus>

/** Autorisations requises par un réglage d'enregistrement. */
export function requiredPermissions(
  setup: Pick<RecordingSetup, 'mode' | 'camera' | 'micId'>,
): PermissionKind[] {
  const kinds: PermissionKind[] = []
  if (needsScreen(setup)) kinds.push('screen')
  if (needsCamera(setup)) kinds.push('camera')
  if (setup.micId !== 'none') kinds.push('microphone')
  return kinds
}

/** Autorisations encore manquantes (tout statut autre que « granted »). */
export function missingPermissions(
  setup: Pick<RecordingSetup, 'mode' | 'camera' | 'micId'>,
  status: PermissionMap,
): PermissionKind[] {
  return requiredPermissions(setup).filter((k) => status[k] !== 'granted')
}
