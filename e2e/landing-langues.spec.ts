import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { fakeGithub } from './landing-helpers'

/*
 * Landing multilingue : une page par langue (web/landing/i18n/pages.ts), sélecteur de langue
 * dans le pied de page, renvoi de la page française vers la langue du navigateur, pages écrites
 * de droite à gauche.
 */

const LANGUES = 40

test.beforeEach(async ({ page }) => {
  await fakeGithub(page)
})

test('page française : liens hreflang et sélecteur avec toutes les langues', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(LANGUES + 1)
  await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://https-sargo-app.github.io/sargo-clip/',
  )
  const select = page.getByRole('combobox', { name: 'Langue' })
  await expect(select.locator('option')).toHaveCount(LANGUES)
  await expect(select).toHaveValue('./')
})

test('navigateur en anglais : la page française renvoie vers la page anglaise', async ({
  browser,
}) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()
  await fakeGithub(page)
  await page.goto('/')
  await expect(page).toHaveURL(/\/en\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('Dites-le en vidéo')
  // Ressources servies depuis la racine : styles et images chargés.
  const face = page.locator('.hv-face img')
  await face.scrollIntoViewIfNeeded()
  await expect.poll(() => face.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(320)
  await context.close()
})

test('choisir une langue : la page change et le choix est retenu', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()
  await fakeGithub(page)
  await page.goto('/en/')
  await page.locator('select[data-langues]').selectOption({ label: 'Français' })
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  // Choix mémorisé : plus de renvoi vers l'anglais.
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await page.locator('select[data-langues]').selectOption({ label: 'Deutsch' })
  await expect(page).toHaveURL(/\/de\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await context.close()
})

test('arabe : page de droite à gauche, textes du script traduits, accessible', async ({ page }) => {
  await page.goto('/ar/')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  const select = page.locator('select[data-langues]')
  await expect(select).toHaveValue('../ar/')
  const textes = JSON.parse((await page.locator('#textes').textContent()) ?? '{}') as Record<
    string,
    string
  >
  expect(textes['merci']).toContain('{prenom}')
  expect(textes['merci']).not.toContain('Merci')
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(
    violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([])
})
