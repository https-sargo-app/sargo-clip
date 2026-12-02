import type { AuthResponse, MeDto } from '@sargo/api'
import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import {
  createSession,
  deleteSession,
  dummyVerify,
  EMAIL_RE,
  hashPassword,
  initials,
  MIN_PASSWORD,
  normalizeEmail,
  verifyPassword,
} from '../auth.js'
import type { AppContext } from '../context.js'
import type { Db } from '../db/index.js'
import type { User } from '../db/schema.js'
import { ApiError } from '../errors.js'
import { bearer, parse, RateLimiter, requireUser } from '../http.js'

const email = z.string().trim().max(254).regex(EMAIL_RE, 'Saisissez une adresse e-mail valide.')

const registerSchema = z.object({
  firstName: z.string().trim().min(1, 'Saisissez votre prénom.').max(80),
  lastName: z.string().trim().min(1, 'Saisissez votre nom.').max(80),
  email,
  password: z.string().min(MIN_PASSWORD, 'Au moins 8 caractères.').max(256),
})

const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Saisissez votre mot de passe.').max(256),
})

export async function meOf(db: Db, user: User): Promise<MeDto> {
  const workspaces = await db
    .selectFrom('memberships')
    .innerJoin('workspaces', 'workspaces.id', 'memberships.workspace_id')
    .select([
      'workspaces.id',
      'workspaces.name',
      'memberships.role',
      (eb) =>
        eb
          .selectFrom('memberships as m2')
          .select((e) => e.fn.countAll<number>().as('n'))
          .whereRef('m2.workspace_id', '=', 'workspaces.id')
          .as('memberCount'),
    ])
    .where('memberships.user_id', '=', user.id)
    .orderBy('memberships.created_at')
    .execute()
  return {
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      name: `${user.first_name} ${user.last_name}`.trim(),
      initials: initials(user.first_name, user.last_name),
    },
    workspaces: workspaces.map((w) => ({
      id: w.id,
      name: w.name,
      role: w.role,
      memberCount: Number(w.memberCount),
    })),
  }
}

export function authRoutes(app: FastifyInstance, ctx: AppContext) {
  const { db, config } = ctx
  const loginLimiter = new RateLimiter(10, 15 * 60_000)

  app.post('/api/v1/auth/register', async (req, reply): Promise<AuthResponse> => {
    if (!config.ALLOW_SIGNUP) {
      throw new ApiError(403, 'signup_closed', 'Les inscriptions sont fermées sur ce serveur.')
    }
    const body = parse(registerSchema, req.body)
    const address = normalizeEmail(body.email)
    const passwordHash = await hashPassword(body.password)
    const user = await db.transaction().execute(async (tx) => {
      const created = await tx
        .insertInto('users')
        .values({
          email: address,
          password_hash: passwordHash,
          first_name: body.firstName,
          last_name: body.lastName,
        })
        .onConflict((oc) => oc.column('email').doNothing())
        .returningAll()
        .executeTakeFirst()
      if (!created) {
        throw new ApiError(409, 'email_taken', 'Un compte existe déjà avec cette adresse e-mail.')
      }
      // Chaque inscription crée son espace de travail et l'espace « Tout … » (ouvert, par défaut).
      const workspaceName = `Espace de ${body.firstName}`
      const ws = await tx
        .insertInto('workspaces')
        .values({ name: workspaceName })
        .returning('id')
        .executeTakeFirstOrThrow()
      await tx
        .insertInto('memberships')
        .values({ workspace_id: ws.id, user_id: created.id, role: 'owner' })
        .execute()
      const space = await tx
        .insertInto('spaces')
        .values({
          workspace_id: ws.id,
          name: `Tout ${workspaceName}`,
          kind: 'open',
          is_default: true,
          created_by: created.id,
        })
        .returning('id')
        .executeTakeFirstOrThrow()
      await tx
        .insertInto('space_members')
        .values({ space_id: space.id, user_id: created.id, role: 'manager' })
        .execute()
      return created
    })
    const token = await createSession(db, user.id, config.SESSION_DAYS)
    reply.status(201)
    return { token, me: await meOf(db, user) }
  })

  app.post('/api/v1/auth/login', async (req): Promise<AuthResponse> => {
    const body = parse(loginSchema, req.body)
    const address = normalizeEmail(body.email)
    if (!loginLimiter.hit(`${req.ip}:${address}`)) {
      throw new ApiError(429, 'too_many_attempts', 'Trop de tentatives. Réessayez dans 15 minutes.')
    }
    const user = await db
      .selectFrom('users')
      .selectAll()
      .where('email', '=', address)
      .executeTakeFirst()
    const ok = user
      ? await verifyPassword(user.password_hash, body.password)
      : await dummyVerify(body.password)
    if (!user || !ok) {
      throw new ApiError(401, 'invalid_credentials', 'E-mail ou mot de passe incorrect.')
    }
    const token = await createSession(db, user.id, config.SESSION_DAYS)
    return { token, me: await meOf(db, user) }
  })

  app.post('/api/v1/auth/logout', async (req, reply) => {
    const token = bearer(req)
    if (token) await deleteSession(db, token)
    return reply.status(204).send()
  })

  app.get('/api/v1/me', async (req): Promise<MeDto> => meOf(db, await requireUser(ctx, req)))
}
