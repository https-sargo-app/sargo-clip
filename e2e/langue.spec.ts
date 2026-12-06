import { _electron as electron, expect, test } from '@playwright/test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

/*
 * Langue : l'application suit la langue demandée (anglais, arabe) dès le démarrage — textes,
 * attribut `lang` et sens d'écriture de la page.
 */

const appDir = resolve(__dirname, '../apps/desktop')

async function launch(locale: string) {
  const dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  const app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_LOCALE: locale,
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
    },
  })
  await expect.poll(() => app.windows().some((p) => p.url().endsWith('#/lanceur'))).toBe(true)
  const bar = app.windows().find((p) => p.url().endsWith('#/lanceur'))!
  const close = async () => {
    await app.close().catch(() => {})
    rmSync(dataDir, { recursive: true, force: true })
    rmSync(videosDir, { recursive: true, force: true })
  }
  return { bar, close }
}

test('l’application démarre en anglais quand la langue est forcée', async () => {
  const { bar, close } = await launch('en')
  try {
    await expect(bar.getByRole('toolbar', { name: 'Recording bar' })).toBeVisible()
    await expect(bar.getByRole('button', { name: 'Record', exact: true })).toBeVisible()
    await expect(bar.locator('html')).toHaveAttribute('lang', 'en')
    await expect(bar.locator('html')).toHaveAttribute('dir', 'ltr')
  } finally {
    await close()
  }
})

test('arabe : page écrite de droite à gauche', async () => {
  const { bar, close } = await launch('ar')
  try {
    await expect(bar.getByRole('toolbar', { name: 'شريط التسجيل' })).toBeVisible()
    await expect(bar.locator('html')).toHaveAttribute('lang', 'ar')
    await expect(bar.locator('html')).toHaveAttribute('dir', 'rtl')
  } finally {
    await close()
  }
})
