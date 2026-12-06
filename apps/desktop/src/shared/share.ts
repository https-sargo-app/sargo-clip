import { numberFormat, t } from './i18n'

/**
 * Partage local (étape 3, décision du 2 déc. 2026) : la vidéo est transmise sous forme
 * de fichier — copier, glisser, feuille de partage du système, export, dossier synchronisé.
 */

/** Qualité du fichier partagé : l'original, ou une copie 720p plus légère. */
export type ShareQuality = 'original' | 'optimized'

/**
 * Format du fichier partagé (lot 9), sous forme de clé : « original », « optimized »,
 * « vertical-center », « square-fit+cc », « gif-12000 », « audio »… (voir `parseFormat`).
 */
export type ShareFormat = string

/** Forme de l'image : celle de la vidéo, verticale 9:16 ou carrée. */
export type ShareShape = 'landscape' | 'vertical' | 'square'
/** Cadrage d'une vidéo verticale ou carrée : recadrée (gauche, centre, droite) ou entière. */
export type Framing = 'left' | 'center' | 'right' | 'fit'
export const FRAMINGS: readonly Framing[] = ['center', 'left', 'right', 'fit']

export type FormatSpec =
  | {
      kind: 'video'
      quality: ShareQuality
      shape: ShareShape
      framing: Framing
      /** Sous-titres incrustés, avec le style de l'écran 4. */
      captions: boolean
    }
  | { kind: 'gif'; startMs: number }
  | { kind: 'audio' }

/** Durée d'un GIF : extrait à partir de la position de lecture. */
export const GIF_MS = 10_000
export const GIF_WIDTH = 480
export const GIF_FPS = 12

/** Clé d'un format (stable : elle nomme le fichier en cache). */
export function formatKey(spec: FormatSpec): ShareFormat {
  if (spec.kind === 'audio') return 'audio'
  if (spec.kind === 'gif') return `gif-${Math.max(0, Math.round(spec.startMs / 100) * 100)}`
  const base = spec.shape === 'landscape' ? spec.quality : `${spec.shape}-${spec.framing}`
  return spec.captions ? `${base}+cc` : base
}

/** Clé reçue d'une fenêtre → format valide, ou null. */
export function parseFormat(key: unknown): FormatSpec | null {
  if (typeof key !== 'string' || key.length > 40) return null
  if (key === 'audio') return { kind: 'audio' }
  const gif = /^gif-(\d{1,9})$/.exec(key)
  if (gif) return { kind: 'gif', startMs: Number(gif[1]) }
  const cc = key.endsWith('+cc')
  const base = cc ? key.slice(0, -3) : key
  if (base === 'original' || base === 'optimized')
    return { kind: 'video', quality: base, shape: 'landscape', framing: 'center', captions: cc }
  const m = /^(vertical|square)-(left|center|right|fit)$/.exec(base)
  if (m)
    return {
      kind: 'video',
      quality: 'original',
      shape: m[1] as ShareShape,
      framing: m[2] as Framing,
      captions: cc,
    }
  return null
}

/** Hauteur de la version « Optimisée pour l'envoi ». */
export const OPTIMIZED_HEIGHT = 720

/** Limite courante des pièces jointes d'e-mail : au-delà, on prévient l'utilisateur. */
export const EMAIL_LIMIT_BYTES = 25 * 1024 * 1024

export interface ShareFile {
  quality: ShareFormat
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
  /** La vidéo a du son (export audio possible). */
  hasAudio: boolean
}

export type ShareResult =
  | { ok: true; path?: string }
  | { ok: false; reason: 'cancelled' | 'no-folder' | 'failed'; message?: string }

/** Nom de fichier lisible et valide partout, d'après le titre et le format. */
export function shareFileName(title: string, format: ShareFormat): string {
  const base =
    [...title]
      .map((c) => (c.charCodeAt(0) < 32 ? '-' : c))
      .join('')
      .replace(/[\\/:*?"<>|]/g, '-')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[. ]+$/, '')
      .slice(0, 120) || t('commun.nomVideoDefaut')
  const spec = parseFormat(format) ?? parseFormat('original')!
  if (spec.kind === 'audio') return `${base}.m4a`
  if (spec.kind === 'gif') return `${base} (${t('commun.fichierExtrait')}).gif`
  const tags = [
    spec.shape === 'vertical' ? '9x16' : spec.shape === 'square' ? t('commun.fichierCarre') : null,
    spec.quality === 'optimized' ? '720p' : null,
    spec.captions ? t('commun.fichierSousTitres') : null,
  ].filter(Boolean)
  return tags.length ? `${base} (${tags.join(', ')}).mp4` : `${base}.mp4`
}

/** « 18,4 Mo », « 1,2 Go ». */
export function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  const fmt = (n: number) => numberFormat({ maximumFractionDigits: n < 10 ? 1 : 0 }).format(n)
  return mb >= 1024
    ? t('commun.tailleGo', { size: fmt(mb / 1024) })
    : t('commun.tailleMo', { size: fmt(Math.max(mb, 0.1)) })
}
