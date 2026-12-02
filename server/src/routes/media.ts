import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { AppContext } from '../context.js'
import { ApiError } from '../errors.js'
import { parse } from '../http.js'
import { verifyMedia, type MediaKind } from '../signing.js'

const query = z.object({ exp: z.coerce.number().int(), sig: z.string().min(10).max(100) })
const RANGE_RE = /^bytes=\d*-\d*$/

/** Lecture des fichiers par lien signé, avec prise en charge des requêtes partielles (Range). */
export function mediaRoutes(app: FastifyInstance, ctx: AppContext) {
  const { db, storage, config } = ctx

  const serve = (kind: MediaKind) =>
    app.get(`/media/${kind === 'video' ? 'videos' : 'thumbnails'}/:id`, async (req, reply) => {
      const { id } = parse(z.object({ id: z.string().uuid() }), req.params)
      const { exp, sig } = parse(query, req.query)
      if (!verifyMedia(config.MEDIA_SECRET, kind, id, exp, sig)) {
        throw new ApiError(403, 'expired', 'Lien de lecture expiré.')
      }
      const video = await db
        .selectFrom('videos')
        .select(['storage_key', 'thumbnail_key', 'status', 'mime_type'])
        .where('id', '=', id)
        .executeTakeFirst()
      const key = kind === 'video' ? video?.storage_key : video?.thumbnail_key
      if (!video || !key || (kind === 'video' && video.status !== 'ready')) {
        throw new ApiError(404, 'not_found', 'Fichier introuvable.')
      }
      const range =
        typeof req.headers.range === 'string' && RANGE_RE.test(req.headers.range)
          ? req.headers.range
          : undefined
      const obj = await storage.get(key, range)
      reply
        .header(
          'Content-Type',
          obj.contentType ?? (kind === 'video' ? video.mime_type : 'image/jpeg'),
        )
        .header('Accept-Ranges', 'bytes')
        .header('Cache-Control', 'private, max-age=3600')
        .header('Cross-Origin-Resource-Policy', 'cross-origin')
      if (obj.contentLength !== undefined) reply.header('Content-Length', obj.contentLength)
      if (range && obj.contentRange) reply.status(206).header('Content-Range', obj.contentRange)
      return reply.send(obj.body)
    })

  serve('video')
  serve('thumbnail')
}
