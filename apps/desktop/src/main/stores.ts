import { access } from 'node:fs/promises'
import { join } from 'node:path'
import { DEFAULT_SETUP, type LocalRecording, type RecordingSetup } from '../shared/recorder'
import { readJson, writeJson } from './files'

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

export function isRecordingSetup(v: unknown): v is RecordingSetup {
  if (!isObject(v)) return false
  const nullableString = (x: unknown) => x === null || typeof x === 'string'
  return (
    (v['mode'] === 'both' || v['mode'] === 'screen' || v['mode'] === 'cam') &&
    nullableString(v['sourceId']) &&
    nullableString(v['cameraId']) &&
    nullableString(v['micId']) &&
    typeof v['noiseSuppression'] === 'boolean'
  )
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

/** Derniers réglages du lanceur (mode, sources, réduction du bruit). */
export class SetupStore {
  private readonly path: string
  constructor(userData: string) {
    this.path = join(userData, 'enregistrement.json')
  }
  get(): Promise<RecordingSetup> {
    return readJson(this.path, DEFAULT_SETUP, isRecordingSetup)
  }
  set(setup: RecordingSetup): Promise<void> {
    return writeJson(this.path, setup)
  }
}

/** Index des enregistrements locaux (avant la bibliothèque serveur de l'étape 2). */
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

  async setVideoId(id: string, videoId: string): Promise<void> {
    const all = await readJson(this.path, [], isRecordingList)
    await writeJson(
      this.path,
      all.map((r) => (r.id === id ? { ...r, videoId } : r)),
    )
  }

  async add(recording: LocalRecording): Promise<void> {
    const all = await readJson(this.path, [], isRecordingList)
    await writeJson(this.path, [recording, ...all.filter((r) => r.id !== recording.id)])
  }
}
