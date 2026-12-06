/** Opérations de l'écran 9 (Réglages, À propos, mises à jour) exposées aux fenêtres. */
import { t } from '../shared/i18n'
import type { AppOperations } from '../shared/api-ops'
import { SOURCE_URL, type AppSettings } from '../shared/settings'
import { LibraryError, type Library } from './library'
import type { SettingsStore } from './stores'
import type { UpdateService } from './updates'

export interface AppApiDeps {
  settings: SettingsStore
  library: Pick<Library, 'storage' | 'videosDir'>
  updates: UpdateService
  version: string
  platform: string
  licensesDir: string | null
  openPath(path: string): Promise<unknown>
  openExternal(url: string): Promise<unknown>
  copyText(text: string): void
  relaunch(): void
}

export function appOperations(deps: AppApiDeps): {
  [K in keyof AppOperations]: (
    ...args: AppOperations[K]['args']
  ) => Promise<AppOperations[K]['result']>
} {
  const { settings, library, updates } = deps
  return {
    'settings.get': () => settings.get(),
    'settings.update': (patch: Partial<AppSettings>) => settings.update(patch),
    'app.about': async () => ({
      version: deps.version,
      platform: deps.platform,
      videosDir: library.videosDir,
      licensesDir: deps.licensesDir,
      sourceUrl: SOURCE_URL,
    }),
    'app.storage': () => library.storage(),
    'app.openVideosFolder': async () => {
      await deps.openPath(library.videosDir)
    },
    'app.openLicenses': async () => {
      if (deps.licensesDir) await deps.openPath(deps.licensesDir)
    },
    'app.openSource': async () => {
      await deps.openExternal(SOURCE_URL)
    },
    'app.copyText': async (text) => {
      if (typeof text !== 'string' || text.length > 100_000)
        throw new LibraryError(400, 'bad_request', t('principal.texteInvalide'))
      deps.copyText(text)
    },
    'app.relaunch': async () => deps.relaunch(),
    'updates.status': async () => updates.status(),
    'updates.check': () => updates.check(),
    'updates.install': async () => updates.install(),
  }
}
