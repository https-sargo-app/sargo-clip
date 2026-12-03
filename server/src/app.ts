import Fastify, { type FastifyServerOptions } from 'fastify'

/** Construit l'application Fastify (séparée de l'écoute réseau pour les tests). */
export function buildApp(opts: FastifyServerOptions = {}) {
  const app = Fastify(opts)

  app.get('/health', async () => ({ status: 'ok' as const }))

  return app
}
