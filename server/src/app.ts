import Fastify, { type FastifyServerOptions } from 'fastify'
import type { AppContext } from './context.js'
import { sendError } from './http.js'
import { authRoutes } from './routes/auth.js'
import { libraryRoutes } from './routes/library.js'
import { mediaRoutes } from './routes/media.js'
import { videoRoutes } from './routes/videos.js'

/** Construit l'application Fastify (séparée de l'écoute réseau pour les tests). */
export function buildApp(ctx: AppContext | null, opts: FastifyServerOptions = {}) {
  const app = Fastify({ trustProxy: true, ...opts })

  // Parties de vidéo et miniatures : corps binaires bruts.
  app.addContentTypeParser(
    ['application/octet-stream', 'image/jpeg'],
    { parseAs: 'buffer' },
    (_req, body, done) => done(null, body),
  )
  app.setErrorHandler((err, _req, reply) => sendError(reply, err))
  app.setNotFoundHandler((_req, reply) =>
    reply.status(404).send({ error: 'not_found', message: 'Adresse introuvable.' }),
  )

  app.get('/health', async () => ({ status: 'ok' as const }))

  if (ctx) {
    authRoutes(app, ctx)
    videoRoutes(app, ctx)
    libraryRoutes(app, ctx)
    mediaRoutes(app, ctx)
  }
  return app
}
