/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Adresse qui reçoit les coordonnées du formulaire (POST JSON). Vide : aucun envoi. */
  readonly VITE_LEAD_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
