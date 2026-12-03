import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Request } from '@playwright/test'
import { MAC_URL, RELEASES_URL, WINDOWS_URL, external, fakeGithub, fill } from './landing-helpers'

/*
 * Landing page construite AVEC une adresse d'envoi (VITE_LEAD_ENDPOINT) : le formulaire avant
 * téléchargement réapparaît (décision Q6, outil à choisir). L'adresse est fictive et interceptée.
 */

const ORIGIN = 'http://127.0.0.1:5184/'
const ENDPOINT = 'https://leads.exemple.test/inscription'

/** Simule l'outil qui reçoit les coordonnées (CORS compris) et garde les envois reçus. */
async function fakeEndpoint(page: import('@playwright/test').Page) {
  const posts: unknown[] = []
  await page.route(ENDPOINT, async (route) => {
    const cors = {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'POST',
      'access-control-allow-headers': 'content-type',
    }
    if (route.request().method() === 'POST') posts.push(route.request().postDataJSON())
    await route.fulfill({ status: 204, headers: cors })
  })
  return posts
}

test.beforeEach(async ({ page }) => {
  await fakeGithub(page)
  await page.goto('/')
})

test('formulaire présent, avec le consentement et le lien vers la politique', async ({ page }) => {
  await expect(page.locator('#telecharger')).toContainText('Contre vos coordonnées.')
  await expect(page.locator('#formulaire')).toBeVisible()
  await expect(page.getByRole('checkbox')).toBeVisible()
  await expect(page.locator('#formulaire').getByRole('link')).toHaveAttribute(
    'href',
    './politique-de-confidentialite.html',
  )
  await expect(page.locator('[data-direct]')).toHaveCount(0)
})

test('formulaire vide : erreurs affichées et annoncées', async ({ page }) => {
  const requests = external(page, ORIGIN)
  await page.getByRole('button', { name: 'Télécharger pour Windows' }).click()
  await expect(page.getByRole('alert')).toHaveText(
    '5 champs sont à corriger avant le téléchargement.',
  )
  const prenom = page.getByLabel('Prénom')
  await expect(prenom).toBeFocused()
  await expect(prenom).toHaveAttribute('aria-invalid', 'true')
  await expect(prenom).toHaveAccessibleDescription('Indiquez votre prénom.')
  await expect(page.getByText('Indiquez votre nom.')).toBeVisible()
  await expect(page.getByText('Indiquez votre e-mail professionnel.')).toBeVisible()
  await expect(page.getByText('Indiquez le nom de votre entreprise.')).toBeVisible()
  await expect(page.getByText('Cochez cette case pour continuer.')).toBeVisible()

  await page.getByLabel('E-mail professionnel').fill('pas-une-adresse')
  await page.getByRole('button', { name: 'Télécharger pour Windows' }).click()
  await expect(page.getByText('Cette adresse e-mail n’est pas valide.')).toBeVisible()

  // Une erreur disparaît dès que le champ est corrigé.
  await prenom.fill('Camille')
  await expect(prenom).not.toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('Indiquez votre prénom.')).toBeHidden()
  await expect(page.locator('[data-done]')).toBeHidden()
  expect(requests).toEqual([])
})

test('formulaire valide : coordonnées envoyées, puis téléchargement Mac', async ({ page }) => {
  const posts = await fakeEndpoint(page)
  const requests: Request[] = external(page, ORIGIN)
  await page.getByRole('button', { name: /^Mac/ }).click()
  await fill(page)
  const download = page.waitForRequest(MAC_URL)
  await page.getByRole('button', { name: 'Télécharger pour Mac' }).click()
  await download
  expect(posts).toEqual([
    {
      prenom: 'Camille',
      nom: 'Test',
      email: 'camille@exemple.fr',
      entreprise: 'Exemple',
      telephone: '',
      consentement: true,
      systeme: 'mac',
    },
  ])
  expect(
    requests.filter((r) => r.method() !== 'OPTIONS').map((r) => `${r.method()} ${r.url()}`),
  ).toEqual([`POST ${ENDPOINT}`, `GET ${MAC_URL}`])
  await expect(
    page.getByRole('heading', { name: 'Merci Camille, à vous de filmer.' }),
  ).toBeFocused()
  const done = page.locator('[data-done]')
  await expect(done.getByRole('link', { name: 'Télécharger Sargo Clip pour Mac' })).toHaveAttribute(
    'href',
    MAC_URL,
  )
  await expect(done.getByRole('link', { name: 'Télécharger pour Windows' })).toHaveAttribute(
    'href',
    WINDOWS_URL,
  )
  await expect(done.getByRole('link', { name: 'Toutes les versions' })).toHaveAttribute(
    'href',
    RELEASES_URL,
  )

  await page.getByRole('button', { name: 'Modifier mes informations' }).click()
  await expect(page.getByLabel('Prénom')).toHaveValue('Camille')
})

test('outil injoignable : le téléchargement démarre quand même', async ({ page }) => {
  await page.route(ENDPOINT, (route) => route.abort())
  await fill(page)
  const download = page.waitForRequest(WINDOWS_URL)
  await page.getByRole('button', { name: 'Télécharger pour Windows' }).click()
  await download
  await expect(page.getByText('TÉLÉCHARGEMENT PRÊT')).toBeVisible()
})

test('accessibilité (axe) : variante avec formulaire', async ({ page }) => {
  await page.evaluate(() => document.fonts.ready)
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations.map((v) => v.id)).toEqual([])
})
