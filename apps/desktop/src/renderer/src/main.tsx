import '@sargo/ui/styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { dir, setLocale } from '../../shared/i18n'
import { App } from './App'
import './app.css'
import { applyUiStrings } from './i18n-ui'
import { connectLibrary } from './library-store'
import { connectRecorderStore } from './store'
import { connectMediaStore } from './transcription-store'

async function start() {
  // Langue choisie par le processus principal, chargée avant le premier affichage.
  const code = await setLocale(window.sargo.locale)
  document.documentElement.lang = code
  document.documentElement.dir = dir()
  applyUiStrings()
  connectRecorderStore()
  connectLibrary()
  connectMediaStore()
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()
