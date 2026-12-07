/// <reference types="electron-vite/node" />
interface ImportMetaEnv {
  /** Adresse de l'API définie à la construction (`MAIN_VITE_API_URL`). */
  readonly MAIN_VITE_API_URL?: string
  /** Service des comptes, fourni à la construction : `https://www.sargo.app` (vide : pas de compte demandé). */
  readonly MAIN_VITE_COMPTES_URL?: string
  /** Clé publique Ed25519 (SPKI DER en base64) qui contrôle les preuves du service des comptes. */
  readonly MAIN_VITE_COMPTES_CLE?: string
}
