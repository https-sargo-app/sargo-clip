import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { MAC_UA, MAC_URL, RELEASES_URL, WINDOWS_URL, external, fakeGithub } from './landing-helpers'

/*
 * Landing page (web/landing), construite sans VITE_LEAD_ENDPOINT : téléchargement direct, sans
 * formulaire ni coordonnées demandées, depuis les GitHub Releases (décisions Q5 et du 3 déc. 2026).
 * Le formulaire (adresse d'envoi configurée) est testé dans landing-formulaire.spec.ts.
 */

const ORIGIN = 'http://127.0.0.1:5182/'

test.beforeEach(async ({ page }) => {
  await fakeGithub(page)
  await page.goto('/')
})

test('hero : titre, accroche et bouton de téléchargement', async ({ page }) => {
  const h1 = page.getByRole('heading', { level: 1 })
  await expect(h1).toHaveText('Expliquez une fois. Tout le monde comprend.')
  await expect(page.locator('.hero-lead')).toContainText(
    'Deux minutes de vidéo remplacent la réunion',
  )
  const cta = page.locator('.hero').getByRole('link', { name: 'Télécharger gratuitement' })
  await expect(cta).toHaveAttribute('href', '#telecharger')
  expect((await cta.boundingBox())?.height).toBe(56)
  await expect(
    page.getByText('Gratuit pour Windows et Mac · Sans compte · Vos vidéos restent chez vous'),
  ).toBeVisible()
  // Le grand visuel est décoratif : rien n'y est lu par les lecteurs d'écran.
  await expect(page.locator('.hero-visual')).toHaveAttribute('aria-hidden', 'true')
})

test('barre de navigation collée en haut, avec ses deux pastilles', async ({ page }) => {
  const header = page.locator('.site-header')
  expect((await header.boundingBox())?.height).toBe(72)
  await page.locator('#faq').scrollIntoViewIfNeeded()
  expect((await header.boundingBox())?.y).toBe(0)
  const nav = page.getByRole('navigation', { name: 'Navigation principale' })
  await expect(nav.getByRole('link', { name: 'Code source' })).toHaveAttribute(
    'href',
    'https://github.com/https-sargo-app/sargo-clip',
  )
  await expect(nav.getByRole('link', { name: 'Télécharger gratuitement' })).toHaveAttribute(
    'href',
    '#telecharger',
  )
})

test('visuels à l’échelle : réduits sur téléphone, sans déborder', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.reload()
  const fit = page.locator('.hero-fit')
  const scale = Number(await fit.evaluate((el) => getComputedStyle(el).getPropertyValue('--s')))
  expect(scale).toBeGreaterThan(0.3)
  expect(scale).toBeLessThan(0.4)
  const [box, inner] = await Promise.all([
    fit.boundingBox(),
    page.locator('.hero-visual').boundingBox(),
  ])
  expect(Math.round(inner?.width ?? 0)).toBe(Math.round(box?.width ?? -1))
  expect(Math.round(inner?.height ?? 0)).toBe(Math.round(box?.height ?? -1))
})

test('polices servies localement (Inter, Space Grotesk, JetBrains Mono)', async ({ page }) => {
  const requests = external(page, ORIGIN)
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
    page.getByRole('heading', { name: 'Pour tous ceux qui passent leur journée à expliquer' }),
  ).toBeVisible()
})

test('liens de téléchargement vers les GitHub Releases', async ({ page }) => {
  for (const link of await page.getByRole('link', { name: 'Toutes les versions' }).all()) {
    await expect(link).toHaveAttribute('href', RELEASES_URL)
  }
  // Un seul lien « Toutes les versions » dans la section Téléchargement.
  await expect(
    page.locator('#telecharger').getByRole('link', { name: 'Toutes les versions' }),
  ).toHaveCount(1)
  // Chromium sous Linux : système non reconnu, Windows choisi par défaut ; les deux restent proposés.
  await expect(page.getByRole('button', { name: /^Windows/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByRole('button', { name: /^Mac/ })).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByRole('link', { name: 'Télécharger pour Windows' })).toHaveAttribute(
    'href',
    WINDOWS_URL,
  )
  await expect(page.getByRole('link', { name: 'Télécharger pour Mac' })).toHaveAttribute(
    'href',
    MAC_URL,
  )
})

test('téléchargement direct : ni formulaire, ni coordonnées, ni envoi de données', async ({
  page,
}) => {
  const requests = external(page, ORIGIN)
  await expect(page.locator('#telecharger')).toContainText('Sans inscription.')
  await expect(page.locator('form')).toHaveCount(0)
  await expect(page.getByRole('textbox')).toHaveCount(0)
  await expect(page.getByRole('checkbox')).toHaveCount(0)
  await expect(page.getByText(/coordonnées/)).toHaveCount(0)

  await page.getByRole('button', { name: /^Mac/ }).click()
  await expect(page.getByRole('button', { name: /^Mac/ })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { name: 'Sargo Clip pour Mac' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Télécharger pour Windows' })).toHaveAttribute(
    'href',
    WINDOWS_URL,
  )
  const download = page.waitForRequest(MAC_URL)
  await page.getByRole('link', { name: 'Télécharger pour Mac' }).click()
  await download
  // Seule requête sortante : l'installateur. Ni POST, ni stockage local.
  expect(requests.map((r) => `${r.method()} ${r.url()}`)).toEqual([`GET ${MAC_URL}`])
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]),
  ).toEqual([0, 0, ''])
})

test.describe('visiteur sur Mac', () => {
  test.use({ userAgent: MAC_UA })
  test('le bouton Mac est mis en avant', async ({ page }) => {
    await expect(page.getByRole('button', { name: /^Mac/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('link', { name: 'Télécharger pour Mac' })).toHaveAttribute(
      'href',
      MAC_URL,
    )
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
  // Onglets verticaux : la flèche bas passe aussi au suivant.
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('tab', { name: 'Sous-titres' })).toBeFocused()
  await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'ecran-sub')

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
