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
      // Landing page construite (web/landing/dist) servie par `vite preview`.
      name: 'landing',
      testMatch: /\/landing(-langues)?\.spec\.ts/,
      use: {
        browserName: 'chromium',
        baseURL: LANDING_URL,
        // Navigateur en français : la page racine (française) ne renvoie pas vers une autre langue.
        locale: 'fr-FR',
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      // Landing construite avec une adresse d'envoi (fictive) : variante avec formulaire.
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
      // Application Electron construite (apps/desktop/out). Sous Linux sans écran : xvfb-run.
      name: 'desktop',
      testMatch: /(desktop|library|captions|settings|captures|quitter|langue|compte)\.spec\.ts/,
    },
    {
      // Enregistrements vérifiés au pixel près : l'écran filmé ne doit montrer aucune autre
      // fenêtre de test, donc ces tests passent seuls, après le projet « desktop ».
      // En local, un seul fichier : --project=desktop-ecran --no-deps.
      name: 'desktop-ecran',
      testMatch: /recording\.spec\.ts/,
      dependencies: ['desktop'],
    },
    {
      // Vrai moteur Whisper (lent, à la demande) : voir e2e/whisper-reel.spec.ts.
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
      // Construit puis sert la landing ; VITE_LEAD_ENDPOINT vide : téléchargement direct.
      command:
        'pnpm --filter @sargo/landing build && pnpm --filter @sargo/landing preview --port 5182 --strictPort --host 127.0.0.1',
      url: LANDING_URL,
      env: { VITE_LEAD_ENDPOINT: '' },
      reuseExistingServer: !process.env['CI'],
    },
    {
      // Variante avec formulaire, construite dans un autre dossier (dist-formulaire).
      command:
        'pnpm --filter @sargo/landing exec vite build --outDir dist-formulaire && pnpm --filter @sargo/landing exec vite preview --outDir dist-formulaire --port 5184 --strictPort --host 127.0.0.1 --bypass-lock',
      url: LANDING_FORM_URL,
      env: { VITE_LEAD_ENDPOINT: 'https://leads.exemple.test/inscription' },
      reuseExistingServer: !process.env['CI'],
    },
  ],
})
