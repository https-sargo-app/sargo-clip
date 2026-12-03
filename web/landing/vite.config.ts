import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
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

/**
 * VITE_PAGES_LEGALES=0 : site publié sans les pages légales (décision du 3 déc. 2026, textes en
 * attente). Les pages ne sont pas construites et les éléments marqués `data-legal` (liens vers
 * elles, colonne « Légal » du pied de page) sont retirés, pour ne laisser aucun lien mort.
 */
const LEGAL_PAGES = process.env['VITE_PAGES_LEGALES'] !== '0'

function withoutLegalLinks(): Plugin {
  return {
    name: 'sargo-sans-pages-legales',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        LEGAL_PAGES
          ? html
          : html
              .replace(/<nav\b[^>]*\bdata-legal\b[^>]*>[\s\S]*?<\/nav\s*>/g, '')
              .replace(/<a\b[^>]*\bdata-legal\b[^>]*>[\s\S]*?<\/a\s*>/g, ''),
    },
  }
}

/**
 * Téléchargement : formulaire seulement si une adresse d'envoi est configurée
 * (VITE_LEAD_ENDPOINT) ; sinon téléchargement direct, sans demander de coordonnées
 * (décision du 3 déc. 2026). Dans les pages, `<!-- si:formulaire -->…<!-- /si:formulaire -->`
 * et `<!-- si:direct -->…<!-- /si:direct -->` délimitent les deux variantes : seule celle du
 * mode choisi est gardée.
 */
function downloadMode(form: boolean): Plugin {
  const drop = form ? 'direct' : 'formulaire'
  return {
    name: 'sargo-mode-telechargement',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replace(new RegExp(`<!-- si:${drop} -->[\\s\\S]*?<!-- /si:${drop} -->`, 'g'), '')
          .replace(/<!-- \/?si:(formulaire|direct) -->/g, ''),
    },
  }
}

// Site statique multipage : la landing et les deux pages légales.
// `base: './'` : le dossier dist/ se dépose tel quel sur n'importe quel hébergeur, à la racine ou dans un sous-dossier.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    urls(),
    withoutLegalLinks(),
    downloadMode(!!loadEnv(mode, import.meta.dirname, 'VITE_')['VITE_LEAD_ENDPOINT']?.trim()),
  ],
  server: { port: 5183 },
  preview: { port: 5182 },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        ...(LEGAL_PAGES && {
          confidentialite: resolve(import.meta.dirname, 'politique-de-confidentialite.html'),
          mentions: resolve(import.meta.dirname, 'mentions-legales.html'),
        }),
      },
    },
  },
}))
