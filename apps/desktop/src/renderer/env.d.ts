/// <reference types="vite/client" />
import type { SargoApi } from '../shared/ipc'

declare global {
  interface Window {
    sargo: SargoApi
  }
}
