import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname } from 'node:path'
import { Readable } from 'node:stream'

export const MEDIA_SCHEME = 'sargo-media'

const MIME: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.m4v': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.jpg': 'image/jpeg',
}

/** Interprète `Range: bytes=…` ; null si absent ou invalide (réponse complète). */
export function parseRange(
  header: string | null,
  size: number,
): { start: number; end: number } | null {
  const m = header ? /^bytes=(\d*)-(\d*)$/.exec(header.trim()) : null
  if (!m || (m[1] === '' && m[2] === '') || size === 0) return null
  let start: number
  let end: number
  if (m[1] === '') {
    // « bytes=-500 » : les 500 derniers octets.
    start = Math.max(0, size - Number(m[2]))
    end = size - 1
  } else {
    start = Number(m[1])
    end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1)
  }
  if (start > end || start >= size) return null
  return { start, end }
}

/**
 * Réponse HTTP d'un fichier local, avec prise en charge des requêtes partielles
 * (nécessaires pour avancer dans une vidéo).
 */
export async function fileResponse(path: string, rangeHeader: string | null): Promise<Response> {
  const { size } = await stat(path)
  const type = MIME[extname(path).toLowerCase()] ?? 'application/octet-stream'
  const range = parseRange(rangeHeader, size)
  const headers: Record<string, string> = { 'Content-Type': type, 'Accept-Ranges': 'bytes' }
  if (!range) {
    headers['Content-Length'] = String(size)
    return new Response(Readable.toWeb(createReadStream(path)) as ReadableStream, {
      status: 200,
      headers,
    })
  }
  headers['Content-Length'] = String(range.end - range.start + 1)
  headers['Content-Range'] = `bytes ${range.start}-${range.end}/${size}`
  const stream = createReadStream(path, { start: range.start, end: range.end })
  return new Response(Readable.toWeb(stream) as ReadableStream, { status: 206, headers })
}
