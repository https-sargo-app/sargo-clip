import { describe, expect, it, vi } from 'vitest'
import type { UpdateState } from '../shared/settings'
import { UpdateService, type Updater } from './updates'

class FakeUpdater implements Updater {
  autoDownload = false
  autoInstallOnAppQuit = false
  private handlers = new Map<string, (arg?: unknown) => void>()
  checkForUpdates = vi.fn(async () => undefined as unknown)
  quitAndInstall = vi.fn()
  on(event: string, l: (arg: never) => void) {
    this.handlers.set(event, l as (arg?: unknown) => void)
    return this
  }
  emit(event: string, arg?: unknown) {
    this.handlers.get(event)?.(arg)
  }
}

describe('UpdateService', () => {
  it('suit la recherche, le téléchargement puis propose le redémarrage', async () => {
    const up = new FakeUpdater()
    const seen: UpdateState[] = []
    const svc = new UpdateService(
      up,
      (s) => seen.push(s),
      () => new Date('2026-12-03T10:00:00Z'),
    )
    expect(up.autoDownload).toBe(true)
    up.checkForUpdates.mockImplementation(async () => {
      up.emit('checking-for-update')
      up.emit('update-available', { version: '1.2.0' })
      return undefined
    })
    await svc.check()
    up.emit('download-progress', { percent: 50 })
    expect(svc.status()).toEqual({ state: 'downloading', version: '1.2.0', ratio: 0.5 })
    svc.install()
    expect(up.quitAndInstall).not.toHaveBeenCalled()
    up.emit('update-downloaded', { version: '1.2.0' })
    // Une nouvelle recherche ne remplace pas une mise à jour prête.
    await svc.check()
    expect(up.checkForUpdates).toHaveBeenCalledTimes(1)
    svc.install()
    expect(up.quitAndInstall).toHaveBeenCalled()
    expect(seen.map((s) => s.state)).toEqual(['checking', 'available', 'downloading', 'ready'])
  })

  it('aucune version plus récente, erreurs réseau lisibles', async () => {
    const up = new FakeUpdater()
    const svc = new UpdateService(
      up,
      () => undefined,
      () => new Date('2026-12-03T10:00:00Z'),
    )
    up.emit('update-not-available')
    expect(svc.status()).toEqual({ state: 'none', checkedAt: '2026-12-03T10:00:00.000Z' })
    up.checkForUpdates.mockRejectedValueOnce(new Error('net::ERR_INTERNET_DISCONNECTED'))
    expect(await svc.check()).toEqual({
      state: 'error',
      message: 'Impossible de joindre le serveur des mises à jour. Vérifiez la connexion.',
    })
  })

  it('sans mise à jour automatique (développement, paquet Linux)', async () => {
    const svc = new UpdateService(null, () => undefined)
    expect(await svc.check()).toEqual({ state: 'unsupported' })
  })
})
