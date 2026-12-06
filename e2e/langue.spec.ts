import { _electron as electron, expect, test } from '@playwright/test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

/*
 * Langue : l'application suit la langue demandée (ici l'anglais) dès le démarrage — textes,
 * attribut `lang` et sens d'écriture de la page.
 */

const appDir = resolve(__dirname, '../apps/desktop')

test('l’application démarre en anglais quand la langue est forcée', async () => {
  const dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  const app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_LOCALE: 'en',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
    },
  })
  try {
    await expect.poll(() => app.windows().some((p) => p.url().endsWith('#/lanceur'))).toBe(true)
    const bar = app.windows().find((p) => p.url().endsWith('#/lanceur'))!
    await expect(bar.getByRole('toolbar', { name: 'Recording bar' })).toBeVisible()
    await expect(bar.getByRole('button', { name: 'Record', exact: true })).toBeVisible()
    await expect(bar.locator('html')).toHaveAttribute('lang', 'en')
    await expect(bar.locator('html')).toHaveAttribute('dir', 'ltr')
  } finally {
    await app.close().catch(() => {})
    rmSync(dataDir, { recursive: true, force: true })
    rmSync(videosDir, { recursive: true, force: true })
  }
})
