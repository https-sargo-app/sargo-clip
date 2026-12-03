import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { ISSUES_URL, RELEASES_URL, REPO_URL } from './src/config.ts'

/** Remplace __RELEASES_URL__, __REPO_URL__ et __ISSUES_URL__ dans les pages : une seule source, src/config.ts. */
function urls(): Plugin {
  const values: Record<string, string> = { RELEASES_URL, REPO_URL, ISSUES_URL }
  return {
    name: 'sargo-urls',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace(/__([A-Z_]+_URL)__/g, (all, key: string) => values[key] ?? all),
    },
  }
}

// Site statique multipage : la landing et les deux pages légales.
// `base: './'` : le dossier dist/ se dépose tel quel sur n'importe quel hébergeur, à la racine ou dans un sous-dossier.
export default defineConfig({
  base: './',
  plugins: [urls()],
  server: { port: 5183 },
  preview: { port: 5182 },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        confidentialite: resolve(import.meta.dirname, 'politique-de-confidentialite.html'),
        mentions: resolve(import.meta.dirname, 'mentions-legales.html'),
      },
    },
  },
})
