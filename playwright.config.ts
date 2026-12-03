import { defineConfig } from '@playwright/test'

const CATALOGUE_URL = 'http://127.0.0.1:5181'

export default defineConfig({
  testDir: 'e2e',
  reporter: process.env['CI'] ? 'github' : 'list',
  use: { trace: 'off' },
  projects: [
    {
      // Catalogue servi par Vite (packages/ui) : conformité des composants aux maquettes.
      name: 'catalogue',
      testMatch: /catalogue\.spec\.ts/,
      use: {
        browserName: 'chromium',
        baseURL: CATALOGUE_URL,
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      // Application Electron construite (apps/desktop/out). Sous Linux sans écran : xvfb-run.
      name: 'desktop',
      testMatch: /(desktop|recording|library|captions|settings|captures)\.spec\.ts/,
    },
    {
      // Vrai moteur Whisper (lent, à la demande) : voir e2e/whisper-reel.spec.ts.
      name: 'whisper',
      testMatch: /whisper-reel\.spec\.ts/,
    },
  ],
  webServer: {
    command:
      'pnpm --filter @sargo/ui preview --port 5181 --strictPort --host 127.0.0.1 --bypass-lock',
    url: CATALOGUE_URL,
    reuseExistingServer: !process.env['CI'],
  },
})
