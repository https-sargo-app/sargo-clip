import { t } from '../shared/i18n'
import { copyFile, mkdir, readFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import {
  DEFAULT_STYLE,
  flattenTracks,
  SELF,
  type CaptionLine,
  type CaptionStyle,
  type Segment,
  type Track,
  type TranscriptDoc,
  type Word,
} from '../shared/transcript'
import { writeJson } from './files'

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null
const isTime = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v < 1e9
const isId = (v: unknown) => typeof v === 'string' && /^[\w-]{1,64}$/.test(v)

const MAX_LINES = 20_000
const MAX_WORDS = 200_000
const MAX_TEXT = 500

function isWord(v: unknown): v is Word {
  return (
    isObject(v) &&
    isId(v['id']) &&
    typeof v['text'] === 'string' &&
    (v['text'] as string).length <= 100 &&
    isTime(v['start']) &&
    isTime(v['end'])
  )
}

function isLine(v: unknown): v is CaptionLine {
  return (
    isObject(v) &&
    isId(v['id']) &&
    typeof v['text'] === 'string' &&
    (v['text'] as string).length <= MAX_TEXT &&
    isTime(v['start']) &&
    isTime(v['end']) &&
    (v['end'] as number) >= (v['start'] as number) &&
    (v['edited'] === undefined || typeof v['edited'] === 'boolean')
  )
}

export function isTrack(v: unknown): v is Track {
  return (
    isObject(v) &&
    Array.isArray(v['words']) &&
    (v['words'] as unknown[]).length <= MAX_WORDS &&
    (v['words'] as unknown[]).every(isWord) &&
    Array.isArray(v['lines']) &&
    (v['lines'] as unknown[]).length <= MAX_LINES &&
    (v['lines'] as unknown[]).every(isLine)
  )
}

export function isStyle(v: unknown): v is CaptionStyle {
  return (
    isObject(v) &&
    ['box', 'outline', 'karaoke', 'social', 'minimal', 'band'].includes(v['preset'] as string) &&
    ['top', 'middle', 'bottom'].includes(v['position'] as string) &&
    typeof v['size'] === 'number' &&
    v['size'] >= 14 &&
    v['size'] <= 40 &&
    typeof v['maxChars'] === 'number' &&
    v['maxChars'] >= 24 &&
    v['maxChars'] <= 60
  )
}

export function isTracks(v: unknown): v is Record<string, Track> {
  return (
    isObject(v) &&
    Object.keys(v).length <= 100 &&
    Object.entries(v).every(([k, t]) => isId(k) && isTrack(t))
  )
}

function isDoc(v: unknown): v is TranscriptDoc {
  return (
    isObject(v) &&
    v['version'] === 1 &&
    typeof v['language'] === 'string' &&
    isStyle(v['style']) &&
    isTracks(v['tracks'])
  )
}

export function emptyDoc(now: Date, model = ''): TranscriptDoc {
  return {
    version: 1,
    language: 'fr',
    autoLanguage: true,
    model,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    style: { ...DEFAULT_STYLE },
    tracks: {},
  }
}

/** Transcriptions et sous-titres, un fichier JSON par vidéo dans le profil de l'application. */
export class TranscriptStore {
  constructor(private readonly dir: string) {}

  private path(id: string) {
    if (!isId(id)) throw new Error(t('principal.identifiantInvalide'))
    return join(this.dir, `${id}.json`)
  }

  async get(id: string): Promise<TranscriptDoc | null> {
    try {
      const value: unknown = JSON.parse(await readFile(this.path(id), 'utf8'))
      return isDoc(value) ? value : null
    } catch {
      return null
    }
  }

  save(id: string, doc: TranscriptDoc): Promise<void> {
    return writeJson(this.path(id), doc)
  }

  async remove(id: string): Promise<void> {
    await rm(this.path(id), { force: true })
  }

  /** Copie la transcription d'une vidéo (aplatie si la vidéo est montée). */
  async copy(from: string, to: string, segments: Segment[] | null): Promise<void> {
    const doc = await this.get(from)
    if (!doc) return
    if (!segments) {
      await mkdir(this.dir, { recursive: true })
      await copyFile(this.path(from), this.path(to))
      return
    }
    await this.save(to, { ...doc, tracks: { [SELF]: flattenTracks(doc.tracks, segments) } })
  }
}
