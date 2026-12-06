import { t } from '../shared/i18n'
import { copyFile, mkdir, readFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { Click } from '../shared/zoom'
import { writeJson } from './files'

const isId = (v: unknown) => typeof v === 'string' && /^[\w-]{1,64}$/.test(v)
const MAX_CLICKS = 10_000

/** Clics lus d'un fichier : seuls les points valides sont gardés. */
export function parseClicks(value: unknown): Click[] {
  const list =
    typeof value === 'object' && value !== null ? (value as { clicks?: unknown }).clicks : null
  if (!Array.isArray(list)) return []
  const out: Click[] = []
  for (const c of list.slice(0, MAX_CLICKS)) {
    if (typeof c !== 'object' || c === null) continue
    const { t, x, y } = c as Record<string, unknown>
    if (typeof t !== 'number' || typeof x !== 'number' || typeof y !== 'number') continue
    if (!(t >= 0) || !(x >= 0 && x <= 1) || !(y >= 0 && y <= 1)) continue
    out.push({ t, x, y })
  }
  return out
}

/**
 * Lot 7 — clics notés pendant l'enregistrement (réglage « Zoom sur les clics »), un fichier
 * JSON par vidéo dans le profil de l'application. Ils servent à proposer les zooms au montage.
 */
export class ClickStore {
  constructor(private readonly dir: string) {}

  private path(id: string) {
    if (!isId(id)) throw new Error(t('principal.identifiantInvalide'))
    return join(this.dir, `${id}.json`)
  }

  /** Clics et « zooms déjà vus au montage » (ils ne sont alors plus proposés d'office). */
  async get(id: string): Promise<{ clicks: Click[]; reviewed: boolean }> {
    try {
      const value: unknown = JSON.parse(await readFile(this.path(id), 'utf8'))
      const reviewed = (value as { reviewed?: unknown } | null)?.reviewed === true
      return { clicks: parseClicks(value), reviewed }
    } catch {
      return { clicks: [], reviewed: false }
    }
  }

  async save(id: string, clicks: readonly Click[], reviewed = false): Promise<void> {
    if (!clicks.length) return
    await writeJson(this.path(id), {
      version: 1,
      clicks: clicks.slice(0, MAX_CLICKS),
      ...(reviewed ? { reviewed: true } : {}),
    })
  }

  /** Montage enregistré : les zooms proposés ont été vus (gardés, changés ou retirés). */
  async markReviewed(id: string): Promise<void> {
    const { clicks, reviewed } = await this.get(id)
    if (clicks.length && !reviewed) await this.save(id, clicks, true)
  }

  async remove(id: string): Promise<void> {
    await rm(this.path(id), { force: true })
  }

  async copy(from: string, to: string): Promise<void> {
    await mkdir(this.dir, { recursive: true })
    await copyFile(this.path(from), this.path(to)).catch(() => undefined)
  }
}
