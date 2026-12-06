/** Opérations de l'étape 4 (sous-titres, transcription, montage, recherche) exposées aux fenêtres. */
import { t } from '../shared/i18n'
import type { CaptionsDto, MediaOperations, VideoHit } from '../shared/api-ops'
import {
  DEFAULT_STYLE,
  excerpt,
  findMatches,
  identitySegments,
  outputLines,
  planSegments,
  toSrt,
  type Segment,
  type TranscriptDoc,
} from '../shared/transcript'
import { LibraryError, type Library } from './library'
import type { MontageService } from './montage'
import type { Click } from '../shared/zoom'
import { normalizeTag, shownChapters } from '../shared/chapters'
import type { TranscriptionService } from './transcription'
import { emptyDoc, isStyle, isTracks, type TranscriptStore } from './transcripts'

export interface MediaApiDeps {
  library: Library
  transcripts: TranscriptStore
  transcription: TranscriptionService
  montage: MontageService
  clicks: {
    get(id: string): Promise<{ clicks: Click[]; reviewed: boolean }>
    markReviewed(id: string): Promise<void>
  }
  waveform(path: string, buckets: number): Promise<number[]>
  now?: () => Date
}

const MAX_RESULTS = 30

export function mediaOperations(deps: MediaApiDeps): {
  [K in keyof MediaOperations]: (
    ...args: MediaOperations[K]['args']
  ) => Promise<MediaOperations[K]['result']>
} {
  const { library, transcripts, transcription, montage } = deps
  const now = () => (deps.now ?? (() => new Date()))()

  async function segmentsOf(id: string, doc: TranscriptDoc | null): Promise<Segment[]> {
    const info = await library.editInfo(id)
    return info.edit
      ? planSegments(info.edit, doc?.tracks ?? {})
      : identitySegments(info.durationMs)
  }

  /** Waveforms gardées en mémoire (le fichier change seulement après un montage). */
  const waves = new Map<string, Promise<number[]>>()

  return {
    'captions.get': async (id) => {
      const info = await library.editInfo(id)
      const doc = await transcripts.get(id)
      const dto: CaptionsDto = {
        videoId: id,
        title: info.title,
        language: doc?.language ?? 'fr',
        autoLanguage: doc?.autoLanguage ?? true,
        style: doc?.style ?? { ...DEFAULT_STYLE },
        tracks: doc?.tracks ?? {},
        transcribed: !!doc?.tracks['self'],
        plan: info.edit,
        sourceDurationMs: info.sourceDurationMs,
        durationMs: info.durationMs,
        sourceUrls: Object.fromEntries(
          ['self', ...Object.keys(info.clipFiles)].map((t) => [t, sourceUrl(id, t)]),
        ),
      }
      return dto
    },
    'captions.save': async (id, body) => {
      if (!isTracks(body?.tracks) || !isStyle(body?.style))
        throw new LibraryError(400, 'bad_request', t('principal.sousTitresInvalides'))
      await library.editInfo(id)
      const doc = (await transcripts.get(id)) ?? emptyDoc(now())
      // Les mots viennent de la transcription : seules les lignes et le style sont repris.
      const tracks = { ...doc.tracks }
      for (const [key, t] of Object.entries(body.tracks)) {
        const words = tracks[key]?.words ?? []
        tracks[key] = { words, lines: t.lines }
      }
      await transcripts.save(id, {
        ...doc,
        style: body.style,
        tracks,
        updatedAt: now().toISOString(),
      })
      const segments = await segmentsOf(id, { ...doc, tracks })
      await library.setCaptions(id, outputLines(tracks, segments).length > 0)
    },
    'transcription.status': () => transcription.status(),
    'transcription.downloadModel': async () => {
      void transcription.downloadModel()
    },
    'transcription.cancelDownload': async () => transcription.cancelDownload(),
    'transcription.removeModel': () => transcription.removeModel(),
    'transcription.start': (id, language) =>
      transcription.start(
        id,
        typeof language === 'string' && /^[a-z]{2,3}$/.test(language) ? language : null,
      ),
    'transcription.cancel': async (id) => transcription.cancel(id),
    'media.waveform': async (id, buckets) => {
      const info = await library.editInfo(id)
      const n = Math.max(8, Math.min(2000, Math.floor(buckets)))
      const key = `${info.filePath}|${info.durationMs}|${n}`
      let wave = waves.get(key)
      if (!wave) {
        wave = deps.waveform(info.filePath, n).catch(() => new Array<number>(n).fill(0))
        waves.set(key, wave)
        if (waves.size > 50) waves.delete(waves.keys().next().value!)
      }
      return wave
    },
    'montage.addClip': async (id, otherId) => {
      const res = await montage.addClip(id, otherId)
      const doc = await transcripts.get(id)
      return {
        ...res,
        data: doc?.tracks[res.track] ?? { words: [], lines: [] },
        url: sourceUrl(id, res.track),
      }
    },
    'montage.apply': async (id, plan) => {
      const dto = await montage.apply(id, plan)
      // Zooms vus au montage : ils ne sont plus proposés d'office.
      if (Array.isArray((plan as { zooms?: unknown } | null)?.zooms))
        await deps.clicks.markReviewed(id).catch(() => undefined)
      return dto
    },
    'montage.revert': (id) => library.revertEdit(id),
    'montage.clicks': async (id) => {
      await library.editInfo(id)
      return deps.clicks.get(id)
    },
    'search.query': async (query) => {
      const q = query.trim()
      if (!q) return { videos: [], folders: [] }
      // « #démo » : tags seulement ; sinon tags, titres, chapitres et transcription.
      const tagQuery = normalizeTag(q)
      const onlyTags = q.startsWith('#')
      const videos: VideoHit[] = []
      for (const video of await library.activeVideos()) {
        const tags = tagQuery ? video.tags.filter((t) => t.includes(tagQuery)) : []
        const hit: VideoHit = {
          video,
          inTitle: !onlyTags && findMatches(video.title, q).length > 0,
          lines: [],
          tags,
          chapter: null,
        }
        if (onlyTags) {
          if (tags.length) videos.push(hit)
          if (videos.length >= MAX_RESULTS) break
          continue
        }
        const doc = video.hasCaptions ? await transcripts.get(video.id) : null
        if (video.chapters.length) {
          const segments = await segmentsOf(video.id, doc)
          for (const c of shownChapters(video.chapters, segments)) {
            const [m] = findMatches(c.title, q)
            if (!m) continue
            hit.chapter = { start: c.out, ...excerpt(c.title, m) }
            break
          }
        }
        if (doc) {
          for (const l of outputLines(doc.tracks, await segmentsOf(video.id, doc))) {
            const [m] = findMatches(l.text, q)
            if (!m) continue
            hit.lines.push({ start: l.start, ...excerpt(l.text, m) })
            if (hit.lines.length >= 3) break
          }
        }
        if (hit.inTitle || hit.lines.length || hit.tags.length || hit.chapter) videos.push(hit)
        if (videos.length >= MAX_RESULTS) break
      }
      const folders = (await library.operations['folders.list']()).filter(
        (f) => findMatches(f.name, q).length > 0,
      )
      return { videos, folders }
    },
  }
}

/** Fichier .srt de la vidéo telle qu'elle est (montage compris). */
export async function srtFor(
  library: Library,
  transcripts: TranscriptStore,
  id: string,
): Promise<{ title: string; srt: string }> {
  const info = await library.editInfo(id)
  const doc = await transcripts.get(id)
  const segments = info.edit
    ? planSegments(info.edit, doc?.tracks ?? {})
    : identitySegments(info.durationMs)
  const lines = doc ? outputLines(doc.tracks, segments) : []
  if (!lines.length) throw new LibraryError(409, 'no_captions', t('principal.pasDeSousTitres'))
  return { title: info.title, srt: toSrt(lines, doc?.style.maxChars) }
}

/** Adresse d'un fichier source du montage ; le paramètre évite une copie périmée en cache. */
function sourceUrl(videoId: string, track: string): string {
  return `sargo-media://source/${encodeURIComponent(videoId)}/${encodeURIComponent(track)}?v=${Date.now()}`
}
