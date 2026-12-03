/**
 * Partage local (étape 3, décision du 2 déc. 2026) : la vidéo est transmise sous forme
 * de fichier — copier, glisser, feuille de partage du système, export, dossier synchronisé.
 */

/** Qualité du fichier partagé : l'original, ou une copie 720p plus légère. */
export type ShareQuality = 'original' | 'optimized'

/** Hauteur de la version « Optimisée pour l'envoi ». */
export const OPTIMIZED_HEIGHT = 720

/** Limite courante des pièces jointes d'e-mail : au-delà, on prévient l'utilisateur. */
export const EMAIL_LIMIT_BYTES = 25 * 1024 * 1024

export interface ShareFile {
  quality: ShareQuality
  /** Fichier prêt à partager (nommé d'après le titre de la vidéo). */
  filePath: string
  fileName: string
  sizeBytes: number
}

export interface ShareInfo {
  /** Dossier synchronisé choisi par l'utilisateur (OneDrive, Google Drive…), ou null. */
  shareFolder: string | null
  /** Feuille de partage du système disponible (macOS). */
  systemShare: boolean
  /**
   * Fichiers déjà préparés (taille connue), sinon null. Chaque fichier partagé est converti
   * pour y incruster la mention « Créé par Sargo Digital » (décision du 3 déc. 2026).
   */
  optimized: ShareFile | null
  original: ShareFile | null
  /** Poids de la vidéo dans la bibliothèque : estimation de la version originale. */
  sourceBytes: number
}

export type ShareResult =
  | { ok: true; path?: string }
  | { ok: false; reason: 'cancelled' | 'no-folder' | 'failed'; message?: string }

/** Nom de fichier lisible et valide partout, d'après le titre. */
export function shareFileName(title: string, quality: ShareQuality, ext = '.mp4'): string {
  const base =
    [...title]
      .map((c) => (c.charCodeAt(0) < 32 ? '-' : c))
      .join('')
      .replace(/[\\/:*?"<>|]/g, '-')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[. ]+$/, '')
      .slice(0, 120) || 'Vidéo'
  return quality === 'optimized' ? `${base} (720p).mp4` : `${base}${ext}`
}

/** « 18,4 Mo », « 1,2 Go ». */
export function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: n < 10 ? 1 : 0 })
  return mb >= 1024 ? `${fmt(mb / 1024)} Go` : `${fmt(Math.max(mb, 0.1))} Mo`
}
