import { hash, verify } from '@node-rs/argon2'
import { createHash, randomBytes } from 'node:crypto'
import type { Db } from './db/index.js'
import type { User } from './db/schema.js'

/** Recommandation OWASP pour argon2id (19 Mio, 2 passes). */
const ARGON2 = { memoryCost: 19_456, timeCost: 2, parallelism: 1 }

export const hashPassword = (password: string) => hash(password, ARGON2)
export const verifyPassword = (stored: string, password: string) =>
  verify(stored, password).catch(() => false)

/** Hachage de comparaison pour éviter qu'un e-mail inconnu réponde plus vite (énumération). */
let dummyHash: Promise<string> | null = null
export const dummyVerify = async (password: string) => {
  dummyHash ??= hashPassword('mot-de-passe-factice')
  await verifyPassword(await dummyHash, password)
  return false
}

export const normalizeEmail = (email: string) => email.trim().toLowerCase()
export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
/** Règle de l'écran 14 : au moins 8 caractères. */
export const MIN_PASSWORD = 8

/** Jeton opaque (256 bits) ; seule son empreinte SHA-256 est stockée. */
export function newToken(): { token: string; hash: string } {
  const token = randomBytes(32).toString('base64url')
  return { token, hash: tokenHash(token) }
}
export const tokenHash = (token: string) => createHash('sha256').update(token).digest('hex')

export async function createSession(db: Db, userId: string, days: number): Promise<string> {
  const { token, hash } = newToken()
  await db
    .insertInto('sessions')
    .values({
      user_id: userId,
      token_hash: hash,
      expires_at: new Date(Date.now() + days * 86_400_000),
    })
    .execute()
  return token
}

/** Utilisateur d'un jeton valide ; prolonge la session (glissante). */
export async function userFromToken(db: Db, token: string, days: number): Promise<User | null> {
  const row = await db
    .selectFrom('sessions')
    .innerJoin('users', 'users.id', 'sessions.user_id')
    .selectAll('users')
    .select(['sessions.id as session_id', 'sessions.last_used_at'])
    .where('sessions.token_hash', '=', tokenHash(token))
    .where('sessions.expires_at', '>', new Date())
    .executeTakeFirst()
  if (!row) return null
  const { session_id, last_used_at, ...user } = row
  // Écriture au plus une fois par heure.
  if (Date.now() - new Date(last_used_at).getTime() > 3_600_000) {
    await db
      .updateTable('sessions')
      .set({ last_used_at: new Date(), expires_at: new Date(Date.now() + days * 86_400_000) })
      .where('id', '=', session_id)
      .execute()
  }
  return user
}

export const deleteSession = (db: Db, token: string) =>
  db.deleteFrom('sessions').where('token_hash', '=', tokenHash(token)).execute()

export function initials(firstName: string, lastName: string): string {
  return `${firstName.trim()[0] ?? ''}${lastName.trim()[0] ?? ''}`.toLocaleUpperCase('fr-FR') || '?'
}
