/**
 * Réglages de l'application (écran 9, Reglages.dc.html adapté à une application locale).
 * Enregistrés dans le profil (`reglages.json`) ; une valeur absente ou invalide reprend
 * sa valeur par défaut.
 */

import {
  DEFAULT_BACKDROP,
  DEFAULT_STUDIO_FILL,
  mergeBackdrop,
  parseBackdropFill,
  type BackdropFill,
  type BackdropSettings,
} from './backdrop'
import { DEFAULT_BUBBLE, mergeBubble, type BubbleSettings } from './bubble'
import { numberFormat, t } from './i18n'
import { isLocale, type LocaleSetting } from './i18n/locales'

export type VideoQuality = 'auto' | '720' | '1080' | '4k'
export type ArchiveRetention = 'never' | '6' | '12' | '24'

export interface AppSettings {
  /** Langue de l'interface (« system » : celle de l'ordinateur). Appliquée au redémarrage. */
  language: LocaleSetting
  /** Dossier synchronisé où « Envoyer vers mon dossier de partage » copie les vidéos. */
  shareFolder: string | null
  /** Vérifier au démarrage si une nouvelle version est publiée (GitHub Releases). */
  checkUpdates: boolean
  /** Définition maximale de la capture d'écran. */
  quality: VideoQuality
  /** Compte à rebours de trois secondes avant l'enregistrement. */
  countdown: boolean
  /** Son de l'ordinateur enregistré avec le micro (Windows, macOS 13 et plus). */
  systemAudio: boolean
  /** Clics de souris surlignés dans la vidéo. */
  highlightClicks: boolean
  /** Clics notés pendant l'enregistrement pour proposer des zooms au montage (lot 7). */
  zoomClicks: boolean
  /** Icônes du bureau masquées pendant l'enregistrement (Windows, macOS). */
  hideDesktopIcons: boolean
  /** Effet miroir sur la bulle de la caméra. */
  mirrorCamera: boolean
  /** Taille, forme, filtre et fond de la bulle caméra. */
  bubble: BubbleSettings
  /** Fond derrière une fenêtre ou une zone enregistrée (image 16:9). */
  backdrop: BackdropSettings
  /**
   * Fond de bureau du studio : couvre l'écran sous les fenêtres tant que la barre de
   * lancement est ouverte et pendant l'enregistrement (filmé en mode Écran).
   */
  studio: BackdropFill
  /** Transcrire chaque nouvel enregistrement (une fois le modèle installé). */
  autoTranscribe: boolean
  /** Langue de la transcription automatique (null : détectée). */
  transcriptionLanguage: string | null
  /** Vidéos archivées envoyées à la corbeille après ce nombre de mois. */
  archiveRetention: ArchiveRetention
}

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'system',
  shareFolder: null,
  checkUpdates: true,
  quality: 'auto',
  countdown: true,
  systemAudio: false,
  highlightClicks: false,
  zoomClicks: false,
  hideDesktopIcons: false,
  mirrorCamera: false,
  bubble: DEFAULT_BUBBLE,
  backdrop: DEFAULT_BACKDROP,
  studio: DEFAULT_STUDIO_FILL,
  autoTranscribe: true,
  transcriptionLanguage: null,
  archiveRetention: 'never',
}

const QUALITIES: VideoQuality[] = ['auto', '720', '1080', '4k']
const RETENTIONS: ArchiveRetention[] = ['never', '6', '12', '24']

const BOOL_KEYS = [
  'checkUpdates',
  'countdown',
  'systemAudio',
  'highlightClicks',
  'zoomClicks',
  'hideDesktopIcons',
  'mirrorCamera',
  'autoTranscribe',
] as const

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Fond du studio : dégradé, couleur ou aucun (pas d'image). */
function studioFill(v: unknown): BackdropFill | null {
  const fill = parseBackdropFill(v)
  return fill && fill.kind !== 'image' ? fill : null
}

/** Garde les champs valides de `raw`, les autres prennent leur valeur de `base`. */
export function mergeSettings(base: AppSettings, raw: unknown): AppSettings {
  if (!isObject(raw)) return { ...base }
  const out = {
    ...base,
    bubble: mergeBubble(base.bubble, raw['bubble']),
    backdrop: mergeBackdrop(base.backdrop, raw['backdrop']),
    studio: studioFill(raw['studio']) ?? base.studio,
  }
  for (const k of BOOL_KEYS) {
    const v = raw[k]
    if (typeof v === 'boolean') out[k] = v
  }
  if (raw['shareFolder'] === null || typeof raw['shareFolder'] === 'string')
    out.shareFolder = raw['shareFolder']
  if (QUALITIES.includes(raw['quality'] as VideoQuality))
    out.quality = raw['quality'] as VideoQuality
  if (RETENTIONS.includes(raw['archiveRetention'] as ArchiveRetention))
    out.archiveRetention = raw['archiveRetention'] as ArchiveRetention
  const ui = raw['language']
  if (ui === 'system' || isLocale(ui)) out.language = ui
  const lang = raw['transcriptionLanguage']
  if (lang === null || (typeof lang === 'string' && /^[a-z]{2,3}$/.test(lang)))
    out.transcriptionLanguage = lang
  return out
}

/** Hauteur maximale de capture (« Auto » : définition de l'écran, jusqu'à 1440p). */
export function qualityMaxHeight(q: VideoQuality): number {
  return q === '720' ? 720 : q === '1080' ? 1080 : q === '4k' ? 2160 : 1440
}

/** Taille lisible : « 38 Go », « 512 Mo ». */
export function formatBytes(bytes: number): string {
  if (bytes >= 1e9)
    return t('commun.tailleGo', {
      size: numberFormat({ maximumFractionDigits: 1 }).format(bytes / 1e9),
    })
  const whole = (n: number) => numberFormat({ useGrouping: false }).format(n)
  if (bytes >= 1e6) return t('commun.tailleMo', { size: whole(Math.round(bytes / 1e6)) })
  return t('commun.tailleKo', { size: whole(Math.max(0, Math.round(bytes / 1e3))) })
}

/** État des mises à jour (GitHub Releases). */
export type UpdateState =
  | { state: 'idle' }
  | { state: 'checking' }
  | { state: 'none'; checkedAt: string }
  | { state: 'available'; version: string }
  | { state: 'downloading'; version: string; ratio: number }
  | { state: 'ready'; version: string }
  | { state: 'error'; message: string }
  /** Version de développement ou système sans mise à jour automatique (paquet Linux). */
  | { state: 'unsupported' }

export interface AboutInfo {
  version: string
  platform: string
  /** Dossier des vidéos. */
  videosDir: string
  /** Dossier des licences (Apache 2.0, NOTICE, composants tiers et sources de FFmpeg). */
  licensesDir: string | null
  sourceUrl: string
}

export interface StorageInfo {
  bytes: number
  videos: number
}

export const SOURCE_URL = 'https://github.com/https-sargo-app/sargo-clip'
export const RELEASES_URL = `${SOURCE_URL}/releases`
