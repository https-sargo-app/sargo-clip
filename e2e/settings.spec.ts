import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

/*
 * Étape 5 — écran 9 Réglages (local) : les réglages enregistrés s'appliquent vraiment
 * (sans compte à rebours, qualité 720p, caméra inversée), stockage, modèle, À propos.
 */

const appDir = resolve(__dirname, '../apps/desktop')

let app: ElectronApplication
let dataDir: string
let videosDir: string
const logs: string[] = []

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
      SARGO_E2E_TRANSCRIPT: 'Bonjour à tous.',
    },
  })
  app.on('window', (page) => {
    page.on('pageerror', (e) => logs.push(`[${page.url().split('#')[1]}] ${e.message}`))
  })
})

test.afterAll(async () => {
  await app?.close()
  for (const d of [dataDir, videosDir]) rmSync(d, { recursive: true, force: true })
})

async function windowFor(route: string | RegExp, timeout = 15_000): Promise<Page> {
  const match = (url: string) =>
    typeof route === 'string' ? url.endsWith(`#${route}`) : route.test(url)
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    const page = app.windows().find((p) => !p.isClosed() && match(p.url()))
    if (page) return page
    await new Promise((r) => setTimeout(r, 100))
  }
  const diag = await windowDiagnostics(app)
  // Fichiers enregistrés et leur taille : un WebM vide ou tronqué fait échouer la conversion.
  const files = readdirSync(videosDir, { recursive: true, encoding: 'utf8' })
    .filter((f) => statSync(join(videosDir, f)).isFile())
    .map((f) => `${f} (${statSync(join(videosDir, f)).size} o)`)
  throw new Error(
    `Aucune fenêtre ${route}\n${logs.join('\n')}\nVidéos : ${files.join(', ') || 'aucune'}\n${JSON.stringify(diag, null, 1)}`,
  )
}

const savedSettings = () =>
  JSON.parse(readFileSync(join(dataDir, 'reglages.json'), 'utf8')) as Record<string, unknown>

test('réglages d’enregistrement : enregistrer, annuler', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await launcher.getByRole('button', { name: 'Bibliothèque' }).click()
  const main = await windowFor('/bibliotheque')
  await main.getByRole('link', { name: 'Réglages' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Réglages' })).toBeVisible()
  await main.getByRole('tab', { name: 'Enregistrement' }).click()
  await expect(main).toHaveURL(/#\/reglages\?onglet=enregistrement$/)

  const rec = main.getByRole('region', { name: 'Enregistrement' })
  const save = rec.getByRole('button', { name: 'Enregistrer' })
  await expect(save).toBeDisabled()
  const countdown = rec.getByRole('switch', { name: 'Compte à rebours' })
  await expect(countdown).toHaveAttribute('aria-checked', 'true')

  // « Annuler » remet les valeurs enregistrées.
  await countdown.click()
  await expect(save).toBeEnabled()
  await rec.getByRole('button', { name: 'Annuler' }).click()
  await expect(countdown).toHaveAttribute('aria-checked', 'true')
  await expect(save).toBeDisabled()

  await countdown.click()
  await rec.getByRole('switch', { name: 'Inverser la caméra' }).click()
  await rec.getByRole('radio', { name: '720p' }).click()
  await save.click()
  await expect(
    main.getByRole('status').filter({ hasText: 'Modifications enregistrées' }),
  ).toBeVisible()
  await expect(save).toBeDisabled()
  expect(savedSettings()).toMatchObject({ countdown: false, mirrorCamera: true, quality: '720' })

  // Les réglages sont relus au prochain affichage.
  await main.reload()
  await expect(
    main.getByRole('region', { name: 'Enregistrement' }).getByRole('radio', { name: '720p' }),
  ).toHaveAttribute('aria-checked', 'true')
})

test('enregistrement sans compte à rebours, en 720p, caméra inversée', async () => {
  const main = await windowFor(/#\/reglages/)
  await main.getByRole('button', { name: 'Enregistrer une vidéo' }).click()
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  // Pas de compte à rebours : les contrôles apparaissent directement.
  const controls = await windowFor('/enregistreur/controles')
  expect(app.windows().some((p) => !p.isClosed() && p.url().includes('compte-a-rebours'))).toBe(
    false,
  )
  const bubble = await windowFor('/enregistreur/bulle')
  // Le réglage « miroir » est repris dans les réglages de la bulle.
  await bubble.getByRole('button', { name: 'Réglages de la caméra' }).click()
  await expect(bubble.getByRole('switch', { name: 'Effet miroir' })).toHaveAttribute(
    'aria-checked',
    'true',
  )
  await controls.waitForTimeout(2000)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  await ready.getByRole('button', { name: 'Ouvrir la vidéo' }).click()
  const video = main.locator('video').first()
  await expect.poll(() => main.url()).toMatch(/#\/video\//)
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.videoHeight), { timeout: 15_000 })
    .toBeGreaterThan(0)
  expect(await video.evaluate((v: HTMLVideoElement) => v.videoHeight)).toBeLessThanOrEqual(720)
})

test('données, sous-titres et À propos', async () => {
  const main = await windowFor(/#\/video\//)
  await main.evaluate(() => {
    location.hash = '#/reglages?onglet=donnees'
  })
  const storage = main.getByRole('region', { name: 'Stockage' })
  await expect(storage.getByText(/utilisés · 1 vidéo$/)).toBeVisible()
  await expect(storage.getByText(videosDir)).toBeVisible()

  const ret = main.getByRole('region', { name: 'Conservation' })
  await ret.getByRole('radio', { name: '1 an' }).click()
  await ret.getByRole('button', { name: 'Enregistrer' }).click()
  await expect.poll(() => savedSettings()['archiveRetention']).toBe('12')

  await main.getByRole('tab', { name: 'Sous-titres' }).click()
  const cap = main.getByRole('region', { name: 'Sous-titres' })
  await cap.getByRole('button', { name: 'Anglais' }).click()
  await cap.getByRole('switch', { name: 'Générer automatiquement' }).click()
  await cap.getByRole('button', { name: 'Enregistrer' }).click()
  await expect
    .poll(() => savedSettings())
    .toMatchObject({ transcriptionLanguage: 'en', autoTranscribe: false })
  await expect(
    main.getByRole('region', { name: 'Modèle de transcription' }).getByText(/^Non installé/),
  ).toBeVisible()

  await main.getByRole('tab', { name: 'À propos' }).click()
  await expect(main.getByText(/^Version \d+\.\d+\.\d+/)).toBeVisible()
  const updates = main.getByRole('region', { name: 'Mises à jour' })
  await expect(updates.getByRole('status')).toContainText('application installée')
  await expect(main.getByRole('button', { name: 'Voir les licences' })).toBeVisible()
  expect(logs).toEqual([])
})
