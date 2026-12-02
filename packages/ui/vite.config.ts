import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

// `pnpm --filter @sargo/ui dev` ouvre la page catalogue (src/catalogue).
export default defineConfig({
  root: resolve(import.meta.dirname, 'src/catalogue'),
  base: './',
  plugins: [react()],
  server: { port: 5180 },
  build: { outDir: resolve(import.meta.dirname, 'dist/catalogue'), emptyOutDir: true },
  test: {
    root: import.meta.dirname,
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
