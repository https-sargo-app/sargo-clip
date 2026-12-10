import { defineConfig } from '@playwright/test'

const CATALOGUE_URL = 'http://127.0.0.1:5181'
const LANDING_URL = 'http://127.0.0.1:5182'
const LANDING_FORM_URL = 'http://127.0.0.1:5184'

export default defineConfig({
  testDir: 'e2e',
  reporter: process.env['CI'] ? 'github' : 'list',
  use: { trace: 'off' },
  projects: [
    {
      // Catalogue served by Vite (packages/ui): components checked against the mockups.
      name: 'catalogue',
      testMatch: /catalogue\.spec\.ts/,
      use: {
        browserName: 'chromium',
        baseURL: CATALOGUE_URL,
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      // Built landing page (web/landing/dist) served by `vite preview`.
      name: 'landing',
      testMatch: /\/landing(-langues)?\.spec\.ts/,
      use: {
        browserName: 'chromium',
        baseURL: LANDING_URL,
        // French browser: the root page (French) does not redirect to another language.
        locale: 'fr-FR',
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      // Landing page built with a (fake) form endpoint: the variant with a form.
      name: 'landing-formulaire',
      testMatch: /landing-formulaire\.spec\.ts/,
      use: {
        browserName: 'chromium',
        baseURL: LANDING_FORM_URL,
        locale: 'fr-FR',
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      // Built Electron application (apps/desktop/out). On Linux without a display: xvfb-run.
      name: 'desktop',
      testMatch: /(desktop|library|captions|settings|captures|quitter|langue|compte)\.spec\.ts/,
    },
    {
      // Recordings checked pixel by pixel: the recorded screen must show no other test
      // window, so these tests run alone, after the "desktop" project.
      // Locally, a single file: --project=desktop-ecran --no-deps.
      name: 'desktop-ecran',
      testMatch: /recording\.spec\.ts/,
      dependencies: ['desktop'],
    },
    {
      // Real Whisper engine (slow, on demand): see e2e/whisper-reel.spec.ts.
      name: 'whisper',
      testMatch: /whisper-reel\.spec\.ts/,
    },
  ],
  webServer: [
    {
      command:
        'pnpm --filter @sargo/ui preview --port 5181 --strictPort --host 127.0.0.1 --bypass-lock',
      url: CATALOGUE_URL,
      reuseExistingServer: !process.env['CI'],
    },
    {
      // Builds then serves the landing page; empty VITE_LEAD_ENDPOINT: direct download.
      command:
        'pnpm --filter @sargo/landing build && pnpm --filter @sargo/landing preview --port 5182 --strictPort --host 127.0.0.1',
      url: LANDING_URL,
      env: { VITE_LEAD_ENDPOINT: '' },
      reuseExistingServer: !process.env['CI'],
    },
    {
      // Variant with a form, built in another folder (dist-formulaire).
      command:
        'pnpm --filter @sargo/landing exec vite build --outDir dist-formulaire && pnpm --filter @sargo/landing exec vite preview --outDir dist-formulaire --port 5184 --strictPort --host 127.0.0.1 --bypass-lock',
      url: LANDING_FORM_URL,
      env: { VITE_LEAD_ENDPOINT: 'https://leads.exemple.test/inscription' },
      reuseExistingServer: !process.env['CI'],
    },
  ],
})
