/**
 * Mises à jour (décision du 3 déc. 2026) : les installateurs sont publiés dans les GitHub
 * Releases du dépôt. Au démarrage, si l'utilisateur ne l'a pas désactivé dans les Réglages,
 * l'application vérifie la dernière version, la télécharge en arrière-plan et propose de
 * redémarrer pour l'installer. Aucune autre donnée n'est envoyée.
 */
import type { UpdateState } from '../shared/settings'

/** Sous-ensemble d'electron-updater utilisé (remplaçable dans les tests). */
export interface Updater {
  autoDownload: boolean
  autoInstallOnAppQuit: boolean
  on(event: 'checking-for-update', l: () => void): unknown
  on(event: 'update-available', l: (info: { version: string }) => void): unknown
  on(event: 'update-not-available', l: () => void): unknown
  on(event: 'download-progress', l: (p: { percent: number }) => void): unknown
  on(event: 'update-downloaded', l: (info: { version: string }) => void): unknown
  on(event: 'error', l: (err: Error) => void): unknown
  checkForUpdates(): Promise<unknown>
  quitAndInstall(): void
}

export class UpdateService {
  private current: UpdateState

  constructor(
    private readonly updater: Updater | null,
    private readonly broadcast: (s: UpdateState) => void,
    private readonly now: () => Date = () => new Date(),
  ) {
    this.current = updater ? { state: 'idle' } : { state: 'unsupported' }
    if (!updater) return
    updater.autoDownload = true
    updater.autoInstallOnAppQuit = true
    updater.on('checking-for-update', () => this.set({ state: 'checking' }))
    updater.on('update-not-available', () =>
      this.set({ state: 'none', checkedAt: this.now().toISOString() }),
    )
    updater.on('update-available', (info) =>
      this.set({ state: 'available', version: info.version }),
    )
    updater.on('download-progress', (p) => {
      const version = 'version' in this.current ? this.current.version : ''
      this.set({ state: 'downloading', version, ratio: Math.min(1, p.percent / 100) })
    })
    updater.on('update-downloaded', (info) => this.set({ state: 'ready', version: info.version }))
    updater.on('error', (err) => this.set({ state: 'error', message: friendly(err) }))
  }

  status(): UpdateState {
    return this.current
  }

  async check(): Promise<UpdateState> {
    if (!this.updater) return this.current
    if (this.current.state === 'downloading' || this.current.state === 'ready') return this.current
    try {
      await this.updater.checkForUpdates()
    } catch (err) {
      this.set({ state: 'error', message: friendly(err) })
    }
    return this.current
  }

  install() {
    if (this.current.state === 'ready') this.updater?.quitAndInstall()
  }

  private set(s: UpdateState) {
    this.current = s
    this.broadcast(s)
  }
}

function friendly(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err)
  if (/ENOTFOUND|ECONNREFUSED|ETIMEDOUT|net::ERR_/i.test(msg))
    return 'Impossible de joindre le serveur des mises à jour. Vérifiez la connexion.'
  return 'La recherche de mise à jour a échoué.'
}
