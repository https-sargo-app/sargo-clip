import type { FastifyReply, FastifyRequest } from 'fastify'
import type { z } from 'zod'
import { userFromToken } from './auth.js'
import type { AppContext } from './context.js'
import type { User } from './db/schema.js'
import { ApiError, badRequest, unauthorized } from './errors.js'

/** Jeton `Authorization: Bearer …`. */
export function bearer(req: FastifyRequest): string | null {
  const h = req.headers.authorization
  return h?.startsWith('Bearer ') ? h.slice(7).trim() || null : null
}

/** Utilisateur connecté, ou 401. */
export async function requireUser(ctx: AppContext, req: FastifyRequest): Promise<User> {
  const token = bearer(req)
  const user = token ? await userFromToken(ctx.db, token, ctx.config.SESSION_DAYS) : null
  if (!user) throw unauthorized()
  return user
}

/** Valide une entrée (corps, paramètres, requête) ; 400 avec un message lisible. */
export function parse<T extends z.ZodType>(schema: T, value: unknown): z.infer<T> {
  const res = schema.safeParse(value)
  if (!res.success) {
    const first = res.error.issues[0]
    throw badRequest(
      first?.message && !first.message.startsWith('Invalid') ? first.message : 'Requête invalide.',
    )
  }
  return res.data
}

export function sendError(reply: FastifyReply, err: unknown) {
  if (err instanceof ApiError) {
    return reply.status(err.status).send({ error: err.code, message: err.message })
  }
  const e = err as { statusCode?: number; code?: string }
  if (e.statusCode === 413) {
    return reply.status(413).send({ error: 'too_large', message: 'Fichier trop volumineux.' })
  }
  if (e.statusCode && e.statusCode < 500) {
    return reply.status(e.statusCode).send({ error: 'bad_request', message: 'Requête invalide.' })
  }
  reply.log.error(err)
  return reply
    .status(500)
    .send({ error: 'internal', message: 'Une erreur est survenue. Réessayez dans un instant.' })
}

/**
 * Limiteur simple en mémoire (une instance d'API) : `max` tentatives par fenêtre.
 * Suffisant contre le forçage de mots de passe ; à remplacer par Redis si l'API est répliquée.
 */
export class RateLimiter {
  private readonly hits = new Map<string, { count: number; reset: number }>()
  constructor(
    private readonly max: number,
    private readonly windowMs: number,
  ) {}
  hit(key: string, now = Date.now()): boolean {
    const entry = this.hits.get(key)
    if (!entry || entry.reset < now) {
      this.hits.set(key, { count: 1, reset: now + this.windowMs })
      if (this.hits.size > 10_000) this.prune(now)
      return true
    }
    entry.count++
    return entry.count <= this.max
  }
  private prune(now: number) {
    for (const [k, v] of this.hits) if (v.reset < now) this.hits.delete(k)
  }
}
