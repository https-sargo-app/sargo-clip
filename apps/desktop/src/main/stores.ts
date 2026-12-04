import { access } from 'node:fs/promises'
import { join } from 'node:path'
import {
  DEFAULT_SETUP,
  parseRecordingSetup,
  type LocalRecording,
  type RecordingSetup,
} from '../shared/recorder'
import { DEFAULT_NOTES, mergeNotes, type SpeakerNotes } from '../shared/notes'
import { DEFAULT_SETTINGS, mergeSettings, type AppSettings } from '../shared/settings'
import { readJson, writeJson } from './files'

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Réglages du lanceur valides (ancien format accepté, voir `parseRecordingSetup`). */
export function isRecordingSetup(v: unknown): v is RecordingSetup {
  return parseRecordingSetup(v) !== null
}

const isLocalRecording = (v: unknown): v is LocalRecording =>
  isObject(v) &&
  typeof v['id'] === 'string' &&
  typeof v['filePath'] === 'string' &&
  typeof v['fileName'] === 'string' &&
  typeof v['createdAt'] === 'string' &&
  typeof v['durationMs'] === 'number'

const isRecordingList = (v: unknown): v is LocalRecording[] =>
  Array.isArray(v) && v.every(isLocalRecording)

/** Réglages de l'application (écran 9). */
export class SettingsStore {
  private readonly path: string
  private listeners = new Set<(s: AppSettings) => void>()
  constructor(userData: string) {
    this.path = join(userData, 'reglages.json')
  }
  async get(): Promise<AppSettings> {
    const raw = await readJson<unknown>(this.path, {}, (_v): _v is unknown => true)
    return mergeSettings(DEFAULT_SETTINGS, raw)
  }
  async update(patch: unknown): Promise<AppSettings> {
    const next = mergeSettings(await this.get(), patch)
    await writeJson(this.path, next)
    for (const l of this.listeners) l(next)
    return next
  }
  onChange(listener: (s: AppSettings) => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }
}

/** Derniers réglages du lanceur (mode, sources, réduction du bruit). */
export class SetupStore {
  private readonly path: string
  constructor(userData: string) {
    this.path = join(userData, 'enregistrement.json')
  }
  async get(): Promise<RecordingSetup> {
    const raw = await readJson<unknown>(this.path, null, (_v): _v is unknown => true)
    return parseRecordingSetup(raw) ?? DEFAULT_SETUP
  }
  set(setup: RecordingSetup): Promise<void> {
    return writeJson(this.path, setup)
  }
}

/** Notes de l'orateur (texte et vitesse du défilement). */
export class NotesStore {
  private readonly path: string
  constructor(userData: string) {
    this.path = join(userData, 'notes.json')
  }
  async get(): Promise<SpeakerNotes> {
    const raw = await readJson<unknown>(this.path, null, (_v): _v is unknown => true)
    return mergeNotes(DEFAULT_NOTES, raw)
  }
  set(notes: unknown): Promise<void> {
    return writeJson(this.path, mergeNotes(DEFAULT_NOTES, notes))
  }
}

/** Index des enregistrements de l'étape 1, repris dans la bibliothèque au premier lancement. */
export class RecordingsStore {
  private readonly path: string
  constructor(userData: string) {
    this.path = join(userData, 'enregistrements.json')
  }

  /** Du plus récent au plus ancien, en écartant les fichiers supprimés entre-temps. */
  async list(): Promise<LocalRecording[]> {
    const all = await readJson(this.path, [], isRecordingList)
    const present = await Promise.all(
      all.map((r) =>
        access(r.filePath).then(
          () => true,
          () => false,
        ),
      ),
    )
    return all.filter((_, i) => present[i]).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async get(id: string): Promise<LocalRecording | undefined> {
    return (await this.list()).find((r) => r.id === id)
  }

  async add(recording: LocalRecording): Promise<void> {
    const all = await readJson(this.path, [], isRecordingList)
    await writeJson(this.path, [recording, ...all.filter((r) => r.id !== recording.id)])
  }
}
