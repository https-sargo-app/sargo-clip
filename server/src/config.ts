import { z } from 'zod'

/**
 * Configuration par variables d'environnement (auto-hébergement).
 * Voir deploy/.env.example pour la liste commentée.
 */
const schema = z.object({
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().int().positive().default(3000),
  /** Adresse publique de l'API, utilisée dans les liens de lecture signés. */
  PUBLIC_URL: z.string().url().default('http://localhost:3000'),
  DATABASE_URL: z.string().min(1),
  S3_ENDPOINT: z.string().url(),
  S3_REGION: z.string().default('us-east-1'),
  S3_BUCKET: z.string().min(3).default('sargo-clip'),
  S3_ACCESS_KEY: z.string().min(1),
  S3_SECRET_KEY: z.string().min(1),
  /** Secret des liens de lecture signés (32 caractères au moins). */
  MEDIA_SECRET: z.string().min(32),
  /** Durée de validité des sessions, en jours. */
  SESSION_DAYS: z.coerce.number().int().positive().default(60),
  /** Inscriptions ouvertes à tous (sinon seuls les comptes existants se connectent). */
  ALLOW_SIGNUP: z
    .enum(['true', 'false'])
    .default('true')
    .transform((v) => v === 'true'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
})

export type Config = z.infer<typeof schema>

export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const parsed = schema.safeParse(env)
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join('.')} : ${i.message}`).join('\n')
    throw new Error(`Configuration invalide :\n${issues}`)
  }
  return parsed.data
}
