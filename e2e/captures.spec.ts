import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

/*
 * Étape 5 — écran 13 : capture d'une zone de l'écran, annotations (flèche, cadre, numéro,
 * texte, flou), annulation, export PNG, copie, onglet « Captures d'écran », suppression.
 */

const appDir = resolve(__dirname, '../apps/desktop')

let app: ElectronApplication
let dataDir: string
let capturesDir: string
let exportDir: string
const logs: string[] = []

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  capturesDir = mkdtempSync(join(tmpdir(), 'sargo-images-'))
  exportDir = mkdtempSync(join(tmpdir(), 'sargo-export-'))
  const args = [appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: dataDir,
      SARGO_CAPTURES_DIR: capturesDir,
      SARGO_E2E_SAVE_DIR: exportDir,
    },
  })
  app.on('window', (page) => {
    page.on('pageerror', (e) => logs.push(`[${page.url().split('#')[1]}] ${e.message}`))
  })
})

test.afterAll(async () => {
  await app?.close()
  for (const d of [dataDir, capturesDir, exportDir]) rmSync(d, { recursive: true, force: true })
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

/** Largeur et hauteur lues dans l'en-tête d'un fichier PNG. */
const pngSize = (file: string) => {
  const b = readFileSync(file)
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
}

async function drag(page: Page, from: [number, number], to: [number, number]) {
  const box = (await page.locator('svg[data-tool]').boundingBox())!
  await page.mouse.move(box.x + from[0], box.y + from[1])
  await page.mouse.down()
  await page.mouse.move(box.x + (from[0] + to[0]) / 2, box.y + (from[1] + to[1]) / 2)
  await page.mouse.move(box.x + to[0], box.y + to[1])
  await page.mouse.up()
}

test('choisir une zone de l’écran ouvre l’éditeur', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await launcher.getByRole('button', { name: 'Bibliothèque' }).click()
  const main = await windowFor('/bibliotheque')
  await main.getByRole('tab', { name: /Captures d’écran/ }).click()
  await expect(main.getByText('Aucune capture d’écran')).toBeVisible()

  // Échap annule la capture.
  await main.getByRole('button', { name: 'Prendre une capture' }).click()
  let zone = await windowFor('/capture-zone')
  await expect(zone.getByText('Faites glisser pour choisir une zone')).toBeVisible()
  // La fenêtre se ferme pendant la frappe : la promesse peut échouer.
  await zone.keyboard.press('Escape').catch(() => undefined)
  await expect.poll(() => zone.isClosed()).toBe(true)

  await main.getByRole('button', { name: 'Prendre une capture' }).click()
  zone = await windowFor('/capture-zone')
  await expect(zone.locator('img')).toHaveJSProperty('complete', true)
  await zone.mouse.move(100, 100)
  await zone.mouse.down()
  await zone.mouse.move(400, 300)
  await zone.mouse.move(740, 520)
  await expect(zone.getByText('640 × 420')).toBeVisible()
  await zone.mouse.up().catch(() => undefined)

  await expect(main).toHaveURL(/#\/capture\/[0-9a-f-]{36}$/)
  await expect(main.getByRole('heading', { level: 1, name: /^Capture du / })).toBeVisible()
  await expect(main.getByRole('status').first()).toContainText('640 × 420 · 0 annotation')
  const files = readdirSync(capturesDir)
  expect(files).toHaveLength(1)
  expect(pngSize(join(capturesDir, files[0]!))).toEqual({ width: 640, height: 420 })
})

test('annoter : flèche, cadre, numéro, texte, flou, annuler, supprimer', async () => {
  const main = await windowFor(/#\/capture\//)
  const toolbar = main.getByRole('toolbar', { name: 'Outils d’annotation' })
  await expect(toolbar.getByRole('button', { name: 'Flèche' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await drag(main, [40, 300], [200, 120])

  await toolbar.getByRole('button', { name: 'Couleur bleu' }).click()
  await toolbar.getByRole('button', { name: 'Cadre' }).click()
  await drag(main, [250, 40], [450, 140])

  await toolbar.getByRole('button', { name: 'Numéro' }).click()
  const box = (await main.locator('svg[data-tool]').boundingBox())!
  await main.mouse.click(box.x + 240, box.y + 40)

  await toolbar.getByRole('button', { name: 'Texte' }).click()
  await main.mouse.click(box.x + 300, box.y + 250)
  const field = main.getByRole('textbox', { name: 'Texte de l’annotation' })
  await field.fill('Relancer en priorité')
  await field.press('Enter')

  await toolbar.getByRole('button', { name: 'Flou' }).click()
  await drag(main, [20, 20], [200, 80])

  const list = main.getByRole('list', { name: 'Annotations' })
  await expect(list.getByRole('listitem')).toHaveCount(5)
  await expect(list).toContainText('Relancer en priorité')
  await expect(list).toContainText('Numéro 1')
  await expect(main.getByRole('status').first()).toContainText('5 annotations')

  await main.getByRole('button', { name: 'Annuler', exact: true }).click()
  await expect(list.getByRole('listitem')).toHaveCount(4)
  await main.getByRole('button', { name: 'Supprimer l’annotation « Flèche »' }).click()
  await expect(list.getByRole('listitem')).toHaveCount(3)

  // Enregistrement automatique.
  await expect(main.getByRole('status').first()).toContainText(
    'Enregistrée · 640 × 420 · 3 annotations',
  )
  await expect
    .poll(() => {
      const data = JSON.parse(readFileSync(join(dataDir, 'captures.json'), 'utf8'))
      return data.captures[0].annotations.map((a: { kind: string }) => a.kind)
    })
    .toEqual(['rect', 'num', 'text'])
  expect(logs).toEqual([])
})

test('exporter en PNG, copier, puis retrouver et supprimer dans la bibliothèque', async () => {
  const main = await windowFor(/#\/capture\//)
  await main.getByRole('button', { name: 'Télécharger .png' }).click()
  await expect(main.getByText('Image téléchargée')).toBeVisible()
  const exported = readdirSync(exportDir)
  expect(exported).toEqual([expect.stringMatching(/^Capture du .*\.png$/)])
  const file = join(exportDir, exported[0]!)
  // Bandeau « Créé par Sargo Digital » ajouté sous l'image (640 × 420 à l'origine).
  const size = pngSize(file)
  expect(size.width).toBe(640)
  expect(size.height).toBeGreaterThan(440)
  expect(size.height).toBeLessThan(480)
  // Les annotations sont dans l'image : elle diffère de la capture d'origine.
  const original = readFileSync(join(capturesDir, readdirSync(capturesDir)[0]!))
  expect(readFileSync(file).equals(original)).toBe(false)

  await main.getByRole('button', { name: 'Copier l’image' }).click()
  await expect(main.getByText('Image copiée dans le presse-papiers')).toBeVisible()
  const copied = await app.evaluate(async ({ clipboard }) => {
    const [item] = await clipboard.read()
    if (!item?.types.includes('image/png')) return null
    const b = new Uint8Array(await (await item.getType('image/png')).arrayBuffer())
    const view = new DataView(b.buffer)
    return { width: view.getUint32(16), height: view.getUint32(20) }
  })
  expect(copied).toEqual(size)

  await main.getByRole('link', { name: 'Retour à la bibliothèque' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Captures d’écran' })).toBeVisible()
  const thumb = main.locator('img[src^="sargo-media://capture-preview/"]')
  await expect(thumb).toHaveCount(1)
  await expect.poll(() => thumb.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(640)
  await expect(main.getByText(/3 annotations$/)).toBeVisible()

  await main.getByRole('button', { name: /^Supprimer « Capture du / }).click()
  await main.getByRole('alertdialog').getByRole('button', { name: 'Supprimer' }).click()
  await expect(main.getByText('Aucune capture d’écran')).toBeVisible()
  expect(readdirSync(capturesDir)).toEqual([])
  expect(logs).toEqual([])
})
