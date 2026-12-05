import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { windowDiagnostics } from './diagnostics'

/*
 * Étape 4 : transcription locale (moteur factice, modèle « téléchargé » en une seconde),
 * sous-titres corrigés puis exportés en .srt, mots parasites et silences coupés, montage,
 * recherche dans les transcriptions.
 */

const appDir = resolve(__dirname, '../apps/desktop')
const ffmpeg: string = createRequire(join(appDir, 'package.json'))('ffmpeg-static')

let app: ElectronApplication
let dataDir: string
let videosDir: string
let inbox: string
let exportDir: string
const logs: string[] = []

/** Mots « reconnus » par le moteur factice (en secondes dans le fichier, converties en ms). */
const WORDS: [string, number, number][] = [
  [' Bonjour', 0.5, 0.9],
  [' à', 0.9, 1.0],
  [' tous.', 1.0, 1.4],
  [' Aujourd', 1.6, 1.9],
  ["'hui,", 1.9, 2.1],
  [' euh', 2.2, 2.6],
  [' on', 2.7, 2.8],
  [' relance', 2.8, 3.2],
  [' une', 3.2, 3.4],
  [' facture', 3.4, 3.9],
  [' impayée.', 3.9, 4.5],
  // Pause de 3,5 s.
  [' Ensuite,', 8.0, 8.5],
  [' on', 8.5, 8.6],
  [' vérifie', 8.6, 9.0],
  [' la', 9.0, 9.1],
  [' date', 9.1, 9.4],
  [' d’échéance.', 9.4, 10.2],
  [' Euh,', 10.4, 10.8],
  [' voilà', 11.0, 11.4],
  [' tout.', 11.4, 11.9],
]

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  inbox = mkdtempSync(join(tmpdir(), 'sargo-import-'))
  exportDir = mkdtempSync(join(tmpdir(), 'sargo-export-'))
  const words = join(inbox, 'mots.json')
  writeFileSync(
    words,
    JSON.stringify(WORDS.map(([text, a, b]) => ({ text, start: a * 1000, end: b * 1000 }))),
  )
  const make = (name: string, seconds: number) => {
    const r = spawnSync(ffmpeg, [
      '-hide_banner',
      '-y',
      '-f',
      'lavfi',
      '-i',
      `testsrc=size=640x360:rate=30:duration=${seconds}`,
      '-f',
      'lavfi',
      '-i',
      `sine=frequency=330:duration=${seconds}`,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-shortest',
      join(inbox, name),
    ])
    if (r.status !== 0) throw new Error(r.stderr.toString())
  }
  make('Relance client.mp4', 13)
  make('Présentation produit.mp4', 4)
  const args = [appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
      SARGO_E2E_SAVE_DIR: exportDir,
      SARGO_E2E_TRANSCRIPT: words,
    },
  })
  app.on('window', (page) => {
    page.on('pageerror', (e) => logs.push(`[${page.url().split('#')[1]}] ${e.message}`))
  })
})

test.afterAll(async () => {
  await app?.close()
  for (const d of [dataDir, videosDir, inbox, exportDir])
    rmSync(d, { recursive: true, force: true })
})

async function windowFor(route: RegExp, timeout = 15_000): Promise<Page> {
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    const page = app.windows().find((p) => !p.isClosed() && route.test(p.url()))
    if (page) return page
    await new Promise((r) => setTimeout(r, 100))
  }
  const diag = await windowDiagnostics(app)
  throw new Error(`Aucune fenêtre ${route}\n${logs.join('\n')}\n${JSON.stringify(diag, null, 1)}`)
}

const srtFiles = () => readdirSync(exportDir).filter((f) => f.endsWith('.srt'))
const readSrt = (name: string) => readFileSync(join(exportDir, name), 'utf8').replace(/^\uFEFF/, '')

let main: Page

test('import puis transcription locale après accord pour le modèle', async () => {
  const launcher = await windowFor(/#\/lanceur$/)
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await launcher.getByRole('button', { name: 'Bibliothèque' }).click()
  main = await windowFor(/#\/bibliotheque/)
  await main.setViewportSize({ width: 1440, height: 1000 })
  const res = await main.evaluate(
    (paths) => window.sargo.call('library.import', paths),
    [join(inbox, 'Relance client.mp4'), join(inbox, 'Présentation produit.mp4')],
  )
  expect(res).toMatchObject({ ok: true, data: { imported: 2 } })
  await main
    .getByRole('link', { name: /^Relance client/ })
    .first()
    .click()
  await expect(main.getByRole('heading', { level: 1, name: 'Relance client' })).toBeVisible()

  const panel = main.getByRole('tabpanel')
  await panel.getByRole('button', { name: 'Générer les sous-titres' }).click()
  const consent = main.getByRole('dialog', { name: 'Activer la transcription' })
  await expect(consent).toContainText('Vos vidéos ne sont jamais envoyées en ligne')
  await consent.getByRole('button', { name: /^Télécharger \(\d+ Mo\)$/ }).click()
  await expect(consent.getByRole('progressbar', { name: 'Téléchargement du modèle' })).toBeVisible()
  await expect(consent).toBeHidden({ timeout: 10_000 })
  await expect(panel.getByText('Ajoutés')).toBeVisible({ timeout: 15_000 })
  await expect(main.getByRole('button', { name: 'Sous-titres', pressed: true })).toBeVisible()
  await expect(panel.getByText(/Retirer les mots parasites · 2/)).toBeVisible()
  await expect(panel.getByText(/Couper les silences · −\d s/)).toBeVisible()

  await main.getByRole('tab', { name: 'Transcription' }).click()
  await expect(panel.getByRole('button', { name: /0:00 Bonjour à tous\./ })).toBeVisible()
  await panel.getByRole('button', { name: /0:08 Ensuite/ }).click()
  await expect(main.getByTestId('caption')).toContainText('Ensuite')
})

test('sous-titres : corriger, scinder, supprimer, ajouter, remplacer, exporter en .srt', async () => {
  await main.getByRole('tab', { name: 'Transcription' }).click()
  await main.getByRole('tabpanel').getByRole('link', { name: 'Corriger' }).click()
  await expect(main).toHaveURL(/sous-titres$/)
  await expect(main.getByText(/lignes · cliquez sur un texte/)).toBeVisible()
  const first = main.getByRole('textbox', { name: 'Ligne 1', exact: true })
  await expect(first).toHaveValue('Bonjour à tous.')
  await first.fill('Bonjour à toutes et à tous.')
  await expect(main.getByText('Sous-titres · Modifications non enregistrées')).toBeVisible()
  await expect(main.getByText('Sous-titres · Enregistré')).toBeVisible()

  await main.getByRole('button', { name: 'Scinder la ligne 2' }).click()
  await expect(main.getByRole('textbox', { name: 'Ligne 3', exact: true })).toHaveValue(
    /impayée\.$/,
  )
  await main.getByRole('button', { name: 'Supprimer la ligne 5' }).click()
  await main.getByRole('button', { name: /^Ajouter une ligne à/ }).click()
  await expect(main.locator('textarea:focus')).toHaveValue('Nouvelle ligne')

  await main.getByPlaceholder('Rechercher et remplacer').fill('facture')
  await expect(main.getByText('1 résultat')).toBeVisible()
  await main.getByPlaceholder('Remplacer par').fill('note')
  await main.getByRole('button', { name: 'Tout remplacer' }).click()

  await main.getByRole('radio', { name: 'Style' }).click()
  await main.getByRole('button', { name: /Contour/ }).click()
  await main.getByRole('radio', { name: 'Haut' }).click()
  await expect(main.getByText('Sous-titres · Enregistré')).toBeVisible()

  await main.getByRole('button', { name: 'Exporter .srt' }).click()
  await expect.poll(srtFiles).toEqual(['Relance client.srt'])
  const srt = readSrt('Relance client.srt')
  expect(srt).toContain('1\r\n00:00:00,500 --> 00:00:01,400\r\nBonjour à toutes et à tous.\r\n')
  expect(srt).toContain('note impayée.')
  expect(srt).toContain('Nouvelle ligne')
  expect(srt).not.toContain('voilà tout')

  await main.getByRole('button', { name: 'Enregistrer et quitter' }).click()
  await expect(main.getByRole('heading', { level: 1, name: 'Relance client' })).toBeVisible()
})

const videoId = () => decodeURIComponent(/#\/video\/([^/?]+)/.exec(main.url())![1]!)
const durationOf = (id: string) =>
  main.evaluate(async (vid) => {
    const r = await window.sargo.call('videos.get', vid)
    return r.ok ? r.data.durationMs : -1
  }, id)

test('mots parasites puis silences coupés depuis la page vidéo', async () => {
  const id = videoId()
  await main.getByRole('tab', { name: 'Modifier' }).click()
  await main.getByRole('switch', { name: 'Retirer les mots parasites' }).click()
  await expect(main.getByText('Mots parasites retirés')).toBeVisible({ timeout: 30_000 })
  await expect(main.getByRole('switch', { name: 'Retirer les mots parasites' })).toBeChecked()
  await expect.poll(() => durationOf(id)).toBeLessThan(12_400)
  await main.getByRole('switch', { name: 'Couper les silences' }).click()
  await expect(main.getByText('Silences coupés')).toBeVisible({ timeout: 30_000 })
  await expect.poll(() => durationOf(id)).toBeLessThan(9_400)
  // Sous-titres recalés : « Ensuite » arrive plus tôt.
  await main.getByRole('tab', { name: 'Transcription' }).click()
  await expect(
    main.getByRole('tabpanel').getByRole('button', { name: /0:0[45] Ensuite/ }),
  ).toBeVisible()
})

test('montage : scinder, supprimer, ajouter un clip, annuler/rétablir, enregistrer', async () => {
  const id = videoId()
  await main.getByRole('tab', { name: 'Modifier' }).click()
  await main.getByRole('link', { name: /Couper et assembler/ }).click()
  await expect(main).toHaveURL(/montage$/)
  await expect(main.getByRole('button', { name: /^Clip 1 · 0:09, Relance client$/ })).toBeVisible()
  await expect(main.getByText('0:13 → 0:09')).toBeVisible()

  await main.getByRole('button', { name: 'Lire' }).click()
  await expect(main.getByText(/^Clip 1 · 0:0[1-9]$/)).toBeVisible({ timeout: 5_000 })
  await main.getByRole('button', { name: 'Pause' }).click()

  await main.getByLabel('Position de lecture').fill('5000')
  await main.getByRole('button', { name: /^Scinder à 0:05$/ }).click()
  await expect(main.getByRole('button', { name: /^Clip 2 · 0:04, Relance client$/ })).toBeVisible()
  await main.getByRole('button', { name: /^Clip 1 ·/ }).click()
  await main.getByRole('button', { name: 'Supprimer le clip' }).click()
  await expect(main.getByRole('button', { name: /^Clip 2 ·/ })).toHaveCount(0)

  await main.getByRole('button', { name: 'Ajouter un clip' }).click()
  const add = main.getByRole('dialog', { name: 'Ajouter un clip' })
  await expect(add.getByText('Le clip est ajouté à la fin de la vidéo.')).toBeVisible()
  await expect(add.getByRole('button', { name: /Relance client/ })).toHaveCount(0)
  await add.getByRole('button', { name: /Présentation produit/ }).click()
  await expect(add).toBeHidden()
  await expect(
    main.getByRole('button', { name: /^Clip 2 · 0:04, Présentation produit$/ }),
  ).toBeVisible()

  await main.getByRole('button', { name: 'Annuler la dernière action' }).click()
  await expect(main.getByRole('button', { name: /^Clip 2 ·/ })).toHaveCount(0)
  await main.getByRole('button', { name: 'Rétablir' }).click()
  await expect(
    main.getByRole('button', { name: /^Clip 2 · .*, Présentation produit$/ }),
  ).toBeVisible()

  await main.screenshot({ path: test.info().outputPath('montage-frise.png') })
  await main.getByRole('button', { name: 'Enregistrer et quitter' }).click()
  await expect(main).toHaveURL(/#\/video\/[^/]+$/, { timeout: 30_000 })
  await expect.poll(() => durationOf(id)).toBeGreaterThan(7_600)
  expect(await durationOf(id)).toBeLessThan(8_600)
})

test('montage par la transcription, puis retour à l’original', async () => {
  const id = videoId()
  const before = await durationOf(id)
  await main.getByRole('tab', { name: 'Modifier' }).click()
  await main.getByRole('link', { name: /Modifier par la transcription/ }).click()
  await expect(main).toHaveURL(/montage\?mode=transcription$/)
  await expect(main.getByText('Cliquez sur un mot pour le couper de la vidéo')).toBeVisible()
  await expect(main.getByRole('switch', { name: 'Couper les silences' })).toBeChecked()
  const word = main.getByRole('button', { name: 'voilà', exact: true })
  await word.click()
  await expect(word).toHaveAttribute('aria-pressed', 'true')
  await main.screenshot({ path: test.info().outputPath('montage-transcription.png') })
  await main.getByRole('button', { name: 'Terminé' }).click()
  await expect(main).toHaveURL(/#\/video\/[^/]+$/, { timeout: 30_000 })
  await expect.poll(() => durationOf(id)).toBeLessThan(before - 300)

  await main.getByRole('link', { name: /Couper et assembler/ }).click()
  await main.getByRole('button', { name: 'Revenir à l’original' }).click()
  await expect(main.getByRole('button', { name: /^Clip 1 · 0:13, Relance client$/ })).toBeVisible()
  await main.getByRole('button', { name: 'Enregistrer et quitter' }).click()
  await expect(main).toHaveURL(/#\/video\/[^/]+$/, { timeout: 30_000 })
  await expect.poll(() => durationOf(id)).toBeGreaterThan(12_800)
})

test('zooms sur les clics : proposés au montage, modifiés, enregistrés', async () => {
  const id = videoId()
  // Clics notés à l'enregistrement (lot 7) : vers le haut à droite, à 2 s et 2,5 s.
  mkdirSync(join(dataDir, 'clics'), { recursive: true })
  writeFileSync(
    join(dataDir, 'clics', `${id}.json`),
    JSON.stringify({
      version: 1,
      clicks: [
        { t: 2000, x: 0.8, y: 0.2 },
        { t: 2500, x: 0.8, y: 0.2 },
      ],
    }),
  )
  await main.getByRole('link', { name: /Couper et assembler/ }).click()
  await expect(main.getByText('1 zoom proposé à partir de vos clics')).toBeVisible()
  const zooms = main.getByRole('group', { name: 'Zooms' })
  const first = zooms.getByRole('button', { name: /^Zoom 1, 0:01 → 0:04, ×1,5$/ })
  await expect(first).toBeVisible()

  // Annulable comme le reste du montage.
  await main.getByRole('button', { name: 'Annuler la dernière action' }).click()
  await expect(zooms.getByText('Aucun zoom')).toBeVisible()
  await main.getByRole('button', { name: 'Rétablir' }).click()
  await expect(first).toBeVisible()

  // Réglages du zoom choisi : niveau, centre placé sur l'aperçu.
  await first.click()
  await expect(first).toHaveAttribute('aria-pressed', 'true')
  const panel = main.getByRole('group', { name: 'Zoom 1' })
  await panel.getByRole('radio', { name: '×2' }).click()
  await expect(zooms.getByRole('button', { name: /^Zoom 1, .*×2$/ })).toBeVisible()
  await expect(panel.getByText('Cliquez sur l’aperçu pour placer le centre du zoom.')).toBeVisible()
  // Cadre de l'image (la vidéo agrandie le dépasse).
  const frame = main.getByLabel('Aperçu du montage').locator('..')
  const box = (await frame.boundingBox())!
  await frame.click({ position: { x: box.width * 0.3, y: box.height * 0.7 } })
  const { violations } = await new AxeBuilder({ page: main }).setLegacyMode(true).analyze()
  expect(
    violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([])
  // × : ferme les réglages du zoom, qui n'est plus sélectionné.
  await panel.getByRole('button', { name: 'Fermer les réglages du zoom' }).click()
  await expect(panel).toHaveCount(0)
  await expect(zooms.getByRole('button', { name: /^Zoom 1, / })).toHaveAttribute(
    'aria-pressed',
    'false',
  )

  // Zoom ajouté à la main, puis retiré.
  await main.getByLabel('Position de lecture').fill('8000')
  await main.getByRole('button', { name: 'Ajouter un zoom' }).click()
  const second = zooms.getByRole('button', { name: /^Zoom 2, 0:08 → 0:10, ×1,5$/ })
  await expect(second).toHaveAttribute('aria-pressed', 'true')
  await main
    .getByRole('group', { name: 'Zoom 2' })
    .getByRole('button', { name: 'Supprimer le zoom' })
    .click()
  await expect(second).toHaveCount(0)
  await main.screenshot({ path: test.info().outputPath('montage-zooms.png') })

  await main.getByRole('button', { name: 'Enregistrer et quitter' }).click()
  await expect(main).toHaveURL(/#\/video\/[^/]+$/, { timeout: 30_000 })
  const saved = await main.evaluate(
    async (v) =>
      await window.sargo.call('captions.get', v).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
    id,
  )
  expect(saved.plan?.zooms).toHaveLength(1)
  const z = saved.plan!.zooms![0]!
  expect(z.scale).toBe(2)
  // Centre placé à gauche et en bas du cadre zoomé (borné pour rester dans l'image).
  expect(z.x).toBeLessThan(0.8)
  expect(z.y).toBeGreaterThan(0.2)
  expect(await durationOf(id)).toBeGreaterThan(12_800)
  const clicks = await main.evaluate(
    async (v) =>
      await window.sargo.call('montage.clicks', v).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
    id,
  )
  expect(clicks.reviewed).toBe(true)

  // Réouvert : le zoom enregistré, aucune nouvelle proposition ; retour à l'original.
  await main.getByRole('link', { name: /Couper et assembler/ }).click()
  await expect(zooms.getByRole('button', { name: /^Zoom 1, .*×2$/ })).toBeVisible()
  await main.getByRole('button', { name: 'Revenir à l’original' }).click()
  await expect(zooms.getByText('Aucun zoom')).toBeVisible()
  await main.getByRole('button', { name: 'Enregistrer et quitter' }).click()
  await expect(main).toHaveURL(/#\/video\/[^/]+$/, { timeout: 30_000 })
  const reverted = await main.evaluate(
    async (v) =>
      await window.sargo.call('captions.get', v).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
    id,
  )
  expect(reverted.plan?.zooms ?? []).toEqual([])
})

test('recherche globale ⌘K dans les titres, dossiers et transcriptions', async () => {
  await main.evaluate(() => window.sargo.call('folders.create', 'Relances clients'))
  await main.goto(main.url().replace(/#.*$/, '#/bibliotheque'))
  await main
    .getByRole('button', { name: /Rechercher des vidéos, dossiers et transcriptions/ })
    .click()
  const dialog = main.getByRole('dialog', { name: 'Rechercher' })
  await expect(dialog.getByText('Récentes')).toBeVisible()
  const input = dialog.getByRole('combobox', { name: 'Rechercher' })
  await expect(input).toBeFocused()

  await input.fill('échéance')
  const hit = dialog.getByRole('option', { name: /Relance client/ })
  await expect(hit).toContainText('Transcription')
  await expect(hit.locator('mark')).toHaveText('échéance')
  await expect(hit).toHaveAttribute('aria-selected', 'true')

  await input.fill('relance')
  await expect(dialog.getByRole('button', { name: /Tout\s*2/ })).toBeVisible()
  await expect(dialog.getByRole('option', { name: /Relances clients/ })).toContainText(
    'Dossier · 0 vidéo',
  )
  await dialog.getByRole('button', { name: /Dossiers/ }).click()
  await expect(dialog.getByRole('option')).toHaveCount(1)
  await dialog.getByRole('button', { name: /Tout/ }).click()

  await input.fill('zzz introuvable')
  await expect(dialog.getByText('Aucun résultat pour « zzz introuvable »')).toBeVisible()
  await main.keyboard.press('Escape')
  await expect(dialog).toBeHidden()

  // Raccourci clavier, puis Ctrl+Entrée : la vidéo s'ouvre au moment prononcé.
  await main.keyboard.press('Control+K')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('combobox', { name: 'Rechercher' }).fill('vérifie')
  await expect(dialog.getByRole('option', { name: /Relance client/ })).toBeVisible()
  await main.screenshot({ path: test.info().outputPath('recherche.png') })
  await main.keyboard.press('Control+Enter')
  await expect(main).toHaveURL(/#\/video\/[^/?]+\?t=\d+$/)
  await expect(dialog).toBeHidden()
})

test('chapitres et tags : page vidéo, bibliothèque, ⌘K', async () => {
  test.setTimeout(60_000)
  const videos = await main.evaluate(
    async () =>
      await window.sargo.call('videos.list', {}).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
  )
  const video = videos.find((v) => v.title === 'Relance client')!
  await main.goto(main.url().replace(/#.*$/, `#/video/${video.id}`))
  const details = main.getByRole('region', { name: 'Chapitres' })
  await expect(details.getByText(/Découpez la vidéo en parties/)).toBeVisible()
  const slider = main.getByRole('slider', { name: 'Position de lecture' })

  // Deux chapitres placés à la position de lecture, titrés au clavier.
  const addAt = async (seconds: number, title: string) => {
    const add = details.getByRole('button', { name: `Ajouter un chapitre à 0:0${seconds}` })
    // La position ne tient qu'une fois la vidéo chargée (machines de CI lentes) : on réessaie.
    await expect(async () => {
      await slider.fill(String(seconds))
      await expect(add).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 20_000 })
    await add.click()
    const input = details.getByRole('textbox', { name: `Titre du chapitre à 0:0${seconds}` })
    await expect(input).toBeFocused()
    await input.fill(title)
    await input.press('Enter')
    await expect(input).toHaveValue(title)
  }
  await addAt(2, 'Relancer la facture')
  await addAt(8, 'Vérifier l’échéance')
  await details.getByRole('button', { name: 'Modifier' }).click()
  await expect(details.getByRole('listitem')).toHaveCount(2)
  await expect(
    details.getByRole('button', { name: 'Aller à 0:02 : Relancer la facture' }),
  ).toBeVisible()

  // Lecteur : frise découpée, chapitre en cours ; un clic sur un temps y amène.
  await details.getByRole('button', { name: 'Aller à 0:08 : Vérifier l’échéance' }).click()
  await expect(slider).toHaveAttribute('aria-valuetext', /, Vérifier l’échéance$/)
  await expect(details.getByRole('listitem').nth(1)).toHaveAttribute('aria-current', 'true')

  await details.getByRole('button', { name: 'Copier les chapitres' }).click()
  await expect
    .poll(() => app.evaluate(({ clipboard }) => clipboard.readText()))
    .toBe('0:00 Introduction\n0:02 Relancer la facture\n0:08 Vérifier l’échéance')

  // Tags : « # ajouter un tag », forme normalisée, retrait.
  const tags = main.getByRole('group', { name: 'Tags' })
  for (const tag of ['Démo Client', '#vente']) {
    await tags.getByRole('button', { name: '# ajouter un tag' }).click()
    await tags.getByRole('combobox', { name: 'Nouveau tag' }).fill(tag)
    await tags.getByRole('combobox', { name: 'Nouveau tag' }).press('Enter')
  }
  await expect(tags.getByRole('link')).toHaveText(['#démo-client', '#vente'])
  // × : abandonne le tag en cours de saisie, sans l'ajouter.
  await tags.getByRole('button', { name: '# ajouter un tag' }).click()
  await tags.getByRole('combobox', { name: 'Nouveau tag' }).fill('brouillon')
  await tags.getByRole('button', { name: 'Annuler le nouveau tag' }).click()
  await expect(tags.getByRole('combobox', { name: 'Nouveau tag' })).toHaveCount(0)
  await expect(tags.getByRole('link')).toHaveText(['#démo-client', '#vente'])
  await tags.getByRole('button', { name: 'Retirer le tag « vente »' }).click()
  await expect(tags.getByRole('link')).toHaveText(['#démo-client'])
  await main.screenshot({ path: test.info().outputPath('chapitres-tags.png') })
  const { violations } = await new AxeBuilder({ page: main }).setLegacyMode(true).analyze()
  expect(
    violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([])

  // Le tag mène à la bibliothèque filtrée.
  await tags.getByRole('link', { name: /#démo-client/ }).click()
  await expect(main).toHaveURL(/#\/bibliotheque\?tag=d%C3%A9mo-client$/)
  const filter = main.getByRole('group', { name: 'Filtrer par tag' })
  await expect(filter.getByRole('button', { name: '#démo-client' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(
    main.getByRole('link', { name: 'Relance client', exact: true }).first(),
  ).toBeVisible()
  await expect(
    main.getByRole('link', { name: 'Présentation produit', exact: true }).first(),
  ).toBeHidden()
  await main.screenshot({ path: test.info().outputPath('bibliotheque-tag.png') })
  await filter.getByRole('button', { name: '#démo-client' }).click()
  await expect(main).toHaveURL(/#\/bibliotheque$/)
  await expect(
    main.getByRole('link', { name: 'Présentation produit', exact: true }).first(),
  ).toBeVisible()

  // ⌘K : « #démo » cherche les tags ; un titre de chapitre est trouvé avec son moment.
  await main.keyboard.press('Control+K')
  const dialog = main.getByRole('dialog', { name: 'Rechercher' })
  const input = dialog.getByRole('combobox', { name: 'Rechercher' })
  await input.fill('#démo')
  await expect(dialog.getByRole('option')).toHaveCount(1)
  await expect(dialog.getByRole('option', { name: /Relance client/ })).toContainText('Tag')
  await input.fill('Relancer la')
  const hit = dialog.getByRole('option', { name: /Relance client/ })
  await expect(hit).toContainText('Chapitre')
  await expect(hit.locator('mark')).toHaveText('Relancer la')
  await main.keyboard.press('Control+Enter')
  await expect(main).toHaveURL(/#\/video\/[^/?]+\?t=2\d{3}$/)

  // Suppression d'un chapitre.
  await details.getByRole('button', { name: 'Modifier' }).click()
  await details.getByRole('button', { name: 'Supprimer le chapitre à 0:02' }).click()
  await expect(details.getByRole('listitem')).toHaveCount(1)
  const saved = await main.evaluate(
    async (id) =>
      await window.sargo.call('videos.get', id).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
    video.id,
  )
  expect(saved.chapters.map((c) => c.title)).toEqual(['Vérifier l’échéance'])
  expect(saved.tags).toEqual(['démo-client'])
})

test('exports : vidéo 9:16 sous-titrée, GIF et audio (lot 9)', async () => {
  const videos = await main.evaluate(
    async () =>
      await window.sargo.call('videos.list', {}).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
  )
  const video = videos.find((v) => v.title === 'Relance client')!
  await main.goto(main.url().replace(/#.*$/, `#/video/${video.id}`))
  const slider = main.getByRole('slider', { name: 'Position de lecture' })
  await expect(async () => {
    await slider.fill('2')
    await expect(slider).toHaveAttribute('aria-valuetext', /^0:02/, { timeout: 1000 })
  }).toPass({ timeout: 20_000 })
  await main.getByRole('button', { name: 'Partager', exact: true }).click()
  const dialog = main.getByRole('dialog', { name: 'Partager la vidéo' })
  const exportBtn = dialog.getByRole('button', { name: /^Exporter…/ })
  const probe = (name: string) => {
    const file = join(exportDir, name)
    expect(existsSync(file)).toBe(true)
    return spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' }).stderr
  }

  // Verticale 9:16, image entière sur fond flou, sous-titres incrustés.
  await dialog.getByRole('radio', { name: 'Verticale 9:16' }).click()
  await dialog.getByRole('radio', { name: 'Image entière' }).click()
  await dialog.getByRole('switch', { name: 'Sous-titres incrustés' }).click()
  await expect(dialog.getByText('Relance client (9x16, sous-titres).mp4')).toBeVisible({
    timeout: 60_000,
  })
  await main.screenshot({ path: test.info().outputPath('partage-formats.png') })
  const { violations } = await new AxeBuilder({ page: main })
    .include('[role="dialog"]')
    .setLegacyMode(true)
    .analyze()
  expect(
    violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([])
  await exportBtn.click()
  await expect(main.getByRole('status').filter({ hasText: 'Vidéo exportée dans' })).toBeVisible()
  expect(probe('Relance client (9x16, sous-titres).mp4')).toMatch(/Video: h264.*202x360/)

  // GIF : 10 s à partir de la position de lecture, sans son.
  await dialog.getByRole('radio', { name: 'GIF' }).click()
  await expect(dialog.getByText(/Extrait de 10 s à partir de 0:02/)).toBeVisible()
  await expect(dialog.getByRole('switch')).toBeHidden()
  await expect(dialog.getByText('Relance client (extrait).gif')).toBeVisible({ timeout: 60_000 })
  await exportBtn.click()
  await expect(main.getByRole('status').filter({ hasText: 'GIF exporté dans' })).toBeVisible()
  const gif = probe('Relance client (extrait).gif')
  expect(gif).toMatch(/Video: gif.*480x270/)
  expect(gif).not.toMatch(/Audio:/)

  // Audio seul, en M4A.
  await dialog.getByRole('radio', { name: 'Audio' }).click()
  await expect(dialog.getByText('Relance client.m4a')).toBeVisible({ timeout: 60_000 })
  await exportBtn.click()
  await expect(main.getByRole('status').filter({ hasText: 'Fichier audio exporté' })).toBeVisible()
  const m4a = probe('Relance client.m4a')
  expect(m4a).toMatch(/Audio: aac/)
  expect(m4a).not.toMatch(/Video:/)
  await dialog.getByRole('button', { name: 'Fermer' }).click()
})
