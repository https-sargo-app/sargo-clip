import '@sargo/ui/styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Socle de l'étape 0. La page client (/v/:slug, écran 6) est réalisée à l'étape 3.
function App() {
  return (
    <main style={{ maxWidth: 640, margin: '120px auto', padding: '0 24px' }}>
      <h1 style={{ font: '500 32px/38px var(--sc-font-family)', letterSpacing: '-0.03em' }}>
        Sargo Clip
      </h1>
      <p style={{ color: 'var(--sc-color-text-muted)' }}>Page client — disponible à l’étape 3.</p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
