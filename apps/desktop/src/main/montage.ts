/**
 * Montage (écran 5) : rendu d'une liste de clips et de coupes en un nouveau MP4 avec ffmpeg.
 * Le fichier d'origine est gardé ; les sous-titres suivent le montage (voir shared/transcript).
 */
import { t } from '../shared/i18n'
import { spawn } from 'node:child_process'
import { link, copyFile, mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import {
  flattenTracks,
  identitySegments,
  planSegments,
  segmentsDuration,
  SELF,
  type ClipSource,
  type EditPlan,
  type Segment,
  type Track,
} from '../shared/transcript'
import { normalizeZooms, zoomExpr, type Zoom } from '../shared/zoom'
import { ffmpegBinary, parseProgressMs } from './ffmpeg'
import { newId } from './files'
import { LibraryError, type Library } from './library'
import type { VideoDto } from '../shared/library'
import { emptyDoc, type TranscriptStore } from './transcripts'

const FPS = 30
const bad = (message: string) => new LibraryError(400, 'bad_request', message)

/** Une suite de segments tirés d'un même clip (une entrée ffmpeg). */
export interface RenderRun {
  path: string
  hasAudio: boolean
  ranges: [number, number][]
  /** Zooms (lot 7), en temps source : vidéo d'origine seulement. */
  zooms?: Zoom[]
}

/** Bornes alignées sur les images (1/30 s) : le son et l'image gardent la même durée. */
export function frameRanges(ranges: [number, number][]): [number, number][] {
  return ranges
    .map(([a, b]): [number, number] => [Math.round((a / 1000) * FPS), Math.round((b / 1000) * FPS)])
    .filter(([a, b]) => b > a)
}

/** Regroupe les segments consécutifs d'un même clip. */
export function toRuns(
  segments: Segment[],
  files: (track: string) => { path: string; hasAudio: boolean; zooms?: Zoom[] },
): RenderRun[] {
  const runs: (RenderRun & { clipId: string })[] = []
  for (const s of segments) {
    const last = runs.at(-1)
    if (last && last.clipId === s.clipId) last.ranges.push([s.start, s.end])
    else runs.push({ ...files(s.track), clipId: s.clipId, ranges: [[s.start, s.end]] })
  }
  return runs.map(({ clipId: _c, ...r }) => r)
}

/** Zooms reçus d'une fenêtre : champs vérifiés, triés, bornés (voir shared/zoom). */
export function parseZooms(raw: unknown, durationMs: number): Zoom[] {
  if (!Array.isArray(raw)) return []
  const zooms: Zoom[] = []
  for (const z of raw.slice(0, 500)) {
    if (!isObject(z)) continue
    const zoom = {
      id: String(z['id'] ?? '').slice(0, 64),
      start: Number(z['start']),
      end: Number(z['end']),
      x: Number(z['x']),
      y: Number(z['y']),
      scale: Number(z['scale']),
    }
    if ([zoom.start, zoom.end, zoom.x, zoom.y, zoom.scale].every(Number.isFinite)) zooms.push(zoom)
  }
  return normalizeZooms(zooms, durationMs)
}

/** Graphe de filtres ffmpeg : sélection des plages de chaque entrée puis concaténation. */
export function filterGraph(runs: RenderRun[], width: number, height: number): string {
  const parts: string[] = []
  const labels: string[] = []
  runs.forEach((run, k) => {
    const frames = frameRanges(run.ranges)
    const expr = frames
      .map(
        ([a, b]) =>
          `between(t\\,${(a / FPS - 0.001).toFixed(4)}\\,${(b / FPS - 0.001).toFixed(4)})`,
      )
      .join('+')
    const seconds = frames.reduce((n, [a, b]) => n + (b - a) / FPS, 0)
    // Zooms en temps source, avant la sélection des plages.
    let zoom = ''
    if (run.zooms?.length) {
      const e = zoomExpr(run.zooms)
      zoom = `zoompan=z='${e.z}':x='${e.x}':y='${e.y}':d=1:s=${width}x${height}:fps=${FPS},`
    }
    parts.push(
      `[${k}:v:0]setpts=PTS-STARTPTS,fps=${FPS},${zoom}select='${expr}',setpts=N/${FPS}/TB,` +
        `scale=${width}:${height}:force_original_aspect_ratio=decrease,` +
        `pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${k}]`,
    )
    parts.push(
      run.hasAudio
        ? `[${k}:a:0]asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,` +
            `aselect='${expr}',asetpts=N/SR/TB[a${k}]`
        : `anullsrc=r=48000:cl=stereo,atrim=duration=${seconds.toFixed(4)}[a${k}]`,
    )
    labels.push(`[v${k}][a${k}]`)
  })
  parts.push(`${labels.join('')}concat=n=${runs.length}:v=1:a=1[v][a]`)
  return parts.join(';\n')
}

export function renderArgs(runs: RenderRun[], scriptPath: string, output: string): string[] {
  return [
    '-hide_banner',
    '-nostdin',
    '-y',
    ...runs.flatMap((r) => ['-i', r.path]),
    '-filter_complex_script',
    scriptPath,
    '-map',
    '[v]',
    '-map',
    '[a]',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '23',
    '-r',
    String(FPS),
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-movflags',
    '+faststart',
    '-progress',
    'pipe:1',
    '-nostats',
    output,
  ]
}

/** Dimensions paires (H.264). */
const even = (n: number) => Math.max(2, Math.round(n / 2) * 2)

export interface MontageDeps {
  library: Library
  transcripts: TranscriptStore
  probe(path: string): Promise<{ hasAudio: boolean }>
  onProgress(videoId: string, ratio: number | null): void
  binary?: string
  now?: () => Date
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

export class MontageService {
  private running = new Set<string>()

  constructor(private readonly deps: MontageDeps) {}

  /** Pistes connues d'une vidéo et leur durée. */
  private async trackDurations(videoId: string, plan: EditPlan | null) {
    const info = await this.deps.library.editInfo(videoId)
    const durations: Record<string, number> = { [SELF]: info.sourceDurationMs }
    const known = { ...(info.edit?.sources ?? {}), ...(plan?.sources ?? {}) }
    for (const key of Object.keys(info.clipFiles)) {
      const src = known[key]
      if (src) durations[key] = src.durationMs
    }
    return { info, durations }
  }

  /** Vérifie un montage reçu d'une fenêtre. */
  private validate(plan: unknown, durations: Record<string, number>): EditPlan {
    if (!isObject(plan) || !Array.isArray(plan['clips'])) throw bad(t('principal.montageInvalide'))
    const clips = plan['clips'] as unknown[]
    if (!clips.length) throw bad(t('principal.garderUnClip'))
    if (clips.length > 500) throw bad(t('principal.tropDeClips'))
    const out: EditPlan = {
      clips: clips.map((c) => {
        if (!isObject(c) || typeof c['id'] !== 'string' || typeof c['track'] !== 'string')
          throw bad(t('principal.clipInvalide'))
        const max = durations[c['track']]
        const start = Number(c['start'])
        const end = Number(c['end'])
        if (max === undefined || !(start >= 0) || !(end > start) || end > max + 50)
          throw bad(t('principal.clipInvalide'))
        return { id: c['id'].slice(0, 64), track: c['track'], start, end: Math.min(end, max) }
      }),
      cutWords: Array.isArray(plan['cutWords'])
        ? (plan['cutWords'] as unknown[])
            .filter((x): x is string => typeof x === 'string')
            .slice(0, 100_000)
        : [],
      cutFillers: plan['cutFillers'] === true,
      cutSilences: plan['cutSilences'] === true,
      sources: {},
    }
    const zooms = parseZooms(plan['zooms'], durations[SELF] ?? 0)
    if (zooms.length) out.zooms = zooms
    const sources = isObject(plan['sources']) ? plan['sources'] : {}
    for (const c of out.clips) {
      if (c.track === SELF || out.sources[c.track]) continue
      const s = sources[c.track]
      if (!isObject(s)) throw bad(t('principal.clipInvalide'))
      out.sources[c.track] = {
        videoId: String(s['videoId'] ?? ''),
        title: String(s['title'] ?? '').slice(0, 200),
        durationMs: durations[c.track]!,
      }
    }
    return out
  }

  /**
   * Ajoute une autre vidéo de la bibliothèque au montage : son fichier est lié (ou copié) dans
   * le dossier interne de la vidéo, sa transcription devient une nouvelle piste.
   */
  async addClip(videoId: string, otherId: string): Promise<{ track: string; source: ClipSource }> {
    if (videoId === otherId) throw bad(t('principal.choisirAutreVideo'))
    const other = await this.deps.library.editInfo(otherId)
    await this.deps.library.editInfo(videoId)
    const track = `k${newId().replace(/-/g, '').slice(0, 12)}`
    const target = join(this.deps.library.originalsFor(videoId), `${track}.mp4`)
    await mkdir(dirname(target), { recursive: true })
    await link(other.filePath, target).catch(() => copyFile(other.filePath, target))
    const otherDoc = await this.deps.transcripts.get(otherId)
    const doc = (await this.deps.transcripts.get(videoId)) ?? emptyDoc(this.now())
    const otherSegments = other.edit
      ? planSegments(other.edit, otherDoc?.tracks ?? {})
      : identitySegments(other.durationMs)
    const clipTrack: Track = otherDoc
      ? flattenTracks(otherDoc.tracks, otherSegments)
      : { words: [], lines: [] }
    await this.deps.transcripts.save(videoId, {
      ...doc,
      tracks: { ...doc.tracks, [track]: clipTrack },
    })
    await this.deps.library.addClipFile(videoId, track, target)
    return { track, source: { videoId: otherId, title: other.title, durationMs: other.durationMs } }
  }

  private now() {
    return (this.deps.now ?? (() => new Date()))()
  }

  /** Applique un montage : rendu, puis remplacement du fichier (l'original est gardé). */
  async apply(videoId: string, rawPlan: unknown): Promise<VideoDto> {
    if (this.running.has(videoId))
      throw new LibraryError(409, 'busy', t('principal.montageEnCours'))
    this.running.add(videoId)
    try {
      const { info, durations } = await this.trackDurations(videoId, rawPlan as EditPlan)
      const plan = this.validate(rawPlan, durations)
      const doc = await this.deps.transcripts.get(videoId)
      const segments = planSegments(plan, doc?.tracks ?? {})
      if (!segments.length) throw bad(t('principal.montageVide'))
      const identity =
        segments.length === 1 &&
        segments[0]!.track === SELF &&
        segments[0]!.start <= 1 &&
        segments[0]!.end >= info.sourceDurationMs - 50 &&
        !plan.zooms?.length
      if (identity) return await this.deps.library.revertEdit(videoId)

      const files = new Map<string, { path: string; hasAudio: boolean }>()
      for (const track of new Set(segments.map((s) => s.track))) {
        const path = track === SELF ? info.sourcePath : info.clipFiles[track]
        if (!path) throw bad(t('principal.clipIntrouvable'))
        files.set(track, {
          path,
          hasAudio: (await this.deps.probe(path)).hasAudio,
          ...(track === SELF && plan.zooms?.length ? { zooms: plan.zooms } : {}),
        })
      }
      const runs = toRuns(segments, (t) => files.get(t)!)
      const width = even(info.width ?? 1280)
      const height = even(info.height ?? 720)
      const out = `${info.filePath}.montage.mp4`
      const script = `${info.filePath}.montage.txt`
      await writeFile(script, filterGraph(runs, width, height))
      try {
        await this.ffmpeg(renderArgs(runs, script, out), segmentsDuration(segments), (r) =>
          this.deps.onProgress(videoId, r),
        )
      } catch (err) {
        await rm(out, { force: true })
        throw err
      } finally {
        await rm(script, { force: true })
      }
      return await this.deps.library.applyEdit(videoId, plan, out)
    } finally {
      this.running.delete(videoId)
      this.deps.onProgress(videoId, null)
    }
  }

  isRunning(videoId: string) {
    return this.running.has(videoId)
  }

  private ffmpeg(args: string[], durationMs: number, onProgress: (r: number) => void) {
    return new Promise<void>((resolve, reject) => {
      const child = spawn(this.deps.binary ?? ffmpegBinary(), args, { windowsHide: true })
      let stderr = ''
      let pending = ''
      child.stdout.setEncoding('utf8')
      child.stdout.on('data', (d: string) => {
        pending += d
        const lines = pending.split('\n')
        pending = lines.pop() ?? ''
        for (const line of lines) {
          const ms = parseProgressMs(line)
          if (ms !== null && durationMs > 0) onProgress(Math.min(0.99, ms / durationMs))
        }
      })
      child.stderr.setEncoding('utf8')
      child.stderr.on('data', (d: string) => (stderr = (stderr + d).slice(-4000)))
      child.on('error', reject)
      child.on('close', (code) =>
        code === 0
          ? resolve()
          : reject(
              new Error(
                t('principal.montageEchec', { detail: stderr.trim().split('\n').pop() ?? '' }),
              ),
            ),
      )
    })
  }
}
