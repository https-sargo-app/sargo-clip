import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { spawn, type ChildProcess } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

/*
 * Critère de fin de l'étape 2 (docs/PLAN.md) : une vidéo enregistrée apparaît dans
 * la bibliothèque et se lit depuis le serveur. API réelle (PostgreSQL + S3), Electron réel.
 * Prérequis : services de server/compose.dev.yml (ou variables TEST_*) et `pnpm --filter @sargo/server build`.
 */

const root = resolve(__dirname, '..')
const appDir = join(root, 'apps/desktop')
const pg = createRequire(join(root, 'server/package.json'))('pg') as typeof import('pg')
const ADMIN_DB = process.env['TEST_DATABASE_URL'] ?? 'postgres://sargo:sargo@127.0.0.1:5433/sargo'
const S3 = process.env['TEST_S3_ENDPOINT'] ?? 'http://127.0.0.1:8333'
const S3_KEY = process.env['TEST_S3_ACCESS_KEY'] ?? 'sargo-dev'
const S3_SECRET = process.env['TEST_S3_SECRET_KEY'] ?? 'sargo-dev-secret'
let bucket = ''
const PORT = 3200 + Math.floor(Math.random() * 500)
const API = `http://127.0.0.1:${PORT}`

const logs: string[] = []
let server: ChildProcess
let app: ElectronApplication
let dbName: string
const dirs: string[] = []

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  const suffix = randomBytes(4).toString('hex')
  dbName = `sargo_e2e_${suffix}`
  const admin = new pg.Client({ connectionString: ADMIN_DB })
  await admin.connect()
  await admin.query(`CREATE DATABASE ${dbName}`)
  await admin.end()
  const dbUrl = new URL(ADMIN_DB)
  dbUrl.pathname = `/${dbName}`

  server = spawn(process.execPath, [join(root, 'server/dist/index.js')], {
    env: {
      ...process.env,
      PORT: String(PORT),
      HOST: '127.0.0.1',
      PUBLIC_URL: API,
      DATABASE_URL: dbUrl.toString(),
      S3_ENDPOINT: S3,
      S3_BUCKET: (bucket = `sargo-e2e-${suffix}`),
      S3_ACCESS_KEY: S3_KEY,
      S3_SECRET_KEY: S3_SECRET,
      MEDIA_SECRET: randomBytes(32).toString('hex'),
      LOG_LEVEL: 'warn',
    },
    stdio: ['ignore', 'inherit', 'inherit'],
  })
  await expect
    .poll(
      () =>
        fetch(`${API}/health`).then(
          (r) => r.status,
          () => 0,
        ),
      { timeout: 20_000 },
    )
    .toBe(200)

  const data = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const videos = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  dirs.push(data, videos)
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: data,
      SARGO_RECORDINGS_DIR: videos,
      SARGO_API_URL: API,
    },
  })
})

test.afterAll(async () => {
  await app?.close()
  server?.kill()
  // Compartiment jetable supprimé (sinon le stockage de test se remplit).
  const { Storage } = await import('../server/src/storage')
  await new Storage({
    endpoint: S3,
    region: 'us-east-1',
    bucket,
    accessKey: S3_KEY,
    secretKey: S3_SECRET,
  })
    .destroyBucket()
    .catch(() => undefined)
  const admin = new pg.Client({ connectionString: ADMIN_DB })
  await admin.connect()
  await admin.query(`DROP DATABASE IF EXISTS ${dbName} WITH (FORCE)`)
  await admin.end()
  for (const d of dirs) rmSync(d, { recursive: true, force: true })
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
  const urls = await Promise.all(
    app
      .windows()
      .map(
        async (p) => `${p.url()} [${(await p.textContent('body').catch(() => ''))?.slice(0, 80)}]`,
      ),
  )
  const diag = await windowDiagnostics(app)
  throw new Error(
    `Aucune fenêtre ${route} (ouvertes : ${urls.join(', ')})\n${logs.join('\n')}\n${JSON.stringify(diag, null, 1)}`,
  )
}

// Fenêtre principale : toute route hors lanceur et fenêtres d'enregistrement.
const mainWindow = () => windowFor(/#\/(?!lanceur|enregistreur)/)

test('création de compte (écran 14) puis bibliothèque vide', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Bibliothèque' }).click()
  const main = await windowFor('/connexion')
  await expect(main.getByRole('heading', { name: 'Connexion à Sargo Clip' })).toBeVisible()

  // Erreurs de saisie, puis mauvais mot de passe renvoyé par le serveur.
  await main.getByRole('button', { name: 'Se connecter' }).click()
  await expect(main.getByText('Saisissez une adresse e-mail valide.')).toBeVisible()
  await main.getByLabel('E-mail professionnel').fill('camille@exemple.fr')
  await main.getByLabel('Mot de passe').fill('inconnu')
  await main.getByRole('button', { name: 'Se connecter' }).click()
  await expect(
    main.getByRole('alert').filter({ hasText: 'E-mail ou mot de passe incorrect.' }),
  ).toBeVisible()

  await main.getByRole('button', { name: 'Créer un compte' }).click()
  await expect(main.getByRole('heading', { name: 'Créer votre compte' })).toBeVisible()
  await main.getByLabel('Prénom').fill('Camille')
  await main.getByLabel('Nom', { exact: true }).fill('Exemple')
  await main.getByLabel('Mot de passe').fill('court')
  await main.getByRole('button', { name: 'Créer mon compte' }).click()
  await expect(main.getByText('Au moins 8 caractères.')).toBeVisible()
  await main.getByLabel('Mot de passe').fill('motdepasse-solide')
  await main.getByRole('button', { name: 'Afficher' }).click()
  await expect(main.getByLabel('Mot de passe')).toHaveAttribute('type', 'text')
  await main.getByRole('button', { name: 'Créer mon compte' }).click()

  await expect(main.getByRole('heading', { level: 1, name: 'Vidéos' })).toBeVisible()
  await expect(main.getByText('Aucune vidéo pour l’instant')).toBeVisible()
  await expect(main.getByRole('button', { name: /Espace de Camille/ })).toBeVisible()
  await expect(main.getByRole('link', { name: 'Tout Espace de Camille' })).toBeVisible()
})

test('enregistrer → envoi → la vidéo apparaît et se lit depuis le serveur', async () => {
  const main = await mainWindow()
  await main.getByRole('button', { name: 'Enregistrer une vidéo' }).click()
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Démarrer l’enregistrement' }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  await controls.waitForTimeout(3000)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()

  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  await expect(ready.getByText('Dans votre bibliothèque.')).toBeVisible({ timeout: 30_000 })

  // La bibliothèque se met à jour d'elle-même, miniature comprise.
  const card = main.getByRole('link', { name: /^Enregistrement du / }).first()
  await expect(card).toBeVisible({ timeout: 15_000 })
  await expect(main.locator('img[src*="/media/thumbnails/"]')).toHaveCount(1)

  // « Ouvrir la vidéo » ouvre la page vidéo dans la fenêtre principale.
  await ready.getByRole('button', { name: 'Ouvrir la vidéo' }).click()
  await expect.poll(() => main.url()).toMatch(/#\/video\/[0-9a-f-]{36}$/)
  await expect(main.getByRole('heading', { level: 1, name: /^Enregistrement du / })).toBeVisible()

  const video = main.locator('video')
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState), { timeout: 15_000 })
    .toBeGreaterThan(0)
  const duration = await video.evaluate((v: HTMLVideoElement) => v.duration)
  expect(duration).toBeGreaterThan(2)
  expect(duration).toBeLessThan(5)
  expect(await video.getAttribute('src')).toMatch(new RegExp(`^${API}/media/videos/`))
  await main.getByRole('button', { name: 'Lire la vidéo' }).click()
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 10_000 })
    .toBeGreaterThan(0.5)
  await main.getByRole('button', { name: 'Pause' }).click()
  // Accès direct au milieu de la vidéo : requête partielle (Range) servie par l'API.
  await main.getByRole('button', { name: 'Avancer de 5 secondes' }).click()
  await expect(main.getByRole('button', { name: 'Vitesse de lecture : 1×' })).toBeVisible()
})

test('renommer, archiver, supprimer avec annulation', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Ouvrir la bibliothèque' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Vidéos' })).toBeVisible()

  const card = main.getByRole('link', { name: /^Enregistrement du / }).first()
  await card.hover()
  await main.getByRole('button', { name: /^Actions pour « / }).click()
  await main.getByRole('menuitem', { name: 'Renommer' }).click()
  const title = main.getByRole('dialog', { name: 'Renommer la vidéo' }).getByRole('textbox')
  await title.fill('Démonstration du produit')
  await main.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  await expect(main.getByRole('status').filter({ hasText: 'Vidéo renommée' })).toBeVisible()
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()

  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Archiver' }).click()
  await expect(main.getByText('Aucune vidéo pour l’instant')).toBeVisible()
  await main.getByRole('tab', { name: /Archives/ }).click()
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()
  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Désarchiver' }).click()
  await main.getByRole('tab', { name: /Vidéos/ }).click()

  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Supprimer' }).click()
  const confirm = main.getByRole('alertdialog', {
    name: 'Supprimer « Démonstration du produit » ?',
  })
  await confirm.getByRole('button', { name: 'Supprimer' }).click()
  await expect(main.getByText('Aucune vidéo pour l’instant')).toBeVisible()
  await main.getByRole('status').getByRole('button', { name: 'Annuler' }).click()
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()
})

test('accueil (écran 7) : fil et « Bien démarrer »', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Accueil', exact: true }).click()
  await expect(
    main.getByRole('heading', { name: 'Récemment dans Espace de Camille' }),
  ).toBeVisible()
  await expect(
    main.getByRole('link', { name: 'Démonstration du produit', exact: true }),
  ).toBeVisible()
  const check = main.getByRole('region', { name: 'Bien démarrer' })
  await expect(check.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')
})

test('espaces (écrans 17 et 11) : créer, partager une vidéo, ouvrir l’espace', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Parcourir les espaces' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Parcourir les espaces' })).toBeVisible()
  await expect(
    main
      .getByRole('article', { name: 'Tout Espace de Camille' })
      .getByRole('button', { name: 'Membre' }),
  ).toBeDisabled()

  await main.getByRole('button', { name: 'Créer un espace' }).click()
  const dialog = main.getByRole('dialog', { name: 'Créer un espace' })
  await dialog.getByLabel('Nom').fill('Équipe compta')
  await dialog.getByLabel('Description · facultatif').fill('Procédures comptables')
  await dialog.getByRole('radio', { name: /Fermé/ }).click()
  await dialog.getByRole('button', { name: 'Créer l’espace' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Équipe compta' })).toBeVisible()
  await expect(main.getByText('Procédures comptables')).toBeVisible()
  await expect(main.getByRole('link', { name: 'Équipe compta' })).toBeVisible() // barre latérale

  // Partage depuis la bibliothèque (popover « Partager dans un espace »).
  await main.getByRole('link', { name: 'Ma bibliothèque' }).click()
  await main.getByRole('button', { name: 'Non partagée' }).click()
  const pop = main.getByRole('dialog', { name: 'Partager dans un espace' })
  await pop.getByRole('radio', { name: /Équipe compta/ }).click()
  await pop.getByRole('button', { name: 'Partager' }).click()
  await expect(
    main.getByRole('status').filter({ hasText: 'Vidéo partagée dans « Équipe compta »' }),
  ).toBeVisible()
  await expect(main.getByRole('button', { name: 'Équipe compta' })).toBeVisible()

  await main.getByRole('link', { name: 'Équipe compta' }).click()
  await expect(main.getByRole('tab', { name: /Vidéos/ })).toContainText('1')
  await expect(main.getByRole('link', { name: 'Démonstration du produit' }).first()).toBeVisible()
  await main.getByRole('radio', { name: 'Liste' }).click()
  await expect(main.getByRole('table', { name: 'Vidéos' }).getByRole('row')).toHaveCount(2)
  await main.getByRole('tab', { name: /Membres/ }).click()
  await expect(main.getByRole('listitem').filter({ hasText: 'Camille Exemple' })).toBeVisible()
})

test('historique et « À regarder plus tard » (écran 12)', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Historique', exact: true }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Historique' })).toBeVisible()
  const today = main.getByRole('region', { name: 'Aujourd’hui' })
  await expect(today.getByRole('link', { name: 'Démonstration du produit' }).last()).toBeVisible()
  await expect(today.getByRole('link', { name: /Reprendre|Revoir/ })).toBeVisible()

  // « À regarder plus tard » depuis le menu de la page vidéo.
  await today.getByRole('link', { name: 'Démonstration du produit' }).last().click()
  await main.getByRole('button', { name: 'Plus d’actions' }).click()
  await main.getByRole('menuitem', { name: 'À regarder plus tard' }).click()
  await main.getByRole('link', { name: 'Ouvrir la bibliothèque' }).click()
  await main.getByRole('link', { name: 'À regarder plus tard' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'À regarder plus tard' })).toBeVisible()
  await expect(main.getByText('Pas encore vue')).toBeVisible()
  await main.getByRole('button', { name: 'Retirer « Démonstration du produit »' }).click()
  await expect(main.getByText('Rien à regarder pour l’instant')).toBeVisible()
})

test('corbeille (écran 15) : restaurer', async () => {
  const main = await mainWindow()
  await main.getByRole('link', { name: 'Ma bibliothèque' }).click()
  await main.getByRole('button', { name: 'Actions pour « Démonstration du produit »' }).click()
  await main.getByRole('menuitem', { name: 'Supprimer' }).click()
  await main.getByRole('alertdialog').getByRole('button', { name: 'Supprimer' }).click()
  await main.getByRole('link', { name: 'Corbeille' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Corbeille' })).toBeVisible()
  const row = main.getByRole('row').filter({ hasText: 'Démonstration du produit' })
  await expect(row).toContainText('Effacée dans 30 jours')
  await row.getByRole('button', { name: 'Restaurer' }).click()
  await expect(main.getByText('La corbeille est vide')).toBeVisible()
  await main.getByRole('tab', { name: /Archives/ }).click()
  await expect(main.getByText('Aucune vidéo archivée')).toBeVisible()
})

test('déconnexion', async () => {
  const main = await mainWindow()
  await main.getByRole('button', { name: /^Mon compte/ }).click()
  await main.getByRole('menuitem', { name: 'Se déconnecter' }).click()
  await expect(main.getByRole('heading', { name: 'Connexion à Sargo Clip' })).toBeVisible()
})
