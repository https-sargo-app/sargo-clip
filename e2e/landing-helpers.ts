import type { Page, Request } from '@playwright/test'

/* Utilitaires communs aux tests de la landing page (landing.spec.ts, landing-formulaire.spec.ts). */

export const RELEASES_URL = 'https://github.com/https-sargo-app/sargo-clip/releases/latest'
export const WINDOWS_URL = `${RELEASES_URL}/download/Sargo-Clip-Setup.exe`
export const MAC_URL = `${RELEASES_URL}/download/Sargo-Clip.dmg`
export const MAC_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'

/** Simule le téléchargement depuis GitHub : aucune requête ne sort de la machine de test. */
export async function fakeGithub(page: Page) {
  await page.route('https://github.com/**', (route) =>
    route.fulfill({
      status: 200,
      headers: { 'content-disposition': 'attachment; filename="installateur"' },
      body: 'installateur',
    }),
  )
}

/** Requêtes vers autre chose que le site servi en local. */
export function external(page: Page, origin: string) {
  const list: Request[] = []
  page.on('request', (r) => {
    if (!r.url().startsWith(origin)) list.push(r)
  })
  return list
}

export async function fill(page: Page) {
  const form = page.locator('#formulaire')
  await form.getByLabel('Prénom').fill('Camille')
  await form.getByLabel('Nom', { exact: true }).fill('Test')
  await form.getByLabel('E-mail professionnel').fill('camille@exemple.fr')
  await form.getByLabel('Entreprise').fill('Exemple')
  await form.getByRole('checkbox').check()
}
