import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, join, resolve } from 'node:path'

/*
 * Parcours d'enregistrement de l'étape 1 dans la vraie application Electron.
 * Caméra et micro : périphériques factices de Chromium. Écran : celui de la session
 * (Xvfb sous Linux). Le MP4 produit est analysé avec le ffmpeg embarqué.
 */

const appDir = resolve(__dirname, '../apps/desktop')
const ffmpeg: string = createRequire(join(appDir, 'package.json'))('ffmpeg-static')

let app: ElectronApplication
let dataDir: string
let videosDir: string

test.describe.configure({ mode: 'serial' })

test.beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
    },
  })
})

test.afterAll(async () => {
  await app?.close()
  rmSync(dataDir, { recursive: true, force: true })
  rmSync(videosDir, { recursive: true, force: true })
})

/** Fenêtre affichant une route donnée (`#/lanceur`, `#/enregistreur/controles`…). */
async function windowFor(route: string, timeout = 15_000): Promise<Page> {
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    const page = app.windows().find((p) => !p.isClosed() && p.url().endsWith(`#${route}`))
    if (page) return page
    await new Promise((r) => setTimeout(r, 100))
  }
  throw new Error(`Aucune fenêtre ${route}`)
}

async function isWindowVisible(route: string): Promise<boolean> {
  return app.evaluate(({ BrowserWindow }, hash) => {
    return BrowserWindow.getAllWindows().some(
      (w) => !w.isDestroyed() && w.webContents.getURL().endsWith(`#${hash}`) && w.isVisible(),
    )
  }, route)
}

const mp4Files = () => readdirSync(videosDir).filter((f) => f.endsWith('.mp4'))

/** Durée (s) de chaque flux, mesurée en le décodant entièrement, et description ffmpeg. */
function probe(file: string): { video: number; audio: number; info: string } {
  const run = (stream: 'v' | 'a') => {
    const res = spawnSync(
      ffmpeg,
      ['-hide_banner', '-i', file, '-map', `0:${stream}:0?`, '-f', 'null', '-'],
      { encoding: 'utf8' },
    )
    const last = [...res.stderr.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].at(-1)
    return {
      seconds: last ? Number(last[1]) * 3600 + Number(last[2]) * 60 + Number(last[3]) : 0,
      info: res.stderr,
    }
  }
  const v = run('v')
  return { video: v.seconds, audio: run('a').seconds, info: v.info }
}

test('barre de lancement : modes, caméra, micro, vumètre et options', async () => {
  const launcher = await windowFor('/lanceur')
  const bar = launcher.getByRole('toolbar', { name: 'Barre d’enregistrement' })
  await expect(bar).toBeVisible()
  // Par défaut : écran entier, caméra et micro activés.
  await expect(bar.getByRole('radio', { name: 'Écran' })).toHaveAttribute('aria-checked', 'true')
  await expect(bar.getByRole('button', { name: 'Caméra', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(bar.getByRole('button', { name: 'Micro', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  // Barre centrée en bas de l'écran.
  const geo = await app.evaluate(({ BrowserWindow, screen }) => {
    const w = BrowserWindow.getAllWindows().find((x) =>
      x.webContents.getURL().endsWith('#/lanceur'),
    )!
    return { b: w.getBounds(), area: screen.getPrimaryDisplay().workArea }
  })
  expect(Math.abs(geo.b.x + geo.b.width / 2 - (geo.area.x + geo.area.width / 2))).toBeLessThan(2)
  expect(geo.b.y + geo.b.height).toBe(geo.area.y + geo.area.height - 32 + 24)

  // Panneau du micro au-dessus de la barre : liste, vumètre (le micro factice émet un bip).
  await bar.getByRole('button', { name: 'Choisir le micro' }).click()
  const mic = launcher.getByRole('dialog', { name: 'Micro' })
  await expect(mic.getByRole('radio', { name: /Fake/ }).first()).toBeVisible()
  await expect
    .poll(
      async () =>
        Number(
          await mic.getByRole('meter', { name: 'Niveau du micro' }).getAttribute('aria-valuenow'),
        ),
      { timeout: 10_000 },
    )
    .toBeGreaterThan(0)
  await expect(mic.getByRole('switch', { name: 'Réduire le bruit de fond' })).toBeVisible()
  const sheet = await mic.boundingBox()
  const barBox = await bar.boundingBox()
  expect(sheet!.y + sheet!.height).toBeLessThanOrEqual(barBox!.y)
  await launcher.keyboard.press('Escape')
  await expect(mic).toBeHidden()

  // Caméra : bascule d'un clic.
  const cam = bar.getByRole('button', { name: 'Caméra', exact: true })
  await cam.click()
  await expect(cam).toHaveAttribute('aria-pressed', 'false')
  await cam.click()
  await expect(cam).toHaveAttribute('aria-pressed', 'true')

  // Modes au clavier : « Fenêtre » ouvre le choix de la fenêtre (avec vignettes).
  // Sous charge, la touche peut partir avant que le focus soit posé : on réessaie.
  await expect(async () => {
    const screenMode = bar.getByRole('radio', { name: 'Écran' })
    if ((await screenMode.getAttribute('aria-checked')) === 'true') {
      await screenMode.focus()
      await expect(screenMode).toBeFocused()
      await launcher.keyboard.press('ArrowRight')
    }
    await expect(bar.getByRole('radio', { name: 'Fenêtre' })).toHaveAttribute(
      'aria-checked',
      'true',
      { timeout: 2000 },
    )
  }).toPass({ timeout: 10_000 })
  await expect(
    launcher.getByRole('dialog', { name: 'Choisir ce qui est enregistré' }),
  ).toBeVisible()
  await launcher.keyboard.press('ArrowLeft')
  await expect(bar.getByRole('radio', { name: 'Écran' })).toHaveAttribute('aria-checked', 'true')
  await expect(launcher.getByRole('dialog', { name: 'Choisir ce qui est enregistré' })).toBeHidden()

  // « … » : notes, fond, réglages d'enregistrement, bibliothèque, capture d'écran, réglages.
  await bar.getByRole('button', { name: 'Plus d’options' }).click()
  const more = launcher.getByRole('dialog', { name: 'Plus d’options' })
  for (const name of [
    'Notes de l’orateur',
    /^Fond/,
    'Réglages d’enregistrement',
    'Bibliothèque',
    /Capture d’écran/,
    'Réglages',
  ]) {
    await expect(more.getByRole('button', { name, exact: typeof name === 'string' })).toBeVisible()
  }
  // Chaque panneau de la barre a son × (en plus d'Échap).
  await more.getByRole('button', { name: 'Fermer le panneau' }).click()
  await expect(more).toBeHidden()

  // Info-bulle du mode avec son raccourci (Ctrl+⇧+1 hors macOS).
  await bar.getByRole('radio', { name: 'Écran' }).hover()
  await expect(launcher.getByText('Ctrl').first()).toBeVisible()

  // Accessibilité (axe) de la barre et du panneau du micro.
  await bar.getByRole('button', { name: 'Choisir le micro' }).click()
  const { violations } = await new AxeBuilder({ page: launcher }).setLegacyMode(true).analyze()
  expect(
    violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([])
  await launcher.keyboard.press('Escape')

  // Réglages mémorisés : relus par le processus principal (raccourcis, prochaine ouverture).
  const saved = await launcher.evaluate(() => window.sargo.setup.get())
  expect(saved).toMatchObject({ mode: 'screen', camera: true })
})

test('studio : fond de bureau, caméra en direct dès l’ouverture, barre en icônes', async () => {
  const launcher = await windowFor('/lanceur')
  const bar = launcher.getByRole('toolbar', { name: 'Barre d’enregistrement' })

  // Fond de bureau (dégradé Braise par défaut), sous les fenêtres, sans souris.
  await expect.poll(() => isWindowVisible('/enregistreur/fond')).toBe(true)
  const studio = await windowFor('/enregistreur/fond')
  await expect(studio.getByRole('main', { name: 'Fond du studio' })).toHaveCSS(
    'background-image',
    /linear-gradient\(135deg, rgb\(229, 53, 43\)/,
  )
  const geo = await app.evaluate(({ BrowserWindow, screen }) => {
    const w = BrowserWindow.getAllWindows().find((x) =>
      x.webContents.getURL().endsWith('#/enregistreur/fond'),
    )!
    return { b: w.getBounds(), d: screen.getPrimaryDisplay().bounds }
  })
  // Tout l'écran (le gestionnaire de fenêtres de Linux peut retirer un pixel de bordure).
  for (const k of ['x', 'y', 'width', 'height'] as const)
    expect(Math.abs(geo.b[k] - geo.d[k])).toBeLessThanOrEqual(1)

  // Caméra en direct sans enregistrer, avec son panneau (taille, formes) dessous.
  await expect.poll(() => isWindowVisible('/enregistreur/bulle')).toBe(true)
  const bubble = await windowFor('/enregistreur/bulle')
  const tools = bubble.getByRole('region', { name: 'Taille et forme de la bulle' })
  await expect(tools.getByRole('slider', { name: 'Taille de la bulle' })).toBeVisible()
  const shapes = tools.getByRole('radiogroup', { name: 'Forme' }).getByRole('radio')
  expect(await shapes.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label')))).toEqual([
    'Carré',
    'Rond',
    'Paysage',
    'Portrait',
  ])
  await expect(tools.getByRole('radio', { name: 'Rond' })).toHaveAttribute('aria-checked', 'true')
  await tools.getByRole('button', { name: 'Réglages de la caméra' }).click()
  for (const name of ['Caméra', 'Filtre'])
    await expect(tools.getByRole('combobox', { name })).toBeVisible()
  await expect(tools.getByRole('switch', { name: 'Effet miroir' })).toBeVisible()
  expect(await axeViolations(bubble)).toEqual([])
  // × du panneau : le ferme et rend le focus au bouton des réglages.
  await tools.getByRole('button', { name: 'Fermer le panneau de la caméra' }).click()
  await expect(tools.getByRole('combobox', { name: 'Filtre' })).toBeHidden()
  await expect(tools.getByRole('button', { name: 'Réglages de la caméra' })).toBeFocused()

  // Barre : icônes seules, nom en info-bulle au survol.
  for (const name of ['Écran', 'Fenêtre', 'Zone', 'Caméra seule'])
    expect((await bar.getByRole('radio', { name, exact: true }).textContent())?.trim()).toBe('')
  const record = bar.getByRole('button', { name: 'Enregistrer', exact: true })
  expect((await record.textContent())?.trim()).toBe('')
  await record.hover()
  // Info-bulle (nom et raccourci), visible au survol seulement.
  await expect(launcher.getByText(/^Enregistrer/).first()).toHaveCSS('opacity', '1')
  await bar.getByRole('radio', { name: 'Zone', exact: true }).hover()
  await expect(launcher.getByText(/^Enregistrer/).first()).toHaveCSS('opacity', '0')

  // Fond d'écran : « Aucun » retire le fond, le dégradé Braise le rétablit.
  await bar.getByRole('button', { name: 'Fond d’écran' }).click()
  const panel = launcher.getByRole('dialog', { name: 'Fond d’écran' })
  expect(await axeViolations(launcher)).toEqual([])
  await panel.getByRole('button', { name: 'Aucun' }).click()
  await expect.poll(() => isWindowVisible('/enregistreur/fond')).toBe(false)
  await panel.getByRole('button', { name: 'Dégradé braise' }).click()
  await expect.poll(() => isWindowVisible('/enregistreur/fond')).toBe(true)
  // Image fournie : chargée depuis l'application (hors connexion), en couverture.
  await panel.getByRole('button', { name: 'Image ciel' }).click()
  // « Aucun » a fermé la fenêtre du studio : la nouvelle est reprise.
  const reopened = await windowFor('/enregistreur/fond')
  const backdrop = reopened.getByRole('main', { name: 'Fond du studio' })
  await expect(backdrop).toHaveCSS('background-image', /url\(".*ciel.*\.png"\)/)
  expect(
    await backdrop.evaluate(async (el) => {
      const url = /url\("(.*)"\)/.exec(getComputedStyle(el).backgroundImage)![1]!
      const img = new Image()
      img.src = url
      await img.decode()
      return [img.naturalWidth, img.naturalHeight]
    }),
    // Image d'origine, pixel pour pixel : tournée en paysage, à ses dimensions d'origine.
  ).toEqual([1200, 675])
  await reopened.screenshot({ path: test.info().outputPath('studio-ciel.png') })
  await launcher.screenshot({ path: test.info().outputPath('panneau-fond-ecran.png') })
  await panel.getByRole('button', { name: 'Dégradé braise' }).click()
  await launcher.keyboard.press('Escape')

  // Plus de bouton marche/arrêt sur la bulle : la caméra se coupe depuis la barre.
  await expect(tools.getByRole('button', { name: /Couper|Masquer/ })).toHaveCount(0)
  const camera = bar.getByRole('button', { name: 'Caméra', exact: true })
  await camera.click()
  await expect(camera).toHaveAttribute('aria-pressed', 'false')
  await expect.poll(() => isWindowVisible('/enregistreur/bulle')).toBe(false)
  await camera.click()
  await expect.poll(() => isWindowVisible('/enregistreur/bulle')).toBe(true)
})

test('enregistrer écran + caméra avec pause → MP4 synchronisé', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()

  // Compte à rebours : pause au clic, puis « Passer ».
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await expect(countdown.getByRole('button', { name: 'Passer le compte à rebours' })).toBeVisible()
  await countdown
    .getByRole('button', { name: 'Mettre en pause le compte à rebours' })
    .click({ position: { x: 40, y: 40 } })
  await expect(countdown.getByText('Cliquez n’importe où pour reprendre')).toBeVisible()
  // Temps écoulé hors pause, mesuré au plus large : la vidéo ne peut pas être plus longue.
  const startedAt = Date.now()
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()

  // Barre de contrôle et bulle caméra.
  const controls = await windowFor('/enregistreur/controles')
  const bar = controls.getByRole('toolbar', { name: 'Contrôles d’enregistrement' })
  await expect(bar).toBeVisible()
  const bubble = await windowFor('/enregistreur/bulle')
  await expect(bubble.getByRole('slider', { name: 'Taille de la bulle' })).toHaveValue('184')
  expect(await isWindowVisible('/lanceur')).toBe(false)

  await controls.waitForTimeout(3000)
  await bar.getByRole('button', { name: 'Pause' }).click()
  const pauseFrom = Date.now()
  const pausedAt = await bar.getByRole('timer').textContent()
  await controls.waitForTimeout(3000)
  await expect(bar.getByRole('timer')).toHaveText(pausedAt!)
  const pauseTo = Date.now()
  await bar.getByRole('button', { name: 'Reprendre' }).click()
  await controls.waitForTimeout(2000)
  await bar.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const unpaused = (Date.now() - startedAt - (pauseTo - pauseFrom)) / 1000

  // Conversion puis « Votre vidéo est prête ».
  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  await expect(ready.getByRole('dialog')).toBeFocused()

  const files = mp4Files()
  expect(files).toHaveLength(1)
  await expect(ready.getByText(files[0]!)).toBeVisible()
  expect(readdirSync(join(videosDir, '.en-cours'))).toEqual([])

  const { video, audio, info } = probe(join(videosDir, files[0]!))
  expect(info).toMatch(/Video: h264/)
  expect(info).toMatch(/Audio: aac/)
  // ≈ 5 s enregistrées (3 s + 2 s) ; la pause (au moins 3 s) n'est pas dans la vidéo.
  // Marge de 1,2 s : la pause et l'arrêt prennent effet un peu après le clic sur les
  // machines de CI chargées ; une pause enregistrée dépasserait encore la borne de 1,8 s.
  expect(video).toBeGreaterThan(4)
  expect(video).toBeLessThan(unpaused + 1.2)
  // Synchronisation : audio et vidéo de même durée à 0,3 s près (machines de CI lentes :
  // la dernière image peut arriver un peu après le dernier paquet audio).
  expect(Math.abs(video - audio)).toBeLessThan(0.3)

  // « Refaire un enregistrement » rouvre la barre de lancement.
  await ready.getByRole('button', { name: 'Refaire un enregistrement' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  await expect(launcher.getByRole('toolbar', { name: 'Barre d’enregistrement' })).toBeVisible()
})

/** Une image décodée de la vidéo (RGB 8 bits) à l'instant `seconds`. */
function frameAt(file: string, seconds: number) {
  const info = probe(file).info
  const [, w, h] = /, (\d{2,5})x(\d{2,5})/.exec(info) ?? []
  const width = Number(w)
  const height = Number(h)
  const res = spawnSync(
    ffmpeg,
    [
      '-v',
      'error',
      '-ss',
      String(seconds),
      '-i',
      file,
      '-frames:v',
      '1',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-',
    ],
    { maxBuffer: 64 * 1024 * 1024 },
  )
  const data = res.stdout
  return {
    width,
    height,
    at(x: number, y: number): [number, number, number] {
      const i = (Math.round(y) * width + Math.round(x)) * 3
      return [data[i]!, data[i + 1]!, data[i + 2]!]
    },
  }
}

/** Visage de la bulle à l'écran (DIP) et écran qui la contient. */
async function bubbleOnScreen() {
  const page = await windowFor('/enregistreur/bulle')
  // Sélecteur CSS : la fenêtre peut être rendue invisible (absente de l'arbre accessible).
  const face = await page.locator('[aria-label="Aperçu de la caméra"]').evaluate((el) => {
    const r = el.getBoundingClientRect()
    return { x: r.x, y: r.y, width: r.width, height: r.height }
  })
  const win = await app.evaluate(({ BrowserWindow, screen }) => {
    const w = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith('#/enregistreur/bulle'),
    )!
    const b = w.getBounds()
    return { x: b.x, y: b.y, display: screen.getDisplayMatching(b).bounds }
  })
  return {
    x: win.x + face.x,
    y: win.y + face.y,
    size: face.width,
    height: face.height,
    display: win.display,
  }
}

/**
 * Linux filme la fenêtre de la bulle (pas de protection contre la capture), et Xvfb peint
 * ses zones transparentes : elle est cachée, seule la composition montre alors la caméra.
 */
async function hideBubbleWindow() {
  await windowFor('/enregistreur/bulle')
  // Attendre son premier affichage : la fenêtre est montrée dès qu'elle est prête.
  await expect.poll(() => isWindowVisible('/enregistreur/bulle')).toBe(true)
  await app.evaluate(({ BrowserWindow }) => {
    BrowserWindow.getAllWindows()
      .find((w) => w.webContents.getURL().endsWith('#/enregistreur/bulle'))
      ?.hide()
  })
}

test('la caméra est incrustée par la composition, sans les boutons de la bulle', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  const bar = controls.getByRole('toolbar', { name: 'Contrôles d’enregistrement' })
  const bubble = await windowFor('/enregistreur/bulle')
  // Sous Linux, la protection contre la capture est sans effet : la fenêtre de la bulle est
  // vidée, seule la composition peut montrer la caméra dans la vidéo.
  await hideBubbleWindow()
  await expect(bubble.locator('canvas')).toHaveCount(1)
  await controls.waitForTimeout(2500)
  const before = await bubbleOnScreen()

  await bubble.evaluate(() => window.sargo.window.moveBy(240, -160))
  await expect.poll(async () => (await bubbleOnScreen()).x).toBe(before.x + 240)
  await controls.waitForTimeout(2500)
  const after = await bubbleOnScreen()
  await bar.getByRole('button', { name: 'Arrêter et terminer' }).click()

  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  const file = join(videosDir, mp4Files().sort().at(-1)!)

  const check = (seconds: number, b: typeof before, other: typeof before) => {
    const frame = frameAt(file, seconds)
    const sx = frame.width / b.display.width
    const sy = frame.height / b.display.height
    const cx = (b.x - b.display.x + b.size / 2) * sx
    const cy = (b.y - b.display.y + b.size / 2) * sy
    const r = (b.size / 2) * sx
    // Anneau blanc autour de la caméra, caméra (image factice de Chromium, non noire) au centre.
    expect(Math.min(...frame.at(cx, cy - r - 2 * sx))).toBeGreaterThan(200)
    expect(Math.max(...frame.at(cx, cy))).toBeGreaterThan(40)
    // Hors de la bulle (et à l'ancienne place de la bulle) : l'écran, sans anneau blanc.
    expect(Math.min(...frame.at(cx, cy - r - 12 * sx))).toBeLessThan(200)
    const ox = (other.x - other.display.x + other.size / 2) * sx
    const oy = (other.y - other.display.y - 2) * sy
    expect(Math.min(...frame.at(ox, oy))).toBeLessThan(200)
  }
  check(1.5, before, after)
  check(4.2, after, before)
  if (process.env['SARGO_E2E_APERCU']) {
    spawnSync(ffmpeg, [
      '-y',
      '-v',
      'error',
      '-ss',
      '4.2',
      '-i',
      file,
      '-frames:v',
      '1',
      process.env['SARGO_E2E_APERCU'],
    ])
  }

  await ready.getByRole('button', { name: 'Refaire un enregistrement' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  rmSync(file)
})

test('annuler et supprimer : aucun fichier conservé', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  await controls.waitForTimeout(1500)
  await controls.getByRole('button', { name: 'Annuler et supprimer' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  expect(mp4Files()).toHaveLength(1)
  await expect.poll(() => readdirSync(join(videosDir, '.en-cours'))).toEqual([])
})

test('Échap pendant le compte à rebours annule', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await expect(countdown.getByText('Passer', { exact: true })).toBeVisible()
  // Espace met en pause (le compte à rebours ne se termine pas pendant le test).
  await countdown.keyboard.press('Space')
  await expect(countdown.getByText('Cliquez n’importe où pour reprendre')).toBeVisible()
  // La fenêtre se ferme dès l'appui : on n'attend pas le relâchement de la touche.
  await countdown.keyboard.down('Escape').catch(() => undefined)
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  expect(
    await app.evaluate(
      ({ BrowserWindow }) =>
        BrowserWindow.getAllWindows().filter((w) =>
          w.webContents.getURL().includes('compte-a-rebours'),
        ).length,
    ),
  ).toBe(0)
})

/** Enregistre ~2,5 s depuis la barre (compte à rebours passé), puis renvoie le MP4. */
async function recordFromBar(prepare?: () => Promise<void>) {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  await prepare?.()
  await controls.waitForTimeout(2500)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  const file = join(videosDir, mp4Files().sort().at(-1)!)
  await ready.getByRole('button', { name: 'Refaire un enregistrement' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  return file
}

test('mode Zone : seule la zone est enregistrée, avec la bulle à l’intérieur', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('radio', { name: 'Zone' }).click()
  const picker = await windowFor('/enregistreur/zone')
  await expect(picker.getByText('Faites glisser pour choisir la zone à enregistrer')).toBeVisible()
  await picker.mouse.move(200, 150)
  await picker.mouse.down()
  await picker.mouse.move(600, 400)
  await picker.mouse.move(1000, 650)
  await picker.mouse.up()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  await expect(launcher.getByRole('radio', { name: 'Zone' })).toHaveAccessibleDescription(
    '800 × 500',
  )

  let bubble: Awaited<ReturnType<typeof bubbleOnScreen>> | null = null
  const file = await recordFromBar(async () => {
    // Contour de la zone pendant l'enregistrement.
    await windowFor('/enregistreur/cadre')
    await hideBubbleWindow()
    bubble = await bubbleOnScreen()
  })
  expect(probe(file).info).toMatch(/, 800x500/)
  // Bulle dans la zone (en bas à gauche), dessinée par la composition.
  const b = bubble!
  const frame = frameAt(file, 1.5)
  const cx = b.x - 200 + b.size / 2
  const cy = b.y - 150 + b.size / 2
  expect(cx).toBeLessThan(400)
  expect(Math.min(...frame.at(cx, cy - b.size / 2 - 2))).toBeGreaterThan(200)
  expect(Math.max(...frame.at(cx, cy))).toBeGreaterThan(40)
  rmSync(file)
  await launcher.getByRole('radio', { name: 'Écran' }).click()
})

/** Réglages de la bulle remis à leurs valeurs par défaut (tests suivants). */
async function resetBubble() {
  const launcher = await windowFor('/lanceur')
  await launcher.evaluate(() =>
    window.sargo.call('settings.update', {
      bubble: { size: 184, shape: 'circle', filter: 'none', background: { kind: 'none' } },
    }),
  )
}

test('réglages de la bulle : taille, forme, fond, masquer la caméra', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  const bubble = await windowFor('/enregistreur/bulle')
  const face = bubble.getByRole('img', { name: 'Aperçu de la caméra' })
  await expect(face).toHaveCSS('width', '184px')

  // Panneau sous la bulle (captures de référence) : curseur de taille, puis formes ; le
  // visage grandit, la fenêtre suit (haut du visage au même endroit).
  const tools = bubble.getByRole('region', { name: 'Taille et forme de la bulle' })
  const top = async () => (await bubbleOnScreen()).y
  const before = await top()
  await tools.getByRole('slider', { name: 'Taille de la bulle' }).fill('300')
  await expect(face).toHaveCSS('width', '300px')
  await expect.poll(async () => (await bubbleOnScreen()).size).toBe(300)
  expect(await top()).toBe(before)
  // Au survol, le panneau apparaît 6 px sous le visage.
  await face.hover()
  await expect(tools).toHaveCSS('opacity', '1')
  await expect
    .poll(async () => {
      const f = (await face.boundingBox())!
      return Math.round((await tools.boundingBox())!.y - (f.y + f.height))
    })
    .toBe(6)

  // Formes, puis réglages de la caméra : arrière-plan, miroir.
  await tools.getByRole('radio', { name: 'Portrait' }).click()
  await tools.getByRole('button', { name: 'Réglages de la caméra' }).click()
  const panel = tools
  await expect(face).toHaveCSS('width', '226px')
  await expect(face).toHaveCSS('height', '400px')
  await panel.getByRole('button', { name: 'Flou fort' }).click()
  await expect(panel.getByRole('button', { name: 'Flou fort' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await panel.getByRole('button', { name: 'Fond noir' }).click()
  await expect(panel.getByRole('button', { name: 'Fond noir' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  // Détourage chargé (moteur et modèle livrés avec l'application, hors connexion).
  await expect(panel.getByText('Préparation du détourage…')).toHaveCount(0, { timeout: 20_000 })
  await expect(panel.getByText(/ne sont pas disponibles/)).toHaveCount(0)
  const { violations } = await new AxeBuilder({ page: bubble }).setLegacyMode(true).analyze()
  expect(
    violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([])
  const saved = await launcher.evaluate(() => window.sargo.call('settings.get'))
  expect(saved.ok && saved.data.bubble).toEqual({
    size: 300,
    shape: 'portrait',
    filter: 'none',
    background: { kind: 'color', color: '#0A0A0A' },
  })

  // Caméra masquée pendant l'enregistrement : la bulle se réduit à un bouton, puis revient.
  await bubble.evaluate(() => window.sargo.recorder.setBubbleHidden(true))
  const show = bubble.getByRole('button', { name: 'Afficher la caméra' })
  await expect(show).toBeVisible()
  await expect(face).toBeHidden()
  await show.click()
  await expect(face).toBeVisible()

  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  rmSync(join(videosDir, mp4Files().sort().at(-1)!))
  await ready.getByRole('button', { name: 'Refaire un enregistrement' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  await resetBubble()
})

test('bulle portrait sur fond de couleur détouré, puis masquée : telle quelle dans la vidéo', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.evaluate(() =>
    window.sargo.call('settings.update', {
      bubble: {
        size: 240,
        shape: 'portrait',
        filter: 'none',
        background: { kind: 'color', color: '#FF00FF' },
      },
    }),
  )
  let b: Awaited<ReturnType<typeof bubbleOnScreen>> | null = null
  const file = await recordFromBar(async () => {
    const page = await windowFor('/enregistreur/bulle')
    await hideBubbleWindow()
    await expect.poll(async () => (await bubbleOnScreen()).height).toBe(320)
    b = await bubbleOnScreen()
    await page.waitForTimeout(3000)
    await page.evaluate(() => window.sargo.recorder.setBubbleHidden(true))
  })
  await resetBubble()
  const bubble = b!
  expect(bubble.size).toBe(180)

  const isMagenta = ([r, g, bl]: [number, number, number]) => r > 170 && g < 100 && bl > 170
  const frame = frameAt(file, 2.4)
  const sx = frame.width / bubble.display.width
  const sy = frame.height / bubble.display.height
  const left = (bubble.x - bubble.display.x) * sx
  const top = (bubble.y - bubble.display.y) * sy
  const w = bubble.size * sx
  const h = bubble.height * sy
  // Fond de couleur partout où le modèle ne voit personne (image factice de la caméra).
  const points: [number, number][] = []
  for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) points.push([i / 5, j / 5])
  const filled = points.filter(([fx, fy]) => isMagenta(frame.at(left + fx * w, top + fy * h)))
  expect(filled.length).toBeGreaterThanOrEqual(12)
  // Forme portrait : l'écran à côté du visage, à la hauteur de son centre ; anneau blanc en haut.
  expect(isMagenta(frame.at(left - 12 * sx, top + h / 2))).toBe(false)
  expect(isMagenta(frame.at(left + w + 12 * sx, top + h / 2))).toBe(false)
  expect(Math.min(...frame.at(left + w / 2, top - 2 * sy))).toBeGreaterThan(200)

  // Caméra masquée : plus de bulle dans la vidéo.
  const duration = probe(file).video
  const end = frameAt(file, duration - 0.6)
  expect(isMagenta(end.at(left + w / 2, top + h / 2))).toBe(false)
  rmSync(file)
})

test('mode Fenêtre : choix par vignette, seule la fenêtre est enregistrée', async () => {
  await app.evaluate(async ({ BrowserWindow }) => {
    const w = new BrowserWindow({
      x: 300,
      y: 200,
      width: 640,
      height: 400,
      frame: false,
      title: 'Fenêtre de test',
      backgroundColor: '#D02020',
    })
    await w.loadURL(
      'data:text/html;charset=utf-8,<meta charset="utf-8"><title>Fenêtre de test</title><body style="background:%23D02020">',
    )
  })
  // Sans gestionnaire de fenêtres (Xvfb nu), X11 ne liste aucune fenêtre : la CI lance openbox.
  const listed = await app.evaluate(async ({ desktopCapturer }) =>
    (await desktopCapturer.getSources({ types: ['window'] })).some(
      (s) => s.name === 'Fenêtre de test',
    ),
  )
  test.skip(!listed, 'Aucun gestionnaire de fenêtres : fenêtres non listées par le système.')
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Caméra', exact: true }).click()
  await launcher.getByRole('radio', { name: 'Fenêtre' }).click()
  const picker = launcher.getByRole('dialog', { name: 'Choisir ce qui est enregistré' })
  const option = picker.getByRole('radio', { name: 'Fenêtre de test' })
  await expect(option).toBeVisible({ timeout: 10_000 })
  await expect(option.locator('img')).toHaveAttribute('src', /^data:image\/png/)
  await option.click()
  await expect(picker).toBeHidden()
  await expect(launcher.getByRole('radio', { name: 'Fenêtre' })).toHaveAccessibleDescription(
    'Fenêtre de test',
  )

  const file = await recordFromBar()
  const frame = frameAt(file, 1.2)
  expect(Math.abs(frame.width - 640)).toBeLessThanOrEqual(2)
  expect(Math.abs(frame.height - 400)).toBeLessThanOrEqual(2)
  const [r, g, bl] = frame.at(frame.width / 2, frame.height / 2)
  expect(r).toBeGreaterThan(150)
  expect(g).toBeLessThan(80)
  expect(bl).toBeLessThan(80)
  rmSync(file)

  await app.evaluate(({ BrowserWindow }) => {
    BrowserWindow.getAllWindows()
      .find((w) => w.getTitle() === 'Fenêtre de test')
      ?.destroy()
  })
  await launcher.getByRole('radio', { name: 'Écran' }).click()
  await launcher.getByRole('button', { name: 'Caméra', exact: true }).click()
  await expect(launcher.getByRole('button', { name: 'Caméra', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('mode Fenêtre au survol : écran visible, fenêtre teintée, puis repérée', async () => {
  // Liste des fenêtres du système simulée (Linux n'en donne pas) : la fenêtre de test.
  await app.evaluate(async ({ BrowserWindow }) => {
    ;(globalThis as { sargoE2eWindows?: boolean }).sargoE2eWindows = true
    const w = new BrowserWindow({
      x: 300,
      y: 200,
      width: 640,
      height: 400,
      frame: false,
      title: 'Fenêtre de test',
      backgroundColor: '#D02020',
    })
    await w.loadURL(
      'data:text/html;charset=utf-8,<meta charset="utf-8"><title>Fenêtre de test</title><body style="background:%23D02020">',
    )
  })
  const listed = await app.evaluate(async ({ desktopCapturer }) =>
    (await desktopCapturer.getSources({ types: ['window'] })).some(
      (s) => s.name === 'Fenêtre de test',
    ),
  )
  test.skip(!listed, 'Aucun gestionnaire de fenêtres : fenêtres non listées par le système.')
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('radio', { name: 'Fenêtre' }).click()

  // Choix : fenêtre transparente, l'écran et ses fenêtres restent visibles dessous.
  const pick = await windowFor('/enregistreur/fenetres')
  const transparent = 'rgba(0, 0, 0, 0)'
  await expect(pick.locator('html')).toHaveCSS('background-color', transparent)
  await expect(pick.locator('body')).toHaveCSS('background-color', transparent)
  const origin = await pick.evaluate(() => [window.screenX, window.screenY])
  await pick.mouse.move(300 + 320 - origin[0]!, 200 + 200 - origin[1]!)
  const label = pick.getByText('Choisir « Fenêtre de test »')
  await expect(label).toBeVisible()
  // Fenêtre survolée : teintée, entourée, à sa place exacte.
  const target = label.locator('xpath=../..')
  await expect(target).toHaveCSS('background-color', 'rgba(10, 10, 10, 0.24)')
  expect(await target.boundingBox()).toEqual({
    x: 300 - origin[0]!,
    y: 200 - origin[1]!,
    width: 640,
    height: 400,
  })
  await pick.screenshot({ path: test.info().outputPath('choix-fenetre.png') })
  // Le clic choisit la fenêtre et ferme aussitôt le choix (d'où l'erreur ignorée).
  await pick.mouse.down()
  await pick.mouse.up().catch(() => {})

  // Fenêtre choisie : contour et nom autour d'elle, tant que la barre est ouverte.
  const mark = await windowFor('/enregistreur/fenetre-choisie')
  await expect(mark.getByText('Fenêtre de test')).toBeVisible()
  await expect(mark.locator('body')).toHaveCSS('background-color', transparent)
  const markBounds = () =>
    app.evaluate(({ BrowserWindow }) => {
      const w = BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().endsWith('#/enregistreur/fenetre-choisie'),
      )
      return w?.isVisible() ? w.getBounds() : null
    })
  await expect.poll(markBounds).toEqual({ x: 292, y: 178, width: 656, height: 430 })
  await expect(launcher.getByRole('radio', { name: 'Fenêtre' })).toHaveAccessibleDescription(
    'Fenêtre de test',
  )
  await mark.screenshot({ path: test.info().outputPath('fenetre-choisie.png') })
  // La fenêtre bouge : le contour la suit.
  await app.evaluate(({ BrowserWindow }) => {
    BrowserWindow.getAllWindows()
      .find((w) => w.getTitle() === 'Fenêtre de test')
      ?.setBounds({ x: 400, y: 260, width: 640, height: 400 })
  })
  await expect.poll(markBounds).toEqual({ x: 392, y: 238, width: 656, height: 430 })

  // Autre mode : plus de repère.
  await launcher.getByRole('radio', { name: 'Écran' }).click()
  await expect.poll(markBounds).toBeNull()
  await app.evaluate(({ BrowserWindow }) => {
    ;(globalThis as { sargoE2eWindows?: boolean }).sargoE2eWindows = false
    BrowserWindow.getAllWindows()
      .find((w) => w.getTitle() === 'Fenêtre de test')
      ?.destroy()
  })
})

async function openOption(name: string) {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await launcher
    .getByRole('dialog', { name: 'Plus d’options' })
    .getByRole('button', { name })
    .click()
  return launcher
}

const axeViolations = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).setLegacyMode(true).analyze()
  return violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

test('notes de l’orateur : sections, défilement automatique, enregistrées', async () => {
  await openOption('Notes de l’orateur')
  const notes = await windowFor('/enregistreur/notes')
  // Aucune note : la fenêtre s'ouvre sur l'éditeur.
  const editor = notes.getByRole('textbox', { name: 'Texte des notes' })
  await expect(editor).toBeVisible()
  const long = Array.from({ length: 40 }, (_, i) => `Phrase ${i + 1} à dire calmement.`).join('\n')
  await editor.fill(`# Introduction\nBonjour à tous.\n\n# Démonstration\n${long}`)
  await notes.getByRole('button', { name: 'Terminer' }).click()
  await expect(notes.getByRole('heading', { name: 'Introduction', level: 2 })).toBeVisible()
  await expect(notes.getByRole('heading', { name: 'Démonstration', level: 2 })).toBeVisible()
  await expect(notes.getByText('Bonjour à tous.')).toBeVisible()
  expect(await axeViolations(notes)).toEqual([])

  // Défilement automatique à la vitesse maximale, puis pause.
  await notes.getByRole('slider', { name: 'Vitesse du défilement' }).fill('10')
  const reader = notes.getByLabel('Texte des notes')
  await notes.getByRole('button', { name: 'Lancer le défilement' }).click()
  await expect
    .poll(() => reader.evaluate((el) => el.scrollTop), { timeout: 5000 })
    .toBeGreaterThan(60)
  await notes.getByRole('button', { name: 'Mettre le défilement en pause' }).click()
  const stopped = await reader.evaluate((el) => el.scrollTop)
  await notes.waitForTimeout(400)
  expect(await reader.evaluate((el) => el.scrollTop)).toBe(stopped)

  // Notes et vitesse gardées dans le profil.
  await expect
    .poll(() => notes.evaluate(() => window.sargo.notes.get()))
    .toMatchObject({ speed: 10, text: expect.stringContaining('# Démonstration') })
  // Fenêtre flottante au premier plan, protégée de la capture comme la bulle (la protection
  // n'existe pas sous Linux).
  const state = await app.evaluate(({ BrowserWindow }) => {
    const w = BrowserWindow.getAllWindows().find((x) =>
      x.webContents.getURL().endsWith('#/enregistreur/notes'),
    )
    return { onTop: w?.isAlwaysOnTop(), protectedFromCapture: w?.isContentProtected() }
  })
  expect(state.onTop).toBe(true)
  if (process.platform !== 'linux') expect(state.protectedFromCapture).toBe(true)
  await notes.getByRole('button', { name: 'Fermer les notes' }).click()
  await expect.poll(() => isWindowVisible('/enregistreur/notes')).toBe(false)
})

test('réglages d’enregistrement depuis la barre : ceux de l’écran 9', async () => {
  const launcher = await openOption('Réglages d’enregistrement')
  const panel = launcher.getByRole('dialog', { name: 'Réglages d’enregistrement' })
  const read = () =>
    JSON.parse(readFileSync(join(dataDir, 'reglages.json'), 'utf8')) as {
      countdown: boolean
      quality: string
    }
  await panel.getByRole('switch', { name: 'Compte à rebours de 3 s' }).click()
  await expect.poll(() => read().countdown).toBe(false)
  await panel.getByRole('radio', { name: '720p' }).click()
  await expect.poll(() => read().quality).toBe('720')
  expect(await axeViolations(launcher)).toEqual([])
  await panel.getByRole('switch', { name: 'Compte à rebours de 3 s' }).click()
  await panel.getByRole('radio', { name: 'Auto' }).click()
  await expect.poll(() => read()).toMatchObject({ countdown: true, quality: 'auto' })
  await launcher.keyboard.press('Escape')
})

test('fond dégradé derrière une zone : image 16:9, zone au centre', async () => {
  const launcher = await openOption('Fond')
  const panel = launcher.getByRole('dialog', { name: 'Fond' })
  await panel.getByRole('button', { name: 'Dégradé braise' }).click()
  await panel.getByRole('slider', { name: 'Marge' }).fill('10')
  await expect(panel.getByRole('button', { name: 'Dégradé braise' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(await axeViolations(launcher)).toEqual([])
  await launcher.keyboard.press('Escape')

  // Zone gardée du test précédent (800 × 500), sans caméra.
  const camera = launcher.getByRole('button', { name: 'Caméra', exact: true })
  if ((await camera.getAttribute('aria-pressed')) === 'true') await camera.click()
  await launcher.getByRole('radio', { name: 'Zone' }).click()
  await expect(launcher.getByRole('radio', { name: 'Zone' })).toHaveAccessibleDescription(
    '800 × 500',
  )

  const file = await recordFromBar(async () => {
    // Notes ouvertes pendant l'enregistrement, depuis les contrôles.
    const controls = await windowFor('/enregistreur/controles')
    const button = controls.getByRole('button', { name: 'Notes de l’orateur' })
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await windowFor('/enregistreur/notes')
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'false')
  })
  // 500 px de haut + 10 % de marge en haut et en bas : 626 px, au format 16:9.
  expect(probe(file).info).toMatch(/, 1112x626/)
  const frame = frameAt(file, 1.5)
  for (const [x, y] of [
    [6, 6],
    [556, 20],
    [1100, 600],
    [40, 313],
  ] as const) {
    const [r, g, b] = frame.at(x, y)
    expect(r, `rouge en ${x},${y}`).toBeGreaterThan(120)
    expect(g, `vert en ${x},${y}`).toBeLessThan(90)
    expect(b, `bleu en ${x},${y}`).toBeLessThan(90)
  }
  rmSync(file)

  // Image fournie « Nuit » (halftone bleu à droite, noir à gauche), filmée telle quelle.
  await openOption('Fond')
  const images = launcher.getByRole('dialog', { name: 'Fond' }).getByRole('group', {
    name: 'Images',
  })
  expect(
    await images.getByRole('button').evaluateAll((els) => els.map((e) => e.ariaLabel)),
  ).toEqual(['Image trame', 'Image ciel', 'Image acier', 'Image pêche', 'Image nuit'])
  await images.getByRole('button', { name: 'Image nuit' }).click()
  await expect(images.getByRole('button', { name: 'Image nuit' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await launcher.keyboard.press('Escape')
  const night = await recordFromBar()
  const nightFrame = frameAt(night, 1.5)
  const [lr, lg, lb] = nightFrame.at(60, 313)
  expect(Math.max(lr!, lg!, lb!), 'gauche sombre').toBeLessThan(60)
  // Points bleus de la trame : au moins un pixel nettement bleu autour de chaque point.
  for (const [x, y] of [
    [1090, 500],
    [980, 100],
  ] as const) {
    let blue = -255
    for (let dx = -9; dx <= 9; dx += 3)
      for (let dy = -9; dy <= 9; dy += 3) {
        const [r, , b] = nightFrame.at(x + dx, y + dy)
        blue = Math.max(blue, b! - r!)
      }
    expect(blue, `trame bleue en ${x},${y}`).toBeGreaterThan(45)
  }
  rmSync(night)

  // Remise à zéro : pas de fond, mode Écran, caméra allumée.
  await openOption('Fond')
  await launcher
    .getByRole('dialog', { name: 'Fond' })
    .getByRole('button', { name: 'Aucun' })
    .click()
  await launcher.keyboard.press('Escape')
  await launcher.getByRole('radio', { name: 'Écran' }).click()
  await camera.click()
  await expect(camera).toHaveAttribute('aria-pressed', 'true')
})

test('clics surlignés dans la vidéo ; options absentes sous Linux', async () => {
  const launcher = await openOption('Réglages d’enregistrement')
  const panel = launcher.getByRole('dialog', { name: 'Réglages d’enregistrement' })
  if (process.platform === 'linux') {
    // Ni son de l'ordinateur ni icônes du bureau sous Linux.
    await expect(panel.getByRole('switch', { name: 'Son de l’ordinateur' })).toHaveCount(0)
    await expect(panel.getByRole('switch', { name: 'Masquer les icônes du bureau' })).toHaveCount(0)
  }
  await panel.getByRole('switch', { name: 'Surligner les clics' }).click()
  await expect(panel.getByRole('switch', { name: 'Surligner les clics' })).toHaveAttribute(
    'aria-checked',
    'true',
  )
  expect(await axeViolations(launcher)).toEqual([])
  await launcher.keyboard.press('Escape')

  // Écran entier, sans caméra : l'image passe par le compositeur pour les clics.
  const camera = launcher.getByRole('button', { name: 'Caméra', exact: true })
  if ((await camera.getAttribute('aria-pressed')) === 'true') await camera.click()
  const display = await app.evaluate(({ screen }) => screen.getPrimaryDisplay().bounds)
  const at = { x: Math.round(display.width * 0.3), y: Math.round(display.height * 0.3) }
  const file = await recordFromBar(async () => {
    // Clic simulé toutes les 150 ms (l'onde dure 0,6 s) pendant l'enregistrement.
    for (let i = 0; i < 14; i++) {
      await app.evaluate(
        (_e, p) =>
          (globalThis as { __sargoClick?: (x: number, y: number) => void }).__sargoClick?.(
            p.x,
            p.y,
          ),
        at,
      )
      await new Promise((r) => setTimeout(r, 150))
    }
  })
  const frame = frameAt(file, 1.2)
  const [r, g, b] = frame.at(
    (at.x * frame.width) / display.width,
    (at.y * frame.height) / display.height,
  )
  expect(r - g, `clic surligné (${r}, ${g}, ${b})`).toBeGreaterThan(25)
  expect(r - b).toBeGreaterThan(25)
  rmSync(file)

  await openOption('Réglages d’enregistrement')
  await launcher
    .getByRole('dialog', { name: 'Réglages d’enregistrement' })
    .getByRole('switch', { name: 'Surligner les clics' })
    .click()
  await launcher.keyboard.press('Escape')
  await camera.click()
  await expect(camera).toHaveAttribute('aria-pressed', 'true')
})

test('zoom sur les clics : désactivé par défaut, clics notés pour le montage', async () => {
  const launcher = await openOption('Réglages d’enregistrement')
  const panel = launcher.getByRole('dialog', { name: 'Réglages d’enregistrement' })
  const zoomSwitch = panel.getByRole('switch', { name: 'Zoom sur les clics' })
  await expect(zoomSwitch).toHaveAttribute('aria-checked', 'false')
  await zoomSwitch.click()
  await expect(zoomSwitch).toHaveAttribute('aria-checked', 'true')
  await expect(
    panel.getByText('Les zooms vous sont proposés au montage de la vidéo.'),
  ).toBeVisible()
  expect(await axeViolations(launcher)).toEqual([])
  await launcher.keyboard.press('Escape')

  const camera = launcher.getByRole('button', { name: 'Caméra', exact: true })
  if ((await camera.getAttribute('aria-pressed')) === 'true') await camera.click()
  const display = await app.evaluate(({ screen }) => screen.getPrimaryDisplay().bounds)
  const at = { x: Math.round(display.width * 0.75), y: Math.round(display.height * 0.25) }
  const click = () =>
    app.evaluate(
      (_e, p) =>
        (globalThis as { __sargoClick?: (x: number, y: number) => void }).__sargoClick?.(p.x, p.y),
      at,
    )
  const file = await recordFromBar(async () => {
    await new Promise((r) => setTimeout(r, 600))
    await click()
    await new Promise((r) => setTimeout(r, 300))
    await click()
  })
  const videos = await launcher.evaluate(
    async () =>
      await window.sargo.call('videos.list', {}).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
  )
  const video = videos.find((v) => v.fileName === basename(file))!
  expect(video).toBeTruthy()
  const saved = await launcher.evaluate(
    async (id) =>
      await window.sargo.call('montage.clicks', id).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
    video.id,
  )
  expect(saved.reviewed).toBe(false)
  expect(saved.clicks).toHaveLength(2)
  for (const c of saved.clicks) {
    // Écran entier : position telle quelle, instant dans la vidéo.
    expect(c.x).toBeCloseTo(0.75, 2)
    expect(c.y).toBeCloseTo(0.25, 2)
    expect(c.t).toBeGreaterThan(0)
    expect(c.t).toBeLessThan(video.durationMs)
  }
  expect(saved.clicks[1]!.t - saved.clicks[0]!.t).toBeGreaterThan(200)
  rmSync(file)

  await openOption('Réglages d’enregistrement')
  await launcher
    .getByRole('dialog', { name: 'Réglages d’enregistrement' })
    .getByRole('switch', { name: 'Zoom sur les clics' })
    .click()
  await launcher.keyboard.press('Escape')
  await camera.click()
  await expect(camera).toHaveAttribute('aria-pressed', 'true')
})

test('repères pendant l’enregistrement : chapitres de la vidéo', async () => {
  const file = await recordFromBar(async () => {
    const controls = await windowFor('/enregistreur/controles')
    await controls.waitForTimeout(500)
    await controls.getByRole('button', { name: 'Ajouter un repère' }).click()
    await expect(controls.getByRole('status')).toHaveText('Repère 1 ajouté')
    await controls.waitForTimeout(1200)
    // Même chemin que le raccourci ⌥⇧M / Ctrl+Maj+M (les tests ne pressent pas de touches globales).
    expect(await controls.evaluate(() => window.sargo.recorder.marker())).toBe(2)
    await expect(controls.getByRole('status')).toHaveText('Repère 2 ajouté')
    // Barre flottante : la règle des repères de page ne s'applique pas, seule la barre est vérifiée.
    const { violations } = await new AxeBuilder({ page: controls })
      .include('[role="toolbar"]')
      .setLegacyMode(true)
      .analyze()
    expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([])
  })
  const launcher = await windowFor('/lanceur')
  const videos = await launcher.evaluate(
    async () =>
      await window.sargo.call('videos.list', {}).then((r) => {
        if (!r.ok) throw new Error(r.error.message)
        return r.data
      }),
  )
  const video = videos.find((v) => v.fileName === basename(file))!
  expect(video.chapters.map((c) => c.title)).toEqual(['Repère 1', 'Repère 2'])
  const [a, b] = video.chapters
  expect(a!.t).toBeGreaterThan(0)
  expect(b!.t - a!.t).toBeGreaterThan(1000)
  expect(b!.t).toBeLessThanOrEqual(video.durationMs)
  // Hors enregistrement : pas de repère.
  expect(await launcher.evaluate(() => window.sargo.recorder.marker())).toBeNull()
  rmSync(file)
})

test('micro pendant l’enregistrement : vu-mètre et alerte « Micro muet ? »', async () => {
  const file = await recordFromBar(async () => {
    const controls = await windowFor('/enregistreur/controles')
    const meter = controls.getByRole('meter', { name: 'Niveau du micro' })
    await expect(meter).toBeVisible()
    // Micro factice de Chromium : un bip par seconde allume le vu-mètre.
    await expect
      .poll(async () => Number(await meter.getAttribute('aria-valuenow')), { timeout: 10_000 })
      .toBeGreaterThan(0)
    const fitted = () =>
      controls.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
    await expect.poll(fitted).toBe(true)
    await controls.screenshot({ path: test.info().outputPath('vu-metre.png') })
    await controls.getByRole('button', { name: 'Pause' }).click()
    // En pause, plus aucun niveau n'arrive : 8 s de silence numérique simulées.
    await app.evaluate(({ BrowserWindow }) => {
      const win = BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().endsWith('/enregistreur/controles'),
      )
      for (let i = 0; i < 41; i++) win?.webContents.send('recorder:micLevel', 0)
    })
    await expect(controls.getByRole('alert')).toHaveText('Micro muet ?')
    await expect(meter).toBeHidden()
    await expect.poll(fitted).toBe(true)
    await controls.screenshot({ path: test.info().outputPath('micro-muet.png') })
    const { violations } = await new AxeBuilder({ page: controls })
      .include('[role="toolbar"]')
      .setLegacyMode(true)
      .analyze()
    expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([])
    // Le son revient : l'alerte disparaît.
    await controls.getByRole('button', { name: 'Reprendre' }).click()
    await expect(controls.getByRole('alert')).toBeEmpty({ timeout: 10_000 })
    await expect(meter).toBeVisible()
  })
  rmSync(file)
})

test('rogner la fin pendant l’enregistrement : le passage est retiré de la vidéo', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  const startedAt = Date.now()
  await controls.waitForTimeout(5000)
  await controls.getByRole('button', { name: 'Revenir en arrière et rogner' }).click()
  const trimFrom = Date.now()
  const trim = await windowFor('/enregistreur/rogner')
  const dialog = trim.getByRole('dialog', { name: 'Rogner la fin de l’enregistrement' })
  await expect(dialog).toBeVisible()
  // L'enregistrement est en pause pendant le dialogue.
  await expect(controls.getByRole('button', { name: 'Reprendre' })).toBeVisible()
  // Aperçu : l'image en cours de la prise.
  await expect(dialog.locator('img')).toHaveAttribute('src', /^data:image\/jpeg;base64,/)
  const slider = dialog.getByRole('slider', { name: 'Durée à rogner' })
  await slider.fill('3')
  await expect(dialog.getByText('3 s', { exact: true })).toBeVisible()
  expect(await axeViolations(trim)).toEqual([])
  await dialog.getByRole('button', { name: 'Rogner' }).click()
  await expect(trim.getByRole('status')).toContainText('3 s rognées')
  await expect(controls.getByRole('timer')).toHaveText(/^0:0[12]$/)
  // Récupérable : « Rétablir », puis 2 s seulement.
  await trim.getByRole('button', { name: 'Rétablir' }).click()
  await slider.fill('2')
  await dialog.getByRole('button', { name: 'Rogner' }).click()
  await expect(trim.getByRole('status')).toContainText('2 s rognées')
  await trim.getByRole('button', { name: 'Reprendre l’enregistrement' }).click()
  const trimTo = Date.now()
  await expect.poll(() => isWindowVisible('/enregistreur/rogner')).toBe(false)
  await expect(controls.getByRole('button', { name: 'Pause' })).toBeVisible()
  await controls.waitForTimeout(2000)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const recorded = (Date.now() - startedAt - (trimTo - trimFrom)) / 1000

  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  const file = join(videosDir, mp4Files().sort().at(-1)!)
  const { video, audio } = probe(file)
  // ≈ 5 s + 2 s enregistrées, 2 s rognées : ≈ 5 s (latences de la CI comprises).
  expect(video).toBeGreaterThan(recorded - 2 - 1.2)
  expect(video).toBeLessThan(recorded - 2 + 1.2)
  expect(Math.abs(video - audio)).toBeLessThan(0.3)
  await ready.getByRole('button', { name: 'Refaire un enregistrement' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  rmSync(file)
})

test('dessiner à l’écran : le tracé est dans la vidéo, les outils se ferment avec l’enregistrement', async () => {
  const launcher = await windowFor('/lanceur')
  const camera = launcher.getByRole('button', { name: 'Caméra', exact: true })
  if ((await camera.getAttribute('aria-pressed')) === 'true') await camera.click()
  const display = await app.evaluate(({ screen }) => screen.getPrimaryDisplay().bounds)
  const center = { x: Math.round(display.width / 2), y: Math.round(display.height / 2) }
  const file = await recordFromBar(async () => {
    const controls = await windowFor('/enregistreur/controles')
    const pen = controls.getByRole('button', { name: 'Dessiner à l’écran' })
    await pen.click()
    await expect(pen).toHaveAttribute('aria-pressed', 'true')
    const tools = await windowFor('/enregistreur/outils')
    const bar = tools.getByRole('toolbar', { name: 'Outils de dessin' })
    await expect(bar.getByRole('button', { name: 'Stylo' })).toHaveAttribute('aria-pressed', 'true')
    await expect(bar.getByRole('button', { name: 'Rouge' })).toHaveAttribute('aria-pressed', 'true')
    await bar.getByRole('button', { name: 'Flèche' }).click()
    await expect(bar.getByRole('button', { name: 'Flèche' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await bar.getByRole('button', { name: 'Stylo' }).click()
    // Trait blanc : bien distinct du fond d'écran (dégradé Braise).
    await bar.getByRole('button', { name: 'Blanc' }).click()
    expect(await axeViolations(tools)).toEqual([])
    const layer = await windowFor('/enregistreur/dessin')
    // Trait épais : plusieurs passages horizontaux au milieu de l'écran.
    for (let dy = -6; dy <= 6; dy += 3) {
      await layer.mouse.move(center.x - 150, center.y + dy)
      await layer.mouse.down()
      await layer.mouse.move(center.x + 150, center.y + dy, { steps: 10 })
      await layer.mouse.up()
    }
    // Le tracé reste filmé jusqu'à l'arrêt (transmis au compositeur).
    await layer.waitForTimeout(1200)
  })
  expect(await isWindowVisible('/enregistreur/dessin')).toBe(false)
  expect(await isWindowVisible('/enregistreur/outils')).toBe(false)
  const frame = frameAt(file, Math.max(0.5, probe(file).video - 0.6))
  const [r, g, b] = frame.at(
    (center.x * frame.width) / display.width,
    (center.y * frame.height) / display.height,
  )
  expect(Math.min(r, g, b), `tracé blanc (${r}, ${g}, ${b})`).toBeGreaterThan(200)
  rmSync(file)
  await camera.click()
  await expect(camera).toHaveAttribute('aria-pressed', 'true')
})

test('zones floutées : choisies depuis la barre, floutées dans la vidéo', async () => {
  const launcher = await openOption('Flou')
  const picker = await windowFor('/enregistreur/flou')
  await expect(picker.getByText('Faites glisser pour choisir les zones à flouter')).toBeVisible()
  await picker.mouse.move(100, 100)
  await picker.mouse.down()
  await picker.mouse.move(300, 200)
  await picker.mouse.move(500, 300)
  await picker.mouse.up()
  await expect(picker.getByText('Zone floutée')).toBeVisible()
  await expect(picker.getByRole('button', { name: 'Retirer la zone floutée 1' })).toBeVisible()
  expect(await axeViolations(picker)).toEqual([])
  await picker.getByRole('button', { name: 'Terminé' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await expect(
    launcher.getByRole('dialog', { name: 'Plus d’options' }).getByRole('button', { name: /Flou/ }),
  ).toContainText('1 zone')
  await launcher.keyboard.press('Escape')

  const camera = launcher.getByRole('button', { name: 'Caméra', exact: true })
  if ((await camera.getAttribute('aria-pressed')) === 'true') await camera.click()
  const display = await app.evaluate(({ screen }) => screen.getPrimaryDisplay().bounds)
  const file = await recordFromBar(async () => {
    await windowFor('/enregistreur/zones-floutees')
  })
  const frame = frameAt(file, 1.2)
  const px = (x: number, y: number) =>
    frame.at((x * frame.width) / display.width, (y * frame.height) / display.height)
  // Dans la zone : voile gris clair (rgba(229, 229, 229, 0.75)) sur le fond d'écran flouté,
  // bien plus pâle que le fond (dégradé Braise) juste à côté.
  const [r, g, b] = px(300, 200)
  const [or, og] = px(700, 200)
  expect(Math.min(r, g, b), `zone floutée (${r}, ${g}, ${b})`).toBeGreaterThan(150)
  // Comparaison avec le fond seulement s'il est visible à cet endroit (une fenêtre peut le couvrir).
  if (or - og > 60) expect(r - g).toBeLessThan((or - og) / 2)
  rmSync(file)

  // Remise à zéro : plus aucune zone.
  await openOption('Flou')
  const again = await windowFor('/enregistreur/flou')
  await again.getByRole('button', { name: 'Tout effacer' }).click()
  await again.getByRole('button', { name: 'Terminé' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  await launcher.getByRole('button', { name: 'Plus d’options' }).click()
  await expect(
    launcher.getByRole('dialog', { name: 'Plus d’options' }).getByRole('button', { name: /Flou/ }),
  ).toContainText('Aucune')
  await launcher.keyboard.press('Escape')
  await camera.click()
  await expect(camera).toHaveAttribute('aria-pressed', 'true')
})

test('caméra seule, sans micro', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('radio', { name: 'Caméra seule' }).click()
  await expect(launcher.getByRole('button', { name: /^Écran : / })).toBeHidden()

  // Grand aperçu de la caméra au centre, à la place de la bulle ; plein écran au choix.
  const stage = await windowFor('/enregistreur/camera')
  await expect(stage.getByRole('main', { name: 'Aperçu de la caméra' })).toBeVisible()
  await expect.poll(() => isWindowVisible('/enregistreur/bulle')).toBe(false)
  await expect
    .poll(() => stage.evaluate(() => document.querySelector('video')?.videoWidth ?? 0))
    .toBeGreaterThan(0)
  expect(await axeViolations(stage)).toEqual([])
  await stage.screenshot({ path: test.info().outputPath('camera-seule.png') })
  const stageFillsScreen = () =>
    app.evaluate(({ BrowserWindow, screen }) => {
      const w = BrowserWindow.getAllWindows().find((x) =>
        x.webContents.getURL().endsWith('#/enregistreur/camera'),
      )!
      const b = w.getBounds()
      const d = screen.getDisplayMatching(b).bounds
      return b.width === d.width && b.height === d.height
    })
  await stage.getByRole('button', { name: 'Plein écran' }).click()
  await expect.poll(stageFillsScreen).toBe(true)
  await stage.screenshot({ path: test.info().outputPath('camera-plein-ecran.png') })
  await stage.getByRole('button', { name: 'Quitter le plein écran' }).click()
  await expect.poll(stageFillsScreen).toBe(false)
  await launcher.getByRole('button', { name: 'Micro', exact: true }).click()
  await expect(launcher.getByRole('button', { name: 'Micro', exact: true })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  await launcher.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  // L'aperçu se ferme dès le compte à rebours.
  await expect
    .poll(() =>
      app.windows().some((p) => !p.isClosed() && p.url().endsWith('#/enregistreur/camera')),
    )
    .toBe(false)
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  await controls.waitForTimeout(2000)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  const newest = mp4Files().sort().at(-1)!
  const { video, info } = probe(join(videosDir, newest))
  expect(info).toMatch(/Video: h264/)
  expect(info).not.toMatch(/Audio:/)
  expect(video).toBeGreaterThan(1.2)
  await ready.keyboard.down('Escape').catch(() => undefined)
  await expect.poll(() => isWindowVisible('/enregistreur/pret')).toBe(false)
})
