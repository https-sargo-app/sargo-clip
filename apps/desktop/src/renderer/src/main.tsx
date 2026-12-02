import '@sargo/ui/styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './app.css'
import { connectLibrary } from './library-store'
import { connectRecorderStore } from './store'

connectRecorderStore()
connectLibrary()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
