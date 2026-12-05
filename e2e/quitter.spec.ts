import { _electron as electron, expect, test } from '@playwright/test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

/*
 * Quitter : une fenêtre ouverte pendant la fermeture (affichage asynchrone arrivé en retard,
 * comme la bulle caméra à l'ouverture de la barre) n'empêche pas l'application de se fermer.
 */

const appDir = resolve(__dirname, '../apps/desktop')

test('quitter alors qu’une fenêtre s’ouvre : l’application se ferme quand même', async () => {
  const dataDir = mkdtempSync(join(tmpdir(), 'sargo-data-'))
  const videosDir = mkdtempSync(join(tmpdir(), 'sargo-videos-'))
  const args = ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', appDir]
  if (process.platform === 'linux' && process.getuid?.() === 0) args.unshift('--no-sandbox')
  const app = await electron.launch({
    args,
    env: {
      ...process.env,
      SARGO_E2E: '1',
      SARGO_USER_DATA: dataDir,
      SARGO_RECORDINGS_DIR: videosDir,
    },
  })
  const child = app.process()
  try {
    const exited = new Promise<number | null>((r) => child.once('exit', (code) => r(code)))
    await expect.poll(() => app.windows().some((p) => p.url().endsWith('#/lanceur'))).toBe(true)
    // Dès la première fenêtre fermée par Electron, la barre est redemandée : une nouvelle
    // fenêtre naît en pleine fermeture.
    await app.evaluate(({ app: a, BrowserWindow }) => {
      a.once('before-quit', () => {
        BrowserWindow.getAllWindows()[0]?.once('closed', () => a.emit('activate'))
      })
      setTimeout(() => a.quit(), 100)
    })
    const code = await Promise.race([
      exited,
      new Promise<'bloquée'>((r) => setTimeout(() => r('bloquée'), 15_000)),
    ])
    expect(code).not.toBe('bloquée')
  } finally {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL')
    rmSync(dataDir, { recursive: true, force: true })
    rmSync(videosDir, { recursive: true, force: true })
  }
})
