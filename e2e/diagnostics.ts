import type { ElectronApplication } from '@playwright/test'

/** État des fenêtres vu par le processus principal (sans passer par Playwright). */
export function windowDiagnostics(app: ElectronApplication) {
  return app.evaluate(async ({ BrowserWindow }) =>
    Promise.all(
      BrowserWindow.getAllWindows().map(async (w) => ({
        url: w.webContents.getURL().split('#')[1],
        loading: w.webContents.isLoading(),
        crashed: w.webContents.isCrashed(),
        visible: w.isVisible(),
        html: await Promise.race([
          w.webContents.executeJavaScript(
            'document.readyState + " | " + document.body.innerHTML.length + " | " + document.body.innerText.slice(0, 60)' +
              // Messages d'erreur en entier (ex. sortie de ffmpeg), coupés sinon à 60 caractères.
              ' + [...document.querySelectorAll("[role=alert]")].map((e) => " | alerte : " + e.innerText).join("")',
          ),
          new Promise((r) => setTimeout(() => r('délai dépassé'), 3000)),
        ]),
      })),
    ),
  )
}
