import { _electron as electron, expect, test } from '@playwright/test'
import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

/*
 * Critère de l'étape 4 avec le vrai moteur (Whisper small sur le processeur) : une vidéo
 * parlée de plus de 6 minutes est transcrite, ses sous-titres corrigés puis exportés en .srt.
 * Lent (≈ la durée de la vidéo) : lancé à la demande, pas en intégration continue.
 *   SARGO_WHISPER_MODEL : dossier « whisper-small » déjà téléchargé (fichiers du manifeste)
 *   SARGO_WHISPER_AUDIO : enregistrement parlé en français (wav, mp3…) de plus de 6 minutes
 */
const MODEL = process.env['SARGO_WHISPER_MODEL']
const AUDIO = process.env['SARGO_WHISPER_AUDIO']
test.skip(!MODEL || !AUDIO, 'SARGO_WHISPER_MODEL et SARGO_WHISPER_AUDIO non définis')

const appDir = resolve(__dirname, '../apps/desktop')

function seedModel(target: string) {
  const files = [
    'config.json',
    'generation_config.json',
    'preprocessor_config.json',
    'tokenizer.json',
    'tokenizer_config.json',
    'onnx/encoder_model_quantized.onnx',
    'onnx/decoder_model_merged_quantized.onnx',
  ]
  for (const f of files) {
    mkdirSync(dirname(join(target, f)), { recursive: true })
    try {
      linkSync(join(MODEL!, f), join(target, f))
    } catch {
      copyFileSync(join(MODEL!, f), join(target, f))
    }
  }
  writeFileSync(join(target, '.verifie'), 'test')
}

const srtTime = (t: string) => {
  const [h, m, rest] = t.split(':')
  const [s, ms] = rest!.split(',')
  return ((Number(h) * 60 + Number(m)) * 60 + Number(s)) * 1000 + Number(ms)
}

test('vidéo parlée de 6 min : transcrite sur l’ordinateur, corrigée, exportée en .srt', async () => {
  test.setTimeout(20 * 60_000)
  const dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  const inbox = mkdtempSync(join(tmpdir(), 'sargo-import-'))
  const exportDir = mkdtempSync(join(tmpdir(), 'sargo-export-'))
  seedModel(join(dataDir, 'modeles', 'whisper-small'))
  const ffmpeg: string = createRequire(join(appDir, 'package.json'))('ffmpeg-static')
  const file = join(inbox, 'Relance de facture.mp4')
  const r = spawnSync(ffmpeg, [
    '-hide_banner',
    '-y',
    '-f',
    'lavfi',
    '-i',
    'color=c=gray:size=640x360:rate=15',
    '-i',
    AUDIO!,
    '-shortest',
    '-c:v',
    'libx264',
    '-preset',
    'ultrafast',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    file,
  ])
  if (r.status !== 0) throw new Error(r.stderr.toString())

  const args = [appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  const app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
      SARGO_E2E_SAVE_DIR: exportDir,
    },
  })
  try {
    let main = app.windows().find((p) => /#\/bibliotheque|#\/lanceur/.test(p.url()))
    for (let i = 0; !main && i < 100; i++) {
      await new Promise((res) => setTimeout(res, 100))
      main = app.windows().find((p) => /#\/bibliotheque|#\/lanceur/.test(p.url()))
    }
    if (/lanceur/.test(main!.url())) {
      await main!.getByRole('button', { name: 'Bibliothèque' }).click()
      await new Promise((res) => setTimeout(res, 500))
      main = app.windows().find((p) => /#\/bibliotheque/.test(p.url()))
    }
    const page = main!
    await page.setViewportSize({ width: 1440, height: 1000 })
    const res = await page.evaluate((p) => window.sargo.call('library.import', [p]), file)
    expect(res).toMatchObject({ ok: true, data: { imported: 1 } })
    const list = await page.evaluate(() => window.sargo.call('videos.list', {}))
    const video = list.ok ? list.data[0]! : null
    expect(video!.durationMs).toBeGreaterThan(6 * 60_000)
    await page.goto(page.url().replace(/#.*$/, `#/video/${video!.id}`))

    const started = Date.now()
    await page.getByRole('button', { name: 'Générer les sous-titres' }).click()
    await expect(page.getByRole('tabpanel').getByText('Ajoutés')).toBeVisible({
      timeout: 18 * 60_000,
    })
    const seconds = Math.round((Date.now() - started) / 1000)
    test.info().annotations.push({
      type: 'durée',
      description: `${Math.round(video!.durationMs / 1000)} s de vidéo transcrites en ${seconds} s`,
    })

    await page
      .getByRole('link', { name: /Sous-titres/ })
      .first()
      .click()
    await expect(page).toHaveURL(/sous-titres$/)
    await expect(page.getByRole('button', { name: /Français/ })).toBeVisible()
    const first = page.getByRole('textbox', { name: 'Ligne 1', exact: true })
    await expect(first).toHaveValue(/Bonjour/i)
    await first.fill('Bonjour à toutes et à tous.')
    await expect(page.getByText('Sous-titres · Enregistré')).toBeVisible()
    await page.getByRole('button', { name: 'Exporter .srt' }).click()
    await expect.poll(() => readdirSync(exportDir)).toEqual(['Relance de facture.srt'])
    const srt = readFileSync(join(exportDir, 'Relance de facture.srt'), 'utf8')
    const cues = srt
      .replace(/^\uFEFF/, '')
      .trim()
      .split(/\r\n\r\n/)
    expect(cues[0]).toContain('Bonjour à toutes et à tous.')
    expect(cues.length).toBeGreaterThan(60)
    const lastEnd = /--> (\S+)/.exec(cues.at(-1)!)![1]!
    expect(srtTime(lastEnd)).toBeGreaterThan(6 * 60_000)
    expect(srt.toLowerCase()).toContain('facture')
    writeFileSync(test.info().outputPath('sous-titres.srt'), srt)
  } finally {
    await app.close()
    for (const d of [dataDir, videosDir, inbox, exportDir])
      rmSync(d, { recursive: true, force: true })
  }
})
