import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page, type Request } from '@playwright/test'

/*
 * Landing page (web/landing), construite sans VITE_LEAD_ENDPOINT :
 * le formulaire ne doit rien envoyer et le téléchargement part des GitHub Releases (décision Q5).
 */

const RELEASES_URL = 'https://github.com/https-sargo-app/sargo-clip/releases/latest'
const WINDOWS_URL = `${RELEASES_URL}/download/Sargo-Clip-Setup.exe`
const MAC_URL = `${RELEASES_URL}/download/Sargo-Clip.dmg`
const MAC_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'

/** Simule le téléchargement depuis GitHub : aucune requête ne sort de la machine de test. */
async function fakeGithub(page: Page) {
  await page.route('https://github.com/**', (route) =>
    route.fulfill({
      status: 200,
      headers: { 'content-disposition': 'attachment; filename="installateur"' },
      body: 'installateur',
    }),
  )
}

/** Requêtes vers autre chose que le site servi en local. */
function external(page: Page) {
  const list: Request[] = []
  page.on('request', (r) => {
    if (!r.url().startsWith('http://127.0.0.1:5182/')) list.push(r)
  })
  return list
}

async function fill(page: Page) {
  const form = page.locator('#formulaire')
  await form.getByLabel('Prénom').fill('Camille')
  await form.getByLabel('Nom', { exact: true }).fill('Test')
  await form.getByLabel('E-mail professionnel').fill('camille@exemple.fr')
  await form.getByLabel('Entreprise').fill('Exemple')
  await form.getByRole('checkbox').check()
}

test.beforeEach(async ({ page }) => {
  await fakeGithub(page)
  await page.goto('/')
})

test('hero : titre, accroche et bouton de téléchargement', async ({ page }) => {
  const h1 = page.getByRole('heading', { level: 1 })
  await expect(h1).toHaveText('Filmez.Partagez.Sous-titrez.')
  await expect(page.locator('.hero-lead')).toContainText("L'enregistreur vidéo qui capture")
  const cta = page.getByRole('link', { name: 'Cliquez ici pour télécharger le logiciel pour vous' })
  await expect(cta).toHaveAttribute('href', '#telecharger')
  expect((await cta.boundingBox())?.height).toBe(56)
  await expect(page.getByText('WINDOWS 10 / 11 · MACOS')).toBeVisible()
})

test('polices servies localement (Inter, Space Grotesk, JetBrains Mono)', async ({ page }) => {
  const requests = external(page)
  await page.reload()
  await page.evaluate(() => document.fonts.ready)
  const ok = await page.evaluate(() => [
    document.fonts.check('500 14px Inter'),
    document.fonts.check('700 96px "Space Grotesk"'),
    document.fonts.check('500 12px "JetBrains Mono"'),
  ])
  expect(ok).toEqual([true, true, true])
  expect(requests.map((r) => r.url())).toEqual([])
})

test('aucun concurrent nommé, ni dans le texte ni dans le code de la page', async ({ page }) => {
  const forbidden = /\b(loom|descript|rev|vimeo)\b/i
  for (const path of ['/', '/politique-de-confidentialite.html', '/mentions-legales.html']) {
    await page.goto(path)
    const text = (await page.locator('body').textContent()) ?? ''
    expect(text).not.toMatch(forbidden)
    expect(await page.content()).not.toMatch(forbidden)
  }
  await page.goto('/')
  await expect(
    page.getByRole('heading', { name: /Enregistrement, sous-titres et montage, sans abonnement/ }),
  ).toBeVisible()
})

test('liens de téléchargement vers les GitHub Releases', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Toutes les versions' })).toHaveAttribute(
    'href',
    RELEASES_URL,
  )
  // Chromium sous Linux : système non reconnu, Windows choisi par défaut ; les deux restent proposés.
  await expect(page.getByRole('button', { name: /^Windows/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('button', { name: /^Mac/ })).toHaveAttribute('aria-pressed', 'false')
  await fill(page)
  await page.getByRole('button', { name: 'Télécharger pour Windows' }).click()
  const done = page.locator('[data-done]')
  await expect(
    done.getByRole('link', { name: 'Télécharger Sargo Clip pour Windows' }),
  ).toHaveAttribute('href', WINDOWS_URL)
  await expect(done.getByRole('link', { name: 'Télécharger pour Mac' })).toHaveAttribute(
    'href',
    MAC_URL,
  )
  await expect(done.getByRole('link', { name: 'Toutes les versions' })).toHaveAttribute(
    'href',
    RELEASES_URL,
  )
})

test('formulaire vide : erreurs affichées et annoncées', async ({ page }) => {
  const requests = external(page)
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

test('formulaire valide : téléchargement Mac, sans aucun envoi de données', async ({ page }) => {
  const requests = external(page)
  await page.getByRole('button', { name: /^Mac/ }).click()
  await expect(page.getByRole('button', { name: /^Mac/ })).toHaveAttribute('aria-pressed', 'true')
  await fill(page)
  const download = page.waitForRequest(MAC_URL)
  await page.getByRole('button', { name: 'Télécharger pour Mac' }).click()
  await download
  await expect(
    page.getByRole('heading', { name: 'Merci Camille, à vous de filmer.' }),
  ).toBeFocused()
  await expect(page.getByText('TÉLÉCHARGEMENT PRÊT')).toBeVisible()
  // Seule requête sortante : l'installateur. Ni POST, ni stockage local.
  expect(requests.map((r) => `${r.method()} ${r.url()}`)).toEqual([`GET ${MAC_URL}`])
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]),
  ).toEqual([0, 0, ''])

  await page.getByRole('button', { name: 'Modifier mes informations' }).click()
  await expect(page.getByLabel('Prénom')).toHaveValue('Camille')
})

test.describe('visiteur sur Mac', () => {
  test.use({ userAgent: MAC_UA })
  test('le bouton Mac est mis en avant', async ({ page }) => {
    await expect(page.getByRole('button', { name: /^Mac/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('button', { name: 'Télécharger pour Mac' })).toBeVisible()
  })
})

test('onglets de l’interface et FAQ au clavier', async ({ page }) => {
  const tab = page.getByRole('tab', { name: 'Bibliothèque' })
  await tab.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Enregistreur' })).toBeFocused()
  await expect(page.getByRole('tab', { name: 'Enregistreur' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'ecran-rec')

  const q = page.getByRole('button', { name: 'Mes vidéos sont-elles envoyées en ligne ?' })
  await expect(q).toHaveAttribute('aria-expanded', 'false')
  await q.click()
  await expect(q).toHaveAttribute('aria-expanded', 'true')
  await expect(
    page.getByText('vos vidéos restent sur votre ordinateur, dans le dossier'),
  ).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Sargo Clip est-il vraiment gratuit ?' }),
  ).toHaveAttribute('aria-expanded', 'false')
})

test('pages légales accessibles depuis le pied de page', async ({ page }) => {
  await page.getByRole('link', { name: 'Mentions légales', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeVisible()
  await expect(page.getByText('À compléter par Sargo Digital')).toBeVisible()
  for (const h of ['Éditeur du site', 'Directeur de la publication', 'Hébergeur', 'Contact']) {
    await expect(page.getByRole('heading', { level: 2, name: h })).toBeVisible()
  }

  await page.goto('/')
  await page.getByRole('link', { name: 'Confidentialité', exact: true }).click()
  await expect(
    page.getByRole('heading', { level: 1, name: 'Politique de confidentialité' }),
  ).toBeVisible()
  const text = (await page.locator('main').textContent()) ?? ''
  expect(text).toContain("L'application Sargo Clip ne collecte aucune donnée.")
  expect(text).toContain('huggingface.co')
  expect(text).toContain('GitHub Releases')
  expect(text).toContain('Réglages')
})

test('aucun défilement horizontal à 360 px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  for (const path of ['/', '/politique-de-confidentialite.html', '/mentions-legales.html']) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const [scroll, client] = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ])
    expect(scroll, path).toBeLessThanOrEqual(client)
  }
})

test('accessibilité (axe) : landing et pages légales', async ({ page }) => {
  for (const path of ['/', '/politique-de-confidentialite.html', '/mentions-legales.html']) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(
      violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
      path,
    ).toEqual([])
  }
})

test('focus visible : contour 2 px #0A0A0A', async ({ page }) => {
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Aller au contenu' })
  await expect(skip).toBeFocused()
  const outline = await skip.evaluate((el) => {
    const s = getComputedStyle(el)
    return `${s.outlineWidth} ${s.outlineStyle} ${s.outlineColor}`
  })
  expect(outline).toBe('2px solid rgb(10, 10, 10)')
})
