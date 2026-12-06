import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

let app: ElectronApplication
let dataDir: string

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const args = [resolve(__dirname, '../apps/desktop')]
  // Sous Linux en conteneur (root), le bac à sable de Chromium ne peut pas démarrer.
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: { ...process.env, SARGO_USER_DATA: dataDir, SARGO_LOCALE: 'fr' },
  })
})

test.afterAll(async () => {
  await app?.close()
  rmSync(dataDir, { recursive: true, force: true })
})

async function windowFor(route: string): Promise<Page> {
  for (let i = 0; i < 150; i++) {
    const page = app.windows().find((p) => !p.isClosed() && p.url().endsWith(`#${route}`))
    if (page) return page
    await new Promise((r) => setTimeout(r, 100))
  }
  const diag = await windowDiagnostics(app)
  throw new Error(`Aucune fenêtre ${route}\n${JSON.stringify(diag, null, 1)}`)
}

test('au lancement : le lanceur (écran 18), puis la bibliothèque locale', async () => {
  const launcher = await windowFor('/lanceur')
  await expect(launcher).toHaveTitle('Sargo Clip')
  await expect(launcher.getByRole('toolbar', { name: 'Barre d’enregistrement' })).toBeVisible()
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await launcher.getByRole('button', { name: 'Bibliothèque' }).click()
  const main = await windowFor('/bibliotheque')
  await expect(main.getByRole('heading', { level: 1, name: 'Vidéos' })).toBeVisible()
})

test('isolation : pas de Node dans le renderer, IPC typé via preload', async () => {
  const win = await windowFor('/lanceur')
  const env = await win.evaluate(async () => ({
    require: typeof (window as unknown as { require?: unknown }).require,
    process: typeof (window as unknown as { process?: unknown }).process,
    info: await window.sargo.getAppInfo(),
  }))
  expect(env.require).toBe('undefined')
  expect(env.process).toBe('undefined')
  expect(env.info.name).toBe('Sargo Clip')
  expect(env.info.platform).toBe(process.platform)
})
