import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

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

test('lanceur : modes, zone, caméra, micro et vumètre', async () => {
  const launcher = await windowFor('/lanceur')
  const dialog = launcher.getByRole('dialog', { name: 'Sargo Clip — nouvel enregistrement' })
  await expect(dialog).toBeVisible()
  await expect(launcher.getByRole('radio', { name: 'Écran + caméra' })).toHaveAttribute(
    'aria-checked',
    'true',
  )
  await expect(launcher.getByRole('button', { name: /^Zone Plein écran · / })).toBeVisible()
  await expect(launcher.getByRole('button', { name: /^Caméra / })).toBeVisible()
  await expect(launcher.getByRole('button', { name: /^Micro Fake/ })).toBeVisible()
  // Le micro factice émet un bip : le vumètre doit bouger.
  await expect
    .poll(
      async () =>
        Number(
          await launcher
            .getByRole('meter', { name: 'Niveau du micro' })
            .getAttribute('aria-valuenow'),
        ),
      {
        timeout: 10_000,
      },
    )
    .toBeGreaterThan(0)

  // Mode « Écran » : la caméra disparaît ; flèches pour changer de mode.
  await launcher.getByRole('radio', { name: 'Écran + caméra' }).focus()
  await launcher.keyboard.press('ArrowRight')
  await expect(launcher.getByRole('radio', { name: 'Écran', exact: true })).toHaveAttribute(
    'aria-checked',
    'true',
  )
  await expect(launcher.getByRole('button', { name: /^Caméra / })).toBeHidden()
  await launcher.keyboard.press('ArrowLeft')

  // Liste des micros au clavier.
  await launcher.getByRole('button', { name: /^Micro / }).click()
  const list = launcher.getByRole('listbox', { name: 'Micro' })
  await expect(list).toBeVisible()
  await expect(list.getByRole('option', { name: 'Pas de micro' })).toBeVisible()
  await launcher.keyboard.press('Escape')
  await expect(list).toBeHidden()
})

test('enregistrer écran + caméra avec pause → MP4 synchronisé', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Démarrer l’enregistrement' }).click()

  // Compte à rebours : pause au clic, puis « Passer ».
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await expect(countdown.getByRole('button', { name: 'Passer le compte à rebours' })).toBeVisible()
  await countdown
    .getByRole('button', { name: 'Mettre en pause le compte à rebours' })
    .click({ position: { x: 40, y: 40 } })
  await expect(countdown.getByText('Cliquez n’importe où pour reprendre')).toBeVisible()
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()

  // Barre de contrôle et bulle caméra.
  const controls = await windowFor('/enregistreur/controles')
  const bar = controls.getByRole('toolbar', { name: 'Contrôles d’enregistrement' })
  await expect(bar).toBeVisible()
  const bubble = await windowFor('/enregistreur/bulle')
  await expect(bubble.getByRole('group', { name: 'Taille de la bulle' })).toBeAttached()
  await bubble.getByRole('button', { name: 'Taille L' }).click({ force: true })
  await expect(bubble.getByRole('button', { name: 'Taille L' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(await isWindowVisible('/lanceur')).toBe(false)

  await controls.waitForTimeout(3000)
  await bar.getByRole('button', { name: 'Pause' }).click()
  const pausedAt = await bar.getByRole('timer').textContent()
  await controls.waitForTimeout(1500)
  await expect(bar.getByRole('timer')).toHaveText(pausedAt!)
  await bar.getByRole('button', { name: 'Reprendre' }).click()
  await controls.waitForTimeout(2000)
  await bar.getByRole('button', { name: 'Arrêter et terminer' }).click()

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
  // ≈ 5 s enregistrées (3 s + 2 s), la pause de 1,5 s exclue.
  expect(video).toBeGreaterThan(4)
  expect(video).toBeLessThan(6.5)
  // Synchronisation : audio et vidéo de même durée à 0,2 s près.
  expect(Math.abs(video - audio)).toBeLessThan(0.2)

  // « Refaire un enregistrement » rouvre le lanceur, qui liste la vidéo dans « Récentes ».
  await ready.getByRole('button', { name: 'Refaire un enregistrement' }).click()
  await expect.poll(() => isWindowVisible('/lanceur')).toBe(true)
  await expect(launcher.getByRole('list', { name: 'Récentes' }).getByRole('listitem')).toHaveCount(
    1,
  )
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

/** Rond de la bulle à l'écran (fenêtre moins la marge des ombres et le sélecteur de taille). */
async function bubbleOnScreen() {
  return app.evaluate(({ BrowserWindow, screen }) => {
    const win = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith('#/enregistreur/bulle'),
    )!
    const b = win.getBounds()
    const display = screen.getDisplayMatching(b).bounds
    const size = b.width - 48
    return { x: b.x + 24, y: b.y + 24 + 44, size, display }
  })
}

test('la caméra est incrustée par la composition, sans les boutons de la bulle', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('button', { name: 'Démarrer l’enregistrement' }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  const bar = controls.getByRole('toolbar', { name: 'Contrôles d’enregistrement' })
  const bubble = await windowFor('/enregistreur/bulle')
  // Sous Linux, la protection contre la capture est sans effet : la fenêtre de la bulle est
  // vidée, seule la composition peut montrer la caméra dans la vidéo.
  await bubble.addStyleTag({
    content:
      '*{background:transparent!important;box-shadow:none!important} video{visibility:hidden!important}',
  })
  await expect(bubble.locator('video')).toHaveJSProperty('readyState', 4)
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
  await launcher.getByRole('button', { name: 'Démarrer l’enregistrement' }).click()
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
  await launcher.getByRole('button', { name: 'Démarrer l’enregistrement' }).click()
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

test('caméra seule, sans micro', async () => {
  const launcher = await windowFor('/lanceur')
  await launcher.getByRole('radio', { name: 'Caméra', exact: true }).click()
  await expect(launcher.getByRole('button', { name: /^Zone / })).toBeHidden()
  await launcher.getByRole('button', { name: /^Micro / }).click()
  await launcher.getByRole('option', { name: 'Pas de micro' }).click()
  await launcher.getByRole('button', { name: 'Démarrer l’enregistrement' }).click()
  const countdown = await windowFor('/enregistreur/compte-a-rebours')
  await countdown.getByRole('button', { name: 'Passer le compte à rebours' }).click()
  const controls = await windowFor('/enregistreur/controles')
  await controls.waitForTimeout(2000)
  await controls.getByRole('button', { name: 'Arrêter et terminer' }).click()
  const ready = await windowFor('/enregistreur/pret')
  await expect(ready.getByRole('heading', { name: 'Votre vidéo est prête' })).toBeVisible({
    timeout: 60_000,
  })
  expect(mp4Files()).toHaveLength(2)
  const newest = mp4Files().sort().at(-1)!
  const { video, info } = probe(join(videosDir, newest))
  expect(info).toMatch(/Video: h264/)
  expect(info).not.toMatch(/Audio:/)
  expect(video).toBeGreaterThan(1.2)
  await ready.keyboard.down('Escape').catch(() => undefined)
  await expect.poll(() => isWindowVisible('/enregistreur/pret')).toBe(false)
})
