import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

/*
 * Étape 2 en local (décision du 2 déc. 2026 : aucun serveur) : une vidéo enregistrée
 * apparaît dans la bibliothèque et se lit depuis l'ordinateur ; dossiers, archives,
 * corbeille, historique, « À regarder plus tard », accueil, import.
 */

const appDir = resolve(__dirname, '../apps/desktop')
const ffmpeg: string = createRequire(join(appDir, 'package.json'))('ffmpeg-static')

let app: ElectronApplication
let dataDir: string
let videosDir: string
let inbox: string
let exportDir: string
let shareDir: string
const logs: string[] = []

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  inbox = mkdtempSync(join(tmpdir(), 'sargo-import-'))
  exportDir = mkdtempSync(join(tmpdir(), 'sargo-export-'))
  shareDir = mkdtempSync(join(tmpdir(), 'OneDrive-'))
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
      // Dialogues natifs remplacés par ces dossiers (mode test).
      SARGO_E2E_SAVE_DIR: exportDir,
      SARGO_E2E_SHARE_FOLDER: shareDir,
    },
  })
  app.on('window', (page) => {
    page.on('pageerror', (e) => logs.push(`[${page.url().split('#')[1]}] ${e.message}`))
  })
})

test.afterAll(async () => {
  await app?.close()
  for (const d of [dataDir, videosDir, inbox, exportDir, shareDir])
    rmSync(d, { recursive: true, force: true })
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
  throw new Error(`Aucune fenêtre ${route}\n${logs.join('\n')}\n${JSON.stringify(diag, null, 1)}`)
}

// Fenêtre principale : toute route hors lanceur et fenêtres d'enregistrement.
const mainWindow = () => windowFor(/#\/(?!lanceur|enregistreur)/)
const mp4Files = () => readdirSync(videosDir).filter((f) => f.endsWith('.mp4'))

test('premier lancement : bibliothèque vide et accueil', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await launcher.getByRole('button', { name: 'Bibliothèque' }).click()
  const main = await windowFor('/bibliotheque')
  await expect(main.getByRole('heading', { level: 1, name: 'Vidéos' })).toBeVisible()
  await expect(main.getByText('Aucune vidéo pour l’instant')).toBeVisible()
  await main.getByRole('link', { name: 'Accueil', exact: true }).click()
  await expect(
    main.getByRole('heading', { name: 'Enregistrez votre première vidéo' }),
  ).toBeVisible()
  await expect(
    main.getByRole('region', { name: 'Bien démarrer' }).getByRole('progressbar'),
  ).toHaveAttribute('aria-valuenow', '1')
})

test('enregistrer → la vidéo apparaît dans la bibliothèque et se lit localement', async () => {
  const main = await mainWindow()
  await main.getByRole('button', { name: 'Enregistrer une vidéo' }).first().click()
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  await controls.waitForTimeout(3000)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()

  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  expect(mp4Files()).toHaveLength(1)

  // La bibliothèque se met à jour d'elle-même, miniature comprise.
  await main.getByRole('link', { name: 'Ma bibliothèque' }).click()
  await expect(main.getByRole('link', { name: /^Enregistrement du / }).first()).toBeVisible()
  await expect(main.locator('img[src^="sargo-media://thumb/"]')).toHaveCount(1)
  await expect
    .poll(() =>
      main
        .locator('img[src^="sargo-media://thumb/"]')
        .evaluate((i: HTMLImageElement) => i.naturalWidth),
    )
    .toBe(640)

  // « Partager » ouvre la page vidéo avec le dialogue de partage (étape 3).
  await ready.getByRole('button', { name: 'Partager' }).click()
  await expect.poll(() => main.url()).toMatch(/#\/video\/[0-9a-f-]{36}\?partager=1$/)
  const dialog = main.getByRole('dialog', { name: 'Partager la vidéo' })
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Fermer' }).click()
  await expect(dialog).toBeHidden()
  const video = main.locator('video')
  expect(await video.getAttribute('src')).toMatch(/^sargo-media:\/\/video\//)
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState), { timeout: 15_000 })
    .toBeGreaterThan(0)
  const duration = await video.evaluate((v: HTMLVideoElement) => v.duration)
  expect(duration).toBeGreaterThan(2)
  expect(duration).toBeLessThan(5)
  await main.getByRole('button', { name: 'Lire la vidéo' }).click()
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 10_000 })
    .toBeGreaterThan(0.5)
  await main.getByRole('button', { name: 'Pause' }).click()
  // Accès direct à la fin : requête partielle (Range) servie par le protocole interne.
  await video.evaluate((v: HTMLVideoElement) => (v.currentTime = v.duration - 0.5))
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThan(1)
})

test('renommer, dossier, archiver, supprimer avec annulation', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Ouvrir la bibliothèque' }).click()
  await main.getByRole('button', { name: /^Actions pour « / }).click()
  await main.getByRole('menuitem', { name: 'Renommer' }).click()
  await main
    .getByRole('dialog', { name: 'Renommer la vidéo' })
    .getByRole('textbox')
    .fill('Démonstration du produit')
  await main.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()

  await main.getByRole('button', { name: 'Nouveau dossier' }).click()
  await main.getByLabel('Nom du dossier').fill('Démos')
  await main.getByRole('button', { name: 'Créer' }).click()
  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Déplacer vers…' }).click()
  await main.getByRole('radio', { name: 'Démos' }).click()
  await main.getByRole('button', { name: 'Déplacer', exact: true }).click()
  await expect(main.getByRole('status').filter({ hasText: 'Déplacé vers « Démos »' })).toBeVisible()
  await main.getByRole('link', { name: /Démos/ }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Démos' })).toBeVisible()
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()
  await main.getByRole('link', { name: 'Ma bibliothèque' }).first().click()

  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Archiver' }).click()
  await expect(main.getByText('Aucune vidéo pour l’instant')).toBeVisible()
  await main.getByRole('tab', { name: /Archives/ }).click()
  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Désarchiver' }).click()
  await main.getByRole('tab', { name: /Vidéos/ }).click()

  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Supprimer' }).click()
  await main.getByRole('alertdialog').getByRole('button', { name: 'Supprimer' }).click()
  await expect(main.getByText('Aucune vidéo pour l’instant')).toBeVisible()
  await main.getByRole('status').getByRole('button', { name: 'Annuler' }).click()
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()
})

test('partage local (étape 3) : 720p, export, copier, dossier de partage', async () => {
  const main = await mainWindow()
  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Partager…' }).click()
  const dialog = main.getByRole('dialog', { name: 'Partager la vidéo' })
  await expect(dialog.getByRole('radio', { name: /^Originale · [\d,]+ Mo$/ })).toHaveAttribute(
    'aria-checked',
    'true',
  )

  // Version 720p : vraie conversion, poids affiché une fois prête.
  await dialog.getByRole('radio', { name: /^Optimisée · 720p/ }).click()
  await expect(dialog.getByRole('radio', { name: /^Optimisée · 720p · [\d,]+ Mo$/ })).toBeVisible({
    timeout: 60_000,
  })

  await dialog.getByRole('button', { name: /^Exporter…/ }).click()
  await expect(main.getByRole('status').filter({ hasText: 'Vidéo exportée dans' })).toBeVisible()
  const exported = join(exportDir, 'Démonstration du produit (720p).mp4')
  expect(existsSync(exported)).toBe(true)
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', exported], { encoding: 'utf8' }).stderr
  expect(info).toMatch(/Video: h264.*\d+x720/)
  // Mention Sargo Digital : la vidéo partagée se termine par le carton de fin (fond encre).
  await expect(dialog.getByText('« Créé par Sargo Digital » est ajoutée')).toBeVisible()
  const corner = spawnSync(
    ffmpeg,
    [
      '-hide_banner',
      '-sseof',
      '-0.5',
      '-i',
      exported,
      '-frames:v',
      '1',
      '-vf',
      'crop=8:8:0:0,scale=1:1',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-',
    ],
    { encoding: 'buffer' },
  ).stdout
  expect(Math.max(...corner)).toBeLessThan(24)

  // Copier : la vidéo est placée dans le presse-papiers au format du système (Linux : liste d'URI).
  await dialog.getByRole('button', { name: /^Copier la vidéo/ }).click()
  await expect(main.getByRole('status').filter({ hasText: 'Vidéo copiée' })).toBeVisible()
  const copied = await app.evaluate(async ({ clipboard }) => {
    const [item] = await clipboard.read()
    if (!item?.types.includes('text/uri-list')) return null
    return (await item.getType('text/uri-list')).text()
  })
  expect(decodeURIComponent(copied ?? '')).toMatch(
    /^file:\/\/.*\/Démonstration du produit \(720p\)\.mp4\r?\n?$/,
  )

  // Dossier de partage (synchronisé) : choisi une fois, puis la vidéo y est copiée.
  await dialog.getByRole('button', { name: /^Choisir un dossier de partage…/ }).click()
  await expect(
    main.getByRole('status').filter({ hasText: 'copiez le lien depuis votre service' }),
  ).toBeVisible()
  expect(existsSync(join(shareDir, 'Démonstration du produit (720p).mp4'))).toBe(true)
  await expect(
    dialog.getByRole('button', { name: /^Envoyer vers mon dossier de partage/ }),
  ).toBeVisible()

  // Qualité originale : préparée à son tour (mention incrustée), exportée sous le nom de la vidéo.
  await dialog.getByRole('radio', { name: /^Originale/ }).click()
  await expect(dialog.getByRole('button', { name: /^Exporter…/ })).toBeEnabled({ timeout: 60_000 })
  await dialog.getByRole('button', { name: /^Exporter…/ }).click()
  await expect.poll(() => existsSync(join(exportDir, 'Démonstration du produit.mp4'))).toBe(true)
  await dialog.getByRole('button', { name: 'Fermer' }).click()
})

test('accueil, historique et « À regarder plus tard »', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Accueil', exact: true }).click()
  await expect(main.getByRole('heading', { name: 'Vos dernières vidéos' })).toBeVisible()
  // Toutes les étapes faites (enregistrée, rangée, revue) : « Bien démarrer » disparaît.
  await expect(main.getByRole('region', { name: 'Bien démarrer' })).toHaveCount(0)

  await main.getByRole('link', { name: 'Historique', exact: true }).click()
  const today = main.getByRole('region', { name: 'Aujourd’hui' })
  await expect(today.getByRole('link', { name: /Reprendre|Revoir/ })).toBeVisible()
  await today.getByRole('link', { name: 'Démonstration du produit' }).last().click()
  await main.getByRole('button', { name: 'Plus d’actions' }).click()
  await main.getByRole('menuitem', { name: 'À regarder plus tard' }).click()
  await main.getByRole('link', { name: 'Ouvrir la bibliothèque' }).click()
  await main.getByRole('link', { name: 'À regarder plus tard' }).click()
  await expect(main.getByText('Pas encore vue')).toBeVisible()
  await main.getByRole('button', { name: 'Retirer « Démonstration du produit »' }).click()
  await expect(main.getByText('Rien à regarder pour l’instant')).toBeVisible()
})

test('import d’un fichier .mov', async () => {
  const src = join(inbox, 'Démo client.mov')
  const gen = spawnSync(ffmpeg, [
    '-hide_banner',
    '-y',
    '-f',
    'lavfi',
    '-i',
    'testsrc=size=640x360:rate=25:duration=2',
    '-c:v',
    'libx264',
    '-pix_fmt',
    'yuv420p',
    src,
  ])
  expect(gen.status).toBe(0)
  const main = await mainWindow()
  const res = await main.evaluate(
    (path) => window.sargo.call('library.import', [path, '/tmp/notes.txt']),
    src,
  )
  expect(res).toEqual({ ok: true, data: { imported: 1, rejected: ['notes.txt'] } })
  await main.getByRole('link', { name: 'Ma bibliothèque' }).click()
  await expect(main.getByRole('link', { name: 'Démo client' }).first()).toBeVisible()
  expect(existsSync(join(videosDir, 'Démo client.mov'))).toBe(true)
})

test('corbeille (écran 15) : restaurer, supprimer définitivement', async () => {
  const main = await mainWindow()
  for (const title of ['Démonstration du produit', 'Démo client']) {
    await main.getByRole('button', { name: `Actions pour « ${title} »` }).click()
    await main.getByRole('menuitem', { name: 'Supprimer' }).click()
    await main.getByRole('alertdialog').getByRole('button', { name: 'Supprimer' }).click()
  }
  await main.getByRole('link', { name: 'Corbeille' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Corbeille' })).toBeVisible()
  const row = main.getByRole('row').filter({ hasText: 'Démonstration du produit' })
  await expect(row).toContainText('Effacée dans 30 jours')
  await row.getByRole('button', { name: 'Restaurer' }).click()

  const imported = main.getByRole('row').filter({ hasText: 'Démo client' })
  await imported.getByRole('button', { name: 'Supprimer' }).click()
  await main
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Supprimer définitivement' })
    .click()
  await expect(main.getByText('La corbeille est vide')).toBeVisible()
  expect(existsSync(join(videosDir, 'Démo client.mov'))).toBe(false)
  expect(mp4Files()).toHaveLength(1)
})
