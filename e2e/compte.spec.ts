import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { generateKeyPairSync, sign } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

/*
 * Compte demandé après deux vidéos (décision du 7 déc. 2026) : la troisième ouverture de la
 * barre de lancement mène à l'écran du compte ; le code reçu par e-mail active l'application,
 * et la preuve gardée dans le profil vaut aux lancements suivants. Le service de sargo.app est
 * remplacé ici par un faux serveur local qui signe avec une clé tirée pour le test.
 */

const appDir = resolve(__dirname, '../apps/desktop')
const INSTALLATION = 'e2e-installation-0001'
const CODE = '482913'

const { publicKey, privateKey } = generateKeyPairSync('ed25519')
const clePublique = publicKey.export({ type: 'spki', format: 'der' }).toString('base64')

let app: ElectronApplication | undefined
let serveur: Server
let origine: string
let dataDir: string
let videosDir: string
const demandes: { chemin: string; corps: Record<string, unknown> }[] = []

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  serveur = createServer((req, res) => {
    let brut = ''
    req.on('data', (c: Buffer) => (brut += c.toString('utf8')))
    req.on('end', () => {
      const corps = JSON.parse(brut || '{}') as Record<string, unknown>
      demandes.push({ chemin: req.url ?? '', corps })
      const repondre = (statut: number, json: unknown) => {
        res.writeHead(statut, { 'content-type': 'application/json' })
        res.end(JSON.stringify(json))
      }
      if (req.url === '/api/clip/inscription') return repondre(200, { ok: true, expire_dans: 600 })
      if (req.url === '/api/clip/verification') {
        if (corps['code'] !== CODE)
          return repondre(400, { erreur: 'code_faux', message: 'Code incorrect.' })
        const charge = Buffer.from(
          JSON.stringify({
            v: 1,
            compte: 'compte-e2e',
            email: corps['email'],
            installation: corps['installation'],
            emis_le: new Date().toISOString(),
          }),
        )
        const preuve = `${charge.toString('base64url')}.${sign(null, charge, privateKey).toString('base64url')}`
        return repondre(200, { ok: true, preuve })
      }
      repondre(404, { erreur: 'inconnu' })
    })
  })
  await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', r))
  origine = `http://127.0.0.1:${(serveur.address() as AddressInfo).port}`
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  // Deux vidéos déjà enregistrées sur cette installation : la suivante demande le compte.
  writeFileSync(
    join(dataDir, 'compte.json'),
    JSON.stringify({
      installation: INSTALLATION,
      enregistrements: 2,
      preuve: null,
      enAttente: null,
    }),
  )
})

test.afterEach(async () => {
  await app?.close()
  app = undefined
})

test.afterAll(async () => {
  await new Promise((r) => serveur.close(r))
  for (const d of [dataDir, videosDir]) rmSync(d, { recursive: true, force: true })
})

async function lancer(avecCompte: boolean, data = dataDir, videos = videosDir) {
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: data,
      SARGO_RECORDINGS_DIR: videos,
      ...(avecCompte ? { SARGO_E2E_COMPTES_URL: origine, SARGO_E2E_COMPTES_CLE: clePublique } : {}),
    },
  })
}

async function windowFor(route: string | RegExp, timeout = 15_000): Promise<Page> {
  const match = (url: string) =>
    typeof route === 'string' ? url.endsWith(`#${route}`) : route.test(url)
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    const page = app?.windows().find((p) => !p.isClosed() && match(p.url()))
    if (page) return page
    await new Promise((r) => setTimeout(r, 100))
  }
  const diag = app ? await windowDiagnostics(app) : []
  throw new Error(`Aucune fenêtre ${route}\n${JSON.stringify(diag, null, 1)}`)
}

const fichierCompte = () =>
  JSON.parse(readFileSync(join(dataDir, 'compte.json'), 'utf8')) as {
    installation: string
    enregistrements: number
    preuve: string | null
    enAttente: string | null
    demande: {
      email: string
      nom: string
      profil: string
      entreprise: string
      consentement: boolean
    } | null
  }

test('sans adresse de service, aucun compte n’est demandé', async () => {
  await lancer(false)
  await windowFor('/lanceur')
  expect(app?.windows().some((p) => p.url().endsWith('#/activation'))).toBe(false)
})

test('après deux vidéos : le compte, le code, puis la barre de lancement', async () => {
  await lancer(true)
  const page = await windowFor('/activation')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Créez votre compte en une minute' }),
  ).toBeVisible()
  expect(app?.windows().some((p) => p.url().endsWith('#/lanceur'))).toBe(false)

  // La saisie est contrôlée avant tout envoi.
  await page.getByLabel('Adresse e-mail').fill('camille@exemple')
  await page.getByRole('button', { name: 'Recevoir mon code' }).click()
  await expect(page.getByRole('alert')).toHaveText('Adresse e-mail invalide.')
  expect(demandes).toHaveLength(0)

  await page.getByLabel('Adresse e-mail').fill('Camille@Exemple.fr')
  await page.getByLabel('Nom').fill('Camille Durand')
  await page.getByLabel('Entreprise', { exact: true }).fill('Atelier Durand')
  await page.getByRole('button', { name: 'Recevoir mon code' }).click()

  await expect(page.getByRole('heading', { level: 1, name: 'Saisissez votre code' })).toBeVisible()
  await expect(page.getByText('camille@exemple.fr')).toBeVisible()
  expect(demandes).toHaveLength(1)
  expect(demandes[0]?.chemin).toBe('/api/clip/inscription')
  expect(demandes[0]?.corps).toMatchObject({
    email: 'camille@exemple.fr',
    nom: 'Camille Durand',
    profil: 'entreprise',
    entreprise: 'Atelier Durand',
    consentement: false,
    langue: 'fr',
    installation: INSTALLATION,
  })

  await page.getByLabel('Code').fill('000000')
  await page.getByRole('button', { name: 'Activer mon compte' }).click()
  await expect(page.getByRole('alert')).toHaveText('Code incorrect.')
  expect(fichierCompte().preuve).toBeNull()

  await page.getByLabel('Code').fill(CODE)
  await page.getByRole('button', { name: 'Activer mon compte' }).click()
  // L'enregistrement demandé reprend : la barre de lancement s'ouvre.
  await windowFor('/lanceur')
  await expect(page).toHaveURL(/#\/bibliotheque$/)
  const compte = fichierCompte()
  expect(compte.preuve).toMatch(/^[\w-]+\.[\w-]+$/)
  expect(compte.enAttente).toBeNull()
})

test('au lancement suivant, la preuve gardée suffit', async () => {
  const avant = demandes.length
  await lancer(true)
  await windowFor('/lanceur')
  expect(app?.windows().some((p) => p.url().endsWith('#/activation'))).toBe(false)
  expect(demandes).toHaveLength(avant)
})

test('une preuve faite pour une autre installation ne vaut rien', async () => {
  writeFileSync(
    join(dataDir, 'compte.json'),
    JSON.stringify({ ...fichierCompte(), installation: 'e2e-installation-0002' }),
  )
  await lancer(true)
  await windowFor('/activation')
})

test('après une relance, « Renvoyer le code » reste disponible', async () => {
  writeFileSync(
    join(dataDir, 'compte.json'),
    JSON.stringify({
      installation: INSTALLATION,
      enregistrements: 2,
      preuve: null,
      enAttente: 'camille@exemple.fr',
      demande: {
        email: 'camille@exemple.fr',
        nom: 'Camille Durand',
        profil: 'entreprise',
        entreprise: 'Atelier Durand',
        consentement: false,
      },
    }),
  )
  const avant = demandes.length
  await lancer(true)
  const page = await windowFor('/activation')
  await expect(page.getByRole('heading', { level: 1, name: 'Saisissez votre code' })).toBeVisible()
  await expect(page.getByText('camille@exemple.fr')).toBeVisible()
  const renvoyer = page.getByRole('button', { name: 'Renvoyer le code' })
  await expect(renvoyer).toBeVisible()
  await renvoyer.click()
  await expect(page.getByRole('status')).toContainText('Code envoyé')
  expect(demandes.length).toBe(avant + 1)
  expect(demandes.at(-1)?.chemin).toBe('/api/clip/inscription')
  expect(demandes.at(-1)?.corps).toMatchObject({
    email: 'camille@exemple.fr',
    nom: 'Camille Durand',
    installation: INSTALLATION,
  })
})

test('installation neuve : deux vraies vidéos, puis le compte à la troisième', async () => {
  test.setTimeout(180_000)
  const data = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const videos = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  try {
    await lancer(true, data, videos)
    const launcher = await windowFor('/lanceur')
    for (const numero of [1, 2]) {
      await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
      const controls = await windowFor('/enregistreur/controles', 30_000)
      await controls.waitForTimeout(2000)
      await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
      const ready = await windowFor('/enregistreur/pret')
      await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
        timeout: 60_000,
      })
      const compte = JSON.parse(readFileSync(join(data, 'compte.json'), 'utf8')) as {
        enregistrements: number
      }
      expect(compte.enregistrements).toBe(numero)
      await ready.getByRole('button', { name: 'Ouvrir la vidéo' }).click()
      // Nouvelle demande d'enregistrement, comme depuis le bouton « Enregistrer une vidéo ».
      const page = await windowFor(/#\/video\//)
      await page.evaluate(() =>
        (
          window as unknown as { sargo: { window: { openLauncher(): Promise<void> } } }
        ).sargo.window.openLauncher(),
      )
      if (numero === 1) await expect(launcher).toHaveURL(/#\/lanceur$/)
    }
    // Troisième demande : l'écran du compte, et plus de barre de lancement visible.
    const activation = await windowFor('/activation')
    await expect(
      activation.getByRole('heading', { level: 1, name: 'Créez votre compte en une minute' }),
    ).toBeVisible()
    if (process.env['SARGO_E2E_CAPTURES']) {
      await activation.screenshot({ path: join(process.env['SARGO_E2E_CAPTURES'], 'compte.png') })
    }
    // Les vidéos déjà enregistrées restent consultables.
    await activation.getByRole('button', { name: 'Bibliothèque' }).click()
    await expect(activation).toHaveURL(/#\/bibliotheque$/)
  } finally {
    await app?.close()
    app = undefined
    for (const d of [data, videos]) rmSync(d, { recursive: true, force: true })
  }
})
