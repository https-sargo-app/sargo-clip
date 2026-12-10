import type { ElectronApplication } from '@playwright/test'

/** Window state as seen by the main process (without going through Playwright). */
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
              // Full error messages (e.g. ffmpeg output), otherwise cut at 60 characters.
              ' + [...document.querySelectorAll("[role=alert]")].map((e) => " | alerte : " + e.innerText).join("")',
          ),
          new Promise((r) => setTimeout(() => r('délai dépassé'), 3000)),
        ]),
      })),
    ),
  )
}
