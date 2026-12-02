import { _electron as electron, expect, test, type ElectronApplication } from '@playwright/test'
import { resolve } from 'node:path'

let app: ElectronApplication

test.beforeAll(async () => {
  const args = [resolve(__dirname, '../apps/desktop')]
  // Sous Linux en conteneur (root), le bac à sable de Chromium ne peut pas démarrer.
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({ args })
})

test.afterAll(async () => {
  await app?.close()
})

test('la fenêtre s’ouvre sur le catalogue', async () => {
  const win = await app.firstWindow()
  await expect(win).toHaveTitle('Sargo Clip')
  await expect(
    win.getByRole('heading', { level: 1, name: 'Catalogue des composants' }),
  ).toBeVisible()
  expect(win.url()).toMatch(/#\/catalogue$/)
})

test('isolation : pas de Node dans le renderer, IPC typé via preload', async () => {
  const win = await app.firstWindow()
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
