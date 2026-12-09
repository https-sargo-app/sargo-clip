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

test('hero : titre, accroche et boutons de téléchargement et du code source', async ({ page }) => {
  const h1 = page.getByRole('heading', { level: 1 })
  await expect(h1).toHaveText('Dites-le en vidéo')
  await expect(page.locator('.hero-lead')).toContainText(
    'Sargo Clip est le moyen simple de vous faire comprendre',
  )
  const cta = page.locator('.hero').getByRole('link', { name: 'Télécharger', exact: true })
  await expect(cta).toHaveAttribute('href', '#telecharger')
  expect((await cta.boundingBox())?.height).toBe(56)
  const source = page.locator('.hero').getByRole('link', { name: 'Voir le code source' })
  await expect(source).toHaveAttribute('href', 'https://github.com/https-sargo-app/sargo-clip')
  expect((await source.boundingBox())?.height).toBe(56)
  await expect(page.locator('.hero-meta')).toHaveText('Pour Windows et Mac')
  // Le trait rouge sous « vidéo » est décoratif.
  await expect(page.locator('.scribble-line')).toHaveAttribute('aria-hidden', 'true')
  // Le grand visuel est décoratif : rien n'y est lu par les lecteurs d'écran.
  await expect(page.locator('.hero-visual')).toHaveAttribute('aria-hidden', 'true')
  // Photo de la bulle caméra servie par le site lui-même (pas d'appel à une banque d'images).
  const face = page.locator('.hv-face img')
  await face.scrollIntoViewIfNeeded()
  await expect(face).toHaveAttribute('src', /^\.\/assets\/visage-1-[\w-]+\.webp$/)
  await expect.poll(() => face.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(320)
})

test('barre de navigation collée en haut', async ({ page }) => {
  const header = page.locator('.site-header')
  expect((await header.boundingBox())?.height).toBe(80)
  await page.locator('#vie-privee').scrollIntoViewIfNeeded()
  expect((await header.boundingBox())?.y).toBe(0)
  const nav = page.getByRole('navigation', { name: 'Navigation principale' })
  for (const [name, href] of [
    ['Comment ça marche', '#comment'],
    ['Fonctionnalités', '#fonctionnalites'],
    ['Pour qui ?', '#usages'],
    ['Confidentialité', '#vie-privee'],
  ] as const) {
    await expect(nav.getByRole('link', { name })).toHaveAttribute('href', href)
    await expect(page.locator(href)).toHaveCount(1)
  }
  await expect(nav.getByRole('link', { name: 'Code source' })).toHaveAttribute(
    'href',
    'https://github.com/https-sargo-app/sargo-clip',
  )
  await expect(nav.getByRole('link', { name: 'Télécharger', exact: true })).toHaveAttribute(
    'href',
    '#telecharger',
  )
})

test('visuels à l’échelle : réduits sur téléphone, sans déborder', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.reload()
  const fit = page.locator('.hero-fit')
  const scale = Number(await fit.evaluate((el) => getComputedStyle(el).getPropertyValue('--s')))
  const [box, inner] = await Promise.all([
    fit.boundingBox(),
    page.locator('.hero-visual').boundingBox(),
  ])
  // Dessiné à 1 072 px de large, réduit à la largeur de la colonne.
  expect(scale).toBeCloseTo((box?.width ?? 0) / 1072, 2)
  expect(scale).toBeLessThan(0.4)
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
    page.getByRole('heading', { name: 'La vidéo, pour toutes les équipes' }),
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
  await expect(page.locator('#telecharger')).toContainText(
    'Deux vidéos sans rien remplir, puis un compte en une minute',
  )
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

test('onglets de l’interface au clavier', async ({ page }) => {
  const title = page.locator('[data-screen-title]')
  const rec = page.getByRole('tab', { name: /^Enregistrement rapide/ })
  await expect(rec).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'ecran-rec')
  await expect(title).toContainText('Enregistreur')
  // La description n'est affichée que sous l'onglet choisi.
  await expect(page.getByText('Votre écran, une fenêtre ou la caméra seule')).toBeVisible()
  await rec.focus()
  await page.keyboard.press('ArrowRight')
  const sub = page.getByRole('tab', { name: /^Sous-titres automatiques/ })
  await expect(sub).toBeFocused()
  await expect(sub).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'ecran-sub')
  await expect(page.getByText('Votre écran, une fenêtre ou la caméra seule')).toBeHidden()
  // Onglets verticaux : la flèche bas passe aussi au suivant.
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('tab', { name: /^Tout se retrouve/ })).toBeFocused()
  await expect(page.getByRole('tabpanel')).toHaveAttribute('id', 'ecran-lib')
})

test('sections : rangées, vie privée, cas d’usage et fonctionnalités', async ({ page }) => {
  const more = page.locator('#fonctionnalites')
  await expect(more.getByRole('heading', { level: 2 })).toHaveText(
    "Bien plus qu'un enregistreur d'écran",
  )
  await expect(more.getByRole('heading', { level: 3 })).toHaveText([
    'Montez sans logiciel de montage',
    'Partagez là où vous travaillez',
    'Retrouvez chaque mot',
  ])
  // Les visuels des rangées sont décoratifs.
  for (const v of await more.locator('.fit-inner').all()) {
    await expect(v).toHaveAttribute('aria-hidden', 'true')
  }
  const privacy = page.locator('#vie-privee')
  await expect(privacy.getByRole('heading', { level: 2 })).toHaveText(
    'Vos vidéos restent sur votre ordinateur',
  )
  await expect(privacy).toContainText('Deux vidéos sans rien remplir, puis un compte en une minute')
  await expect(privacy.getByRole('link', { name: 'Voir le code source' })).toHaveAttribute(
    'href',
    'https://github.com/https-sargo-app/sargo-clip',
  )
  await expect(page.locator('#usages .use')).toHaveCount(4)
  await expect(page.locator('.feat-list li')).toHaveCount(10)
  const comment = page.locator('#comment')
  await expect(comment.getByRole('heading', { level: 2 })).toHaveText('Comment ça marche')
  await expect(comment.locator('.howto-step')).toHaveCount(3)
  await expect(page.locator('#qui-sommes-nous')).toContainText(
    'Sargo Clip est créé par Sargo Digital, qui aide les petites et moyennes entreprises',
  )
  const questions = page.locator('#questions')
  await expect(questions.getByRole('heading', { level: 2 })).toHaveText('Questions et réponses')
  await expect(questions.locator('.qa')).toHaveCount(4)
})

test('pages légales accessibles depuis le pied de page', async ({ page }) => {
  await page.getByRole('link', { name: 'Mentions légales', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeVisible()
  await expect(page.getByText('À compléter par Sargo Digital')).toBeVisible()
  for (const h of ['Éditeur du site', 'Directeur de la publication', 'Hébergeur', 'Contact']) {
    await expect(page.getByRole('heading', { level: 2, name: h })).toBeVisible()
  }

  await page.goto('/')
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Confidentialité', exact: true })
    .click()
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
