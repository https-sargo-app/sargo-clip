import { describe, expect, it } from 'vitest'
import { mediaErrorMessage, recordingTitle, timeAgo as timeAgoRaw } from './format'
import { deviceOptions } from './hooks/useMediaDevices'
import { levelToBars } from './hooks/useMicLevel'

describe('levelToBars', () => {
  it('échelle en décibels de -60 à 0', () => {
    expect(levelToBars(0, 20)).toBe(0)
    expect(levelToBars(0.001, 20)).toBe(0)
    expect(levelToBars(0.0316, 20)).toBe(10)
    expect(levelToBars(1, 20)).toBe(20)
    expect(levelToBars(4, 20)).toBe(20)
  })
})

describe('textes', () => {
  it('titre et ancienneté en français', () => {
    // Intl insère des espaces insécables fines : comparaison sur des espaces simples.
    const timeAgo = (iso: string, now: number) => timeAgoRaw(iso, now).replace(/\s/g, ' ')
    expect(recordingTitle('2026-12-02T17:42:00')).toBe('Enregistrement du 2 déc. à 17:42')
    const now = new Date('2026-12-02T18:00:00Z').getTime()
    expect(timeAgo('2026-12-02T17:59:30Z', now)).toBe('à l’instant')
    expect(timeAgo('2026-12-02T17:55:00Z', now)).toBe('il y a 5 min')
    expect(timeAgo('2026-12-02T16:00:00Z', now)).toBe('il y a 2 h')
    expect(timeAgo('2026-11-29T18:00:00Z', now)).toBe('il y a 3 j')
  })
  it('erreurs d’accès aux périphériques', () => {
    expect(mediaErrorMessage(new DOMException('', 'NotAllowedError'))).toMatch(/autorisations/)
    expect(mediaErrorMessage(new DOMException('', 'NotFoundError'))).toMatch(/introuvable/)
    expect(mediaErrorMessage(new Error('?'))).toBe('L’enregistrement n’a pas pu démarrer.')
  })
})

describe('deviceOptions', () => {
  it('écarte les pseudo-périphériques et nomme ceux sans libellé', () => {
    const d = (deviceId: string, kind: MediaDeviceKind, label = '') =>
      ({ deviceId, kind, label, groupId: '', toJSON: () => ({}) }) as MediaDeviceInfo
    expect(
      deviceOptions(
        [
          d('default', 'audioinput', 'Par défaut'),
          d('communications', 'audioinput', 'Communications'),
          d('a1', 'audioinput', 'Micro USB'),
          d('a2', 'audioinput'),
          d('v1', 'videoinput', 'Caméra'),
        ],
        'audioinput',
        'Micro',
      ),
    ).toEqual([
      { value: 'a1', label: 'Micro USB' },
      { value: 'a2', label: 'Micro 2' },
    ])
  })
})

describe('écrans 12 et 15', () => {
  it('regroupe l’historique par jour', async () => {
    const { dayLabel } = await import('./screens/historique/Historique')
    const now = new Date(2026, 11, 2, 18, 0)
    expect(dayLabel(new Date(2026, 11, 2, 9, 0).toISOString(), now)).toBe('Aujourd’hui')
    expect(dayLabel(new Date(2026, 11, 1, 23, 0).toISOString(), now)).toBe('Hier')
    expect(dayLabel(new Date(2026, 10, 28, 12, 0).toISOString(), now)).toBe('Samedi 28 novembre')
  })
  it('compte les jours avant effacement de la corbeille', async () => {
    const { daysLeft } = await import('./screens/archives/Archives')
    const now = Date.UTC(2026, 11, 30)
    expect(daysLeft(new Date(Date.UTC(2026, 11, 28)).toISOString(), now)).toBe(28)
    expect(daysLeft(new Date(Date.UTC(2026, 10, 1)).toISOString(), now)).toBe(0)
  })
})
