/**
 * Notes de l'orateur (menu « … » de la barre, et pendant l'enregistrement) : texte libre
 * dont les lignes commençant par « # » deviennent des titres, lu en défilement automatique.
 * Enregistrées dans le profil (`notes.json`). Calculs purs.
 */

export interface SpeakerNotes {
  text: string
  /** Vitesse du défilement automatique (1 à 10). */
  speed: number
}

export const NOTES_SPEED_MIN = 1
export const NOTES_SPEED_MAX = 10
export const MAX_NOTES_CHARS = 100_000

export const DEFAULT_NOTES: SpeakerNotes = { text: '', speed: 3 }

export interface NoteBlock {
  kind: 'heading' | 'paragraph'
  text: string
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

export function clampSpeed(speed: number): number {
  if (!Number.isFinite(speed)) return DEFAULT_NOTES.speed
  return Math.min(NOTES_SPEED_MAX, Math.max(NOTES_SPEED_MIN, Math.round(speed)))
}

/** Garde les champs valides de `raw`, les autres prennent leur valeur de `base`. */
export function mergeNotes(base: SpeakerNotes, raw: unknown): SpeakerNotes {
  if (!isObject(raw)) return { ...base }
  const out = { ...base }
  if (typeof raw['text'] === 'string') out.text = raw['text'].slice(0, MAX_NOTES_CHARS)
  if (typeof raw['speed'] === 'number') out.speed = clampSpeed(raw['speed'])
  return out
}

/**
 * Blocs à lire : une ligne « # Titre » (un ou plusieurs #) est un titre ; les lignes qui
 * se suivent forment un paragraphe ; une ligne vide les sépare.
 */
export function noteBlocks(text: string): NoteBlock[] {
  const blocks: NoteBlock[] = []
  let lines: string[] = []
  const flush = () => {
    if (lines.length > 0) blocks.push({ kind: 'paragraph', text: lines.join('\n') })
    lines = []
  }
  for (const raw of text.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trimEnd()
    const heading = /^\s*#+\s*(.*)$/.exec(line)
    if (heading) {
      flush()
      if (heading[1]!.trim()) blocks.push({ kind: 'heading', text: heading[1]!.trim() })
    } else if (line.trim() === '') flush()
    else lines.push(line)
  }
  flush()
  return blocks
}

/** Défilement automatique, en pixels par seconde. */
export function scrollSpeed(speed: number): number {
  return clampSpeed(speed) * 12
}
