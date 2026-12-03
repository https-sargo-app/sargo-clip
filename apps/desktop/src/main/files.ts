import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

/** Nom de fichier lisible et valide sous Windows : « Sargo Clip 2026-12-02 17-42-05 ». */
export function recordingBaseName(date: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `Sargo Clip ${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())} ${p(
    date.getHours(),
  )}-${p(date.getMinutes())}-${p(date.getSeconds())}`
}

export const newId = () => randomUUID()

export async function readJson<T>(
  path: string,
  fallback: T,
  isValid: (v: unknown) => v is T,
): Promise<T> {
  try {
    const value: unknown = JSON.parse(await readFile(path, 'utf8'))
    return isValid(value) ? value : fallback
  } catch {
    return fallback
  }
}

/** Écriture atomique (fichier temporaire puis renommage). */
export async function writeJson(path: string, value: unknown): Promise<void> {
  await mkdir(dirname(path), { recursive: true })
  const tmp = `${path}.${process.pid}.tmp`
  await writeFile(tmp, JSON.stringify(value, null, 2), 'utf8')
  await rename(tmp, path)
}
