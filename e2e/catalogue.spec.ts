import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Locator } from '@playwright/test'

/*
 * Vérifie que les composants rendus respectent les mesures des maquettes
 * (design/app/Main.dc.html, bloc <style>) et les tokens de design/tokens.json.
 */

const css = (l: Locator, prop: string) =>
  l.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop)
const box = async (l: Locator) => {
  const b = await l.boundingBox()
  if (!b) throw new Error('élément non affiché')
  return b
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Catalogue des composants' }),
  ).toBeVisible()
})

test('police Inter 400/500 chargée localement', async ({ page }) => {
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.fonts.check('500 14px Inter'))).toBe(true)
  expect(await page.evaluate(() => document.fonts.check('400 14px Inter'))).toBe(true)
})

test('Button : hauteurs 32/40/44, rayons 8/10/12/999, couleurs', async ({ page }) => {
  const sm = page.getByTestId('btn-sm')
  const md = page.getByTestId('btn-md')
  const lg = page.getByTestId('btn-lg')
  expect((await box(sm)).height).toBe(32)
  expect((await box(md)).height).toBe(40)
  expect((await box(lg)).height).toBe(44)
  expect(await css(sm, 'border-radius')).toBe('8px')
  expect(await css(md, 'border-radius')).toBe('10px')
  expect(await css(lg, 'border-radius')).toBe('12px')
  expect(await css(page.getByTestId('btn-pill'), 'border-radius')).toBe('999px')
  expect(await css(md, 'background-color')).toBe('rgb(10, 10, 10)')
  expect(await css(md, 'font-weight')).toBe('500')
  expect(await css(sm, 'font-size')).toBe('13px')
  expect(await css(lg, 'font-size')).toBe('15px')

  const record = page.getByRole('button', { name: 'Démarrer l’enregistrement' })
  expect(await css(record, 'background-color')).toBe('rgb(220, 38, 38)')
  await record.hover()
  await expect.poll(() => css(record, 'background-color')).toBe('rgb(200, 30, 30)')

  const icon = page.getByRole('button', { name: 'Ajouter', exact: true })
  const b = await box(icon)
  expect([b.width, b.height]).toEqual([40, 40])
})

test('Field : 40 px, rayon 10, bordure #E5E5E5, focus #0A0A0A', async ({ page }) => {
  const input = page.getByTestId('field-md')
  const shell = input.locator('..')
  expect((await box(shell)).height).toBe(40)
  expect(await css(shell, 'border-radius')).toBe('10px')
  expect(await css(shell, 'border-top-color')).toBe('rgb(229, 229, 229)')
  await input.focus()
  await expect.poll(() => css(shell, 'border-top-color')).toBe('rgb(10, 10, 10)')
  const email = page.getByLabel('E-mail professionnel')
  expect((await box(email.locator('..'))).height).toBe(44)
  await expect(email).toHaveAttribute('aria-invalid', 'true')
})

test('Tabs 44 px, Seg 32 px, Chip 32 px pilule, Switch 36×20', async ({ page }) => {
  const tab = page.getByRole('tab', { name: 'Vidéos' })
  expect((await box(tab)).height).toBe(44)
  expect(await css(tab, 'color')).toBe('rgb(10, 10, 10)')
  expect(await css(page.getByRole('tab', { name: 'Captures' }), 'color')).toBe('rgb(115, 115, 115)')

  const seg = page.getByRole('radio', { name: '1080p' })
  expect((await box(seg)).height).toBe(32)
  expect(await css(seg, 'background-color')).toBe('rgb(255, 255, 255)')
  expect(await css(page.getByRole('radiogroup', { name: 'Qualité' }), 'background-color')).toBe(
    'rgb(240, 240, 240)',
  )

  const chip = page.getByRole('button', { name: 'Toutes', pressed: true })
  expect((await box(chip)).height).toBe(32)
  expect(await css(chip, 'border-radius')).toBe('999px')
  expect(await css(chip, 'background-color')).toBe('rgb(10, 10, 10)')

  const sw = page.getByRole('switch', { name: 'Couper les silences' })
  const b = await box(sw)
  expect([b.width, b.height]).toEqual([36, 20])
  expect(await css(sw, 'background-color')).toBe('rgb(212, 212, 212)')
  await sw.click()
  await expect(sw).toHaveAttribute('aria-checked', 'true')
  await expect.poll(() => css(sw, 'background-color')).toBe('rgb(10, 10, 10)')
})

test('Card, Kbd, Badge, Pill, Avatar', async ({ page }) => {
  // Le second enfant de la section est la carte de démonstration (le premier est l'en-tête).
  const card = page.locator('[data-component="card"] > div').nth(1)
  expect(await css(card, 'border-radius')).toBe('12px')
  expect(await css(card, 'border-top-color')).toBe('rgb(234, 234, 234)')

  const kbd = page.locator('[data-component="kbd"] kbd kbd').first()
  expect((await box(kbd)).height).toBe(20)
  expect(await css(kbd, 'border-bottom-width')).toBe('2px')

  const badge = page.getByText('3:05')
  expect((await box(badge)).height).toBe(22)
  expect(await css(badge, 'background-color')).toBe('rgba(10, 10, 10, 0.82)')

  const pill = page.getByText('Prête', { exact: true })
  expect((await box(pill)).height).toBe(22)
  expect(await css(pill, 'color')).toBe('rgb(21, 128, 61)')

  const avatar = page.locator('[data-component="avatar"] [role="img"]').first()
  const b = await box(avatar)
  expect([b.width, b.height]).toEqual([20, 20])
  expect(await css(avatar, 'font-size')).toBe('9px')
})

test('Dialog : 440 px, rayon 16, focus piégé, Échap rend le focus', async ({ page }) => {
  const opener = page.getByRole('button', { name: 'Renommer la vidéo' })
  await opener.click()
  const dialog = page.getByRole('dialog', { name: 'Renommer la vidéo' })
  await expect(dialog).toBeVisible()
  expect((await box(dialog)).width).toBe(440)
  expect(await css(dialog, 'border-radius')).toBe('16px')
  await expect(dialog.getByRole('textbox', { name: 'Titre' })).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('textbox', { name: 'Titre' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(opener).toBeFocused()
})

test('Menu : 224 px, entrées de 36 px, clavier', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Actions pour « Démonstration du produit »' })
  await trigger.click()
  const menu = page.getByRole('menu')
  expect((await box(menu)).width).toBe(224)
  expect(await css(menu, 'border-radius')).toBe('12px')
  const first = menu.getByRole('menuitem', { name: 'Renommer' })
  expect((await box(first)).height).toBe(36)
  await expect(first).toBeFocused()
  await page.keyboard.press('End')
  await expect(menu.getByRole('menuitem', { name: 'Supprimer' })).toBeFocused()
  expect(await css(menu.getByRole('menuitem', { name: 'Supprimer' }), 'color')).toBe(
    'rgb(153, 27, 27)',
  )
  await page.keyboard.press('Enter')
  await expect(menu).toBeHidden()
  await expect(page.getByRole('status').filter({ hasText: 'Dernière action' })).toHaveText(
    'Dernière action : Supprimer',
  )
  await expect(trigger).toBeFocused()
})

test('Popover « Partager dans un espace »', async ({ page }) => {
  await page.getByRole('button', { name: 'Non partagée' }).click()
  const pop = page.getByRole('dialog', { name: 'Partager dans un espace' })
  expect((await box(pop)).width).toBe(272)
  await expect(pop.getByRole('textbox', { name: 'Rechercher un espace' })).toBeFocused()
  await pop.getByRole('button', { name: 'Partager' }).click()
  await expect(pop).toBeHidden()
})

test('Sidebar : 248 px, fond #F7F7F7, entrées de 36 px', async ({ page }) => {
  const aside = page.locator('[data-component="sidebar"] aside')
  expect((await box(aside)).width).toBe(248)
  expect(await css(aside, 'background-color')).toBe('rgb(247, 247, 247)')
  expect(await css(aside, 'border-right-color')).toBe('rgb(237, 237, 237)')
  const current = aside.getByRole('link', { name: 'Ma bibliothèque' })
  await expect(current).toHaveAttribute('aria-current', 'page')
  expect((await box(current)).height).toBe(36)
  expect(await css(current, 'background-color')).toBe('rgb(240, 240, 240)')
})

test('accessibilité : aucune violation axe (WCAG 2.1 A/AA), contrastes compris', async ({
  page,
}) => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(
    results.violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target).join(', ')}`),
  ).toEqual([])
})
