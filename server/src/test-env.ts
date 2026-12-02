import pg from 'pg'
import { randomBytes } from 'node:crypto'
import { buildApp } from './app.js'
import { loadConfig } from './config.js'
import { createDb, migrate } from './db/index.js'
import { Storage } from './storage.js'

/**
 * Environnement d'intégration : base PostgreSQL et compartiment S3 jetables.
 * Variables : TEST_DATABASE_URL (base d'administration), TEST_S3_ENDPOINT, TEST_S3_ACCESS_KEY,
 * TEST_S3_SECRET_KEY. Voir server/compose.dev.yml.
 */
export const integrationEnv = {
  databaseUrl: process.env['TEST_DATABASE_URL'] ?? 'postgres://sargo:sargo@127.0.0.1:5433/sargo',
  s3Endpoint: process.env['TEST_S3_ENDPOINT'] ?? 'http://127.0.0.1:8333',
  s3AccessKey: process.env['TEST_S3_ACCESS_KEY'] ?? 'sargo-dev',
  s3SecretKey: process.env['TEST_S3_SECRET_KEY'] ?? 'sargo-dev-secret',
}

export async function integrationAvailable(): Promise<boolean> {
  const client = new pg.Client({ connectionString: integrationEnv.databaseUrl })
  try {
    await client.connect()
    await client.end()
    const res = await fetch(integrationEnv.s3Endpoint).catch(() => null)
    return res !== null
  } catch {
    return false
  }
}

export async function createTestApp() {
  const suffix = randomBytes(4).toString('hex')
  const dbName = `sargo_test_${suffix}`
  const admin = new pg.Client({ connectionString: integrationEnv.databaseUrl })
  await admin.connect()
  await admin.query(`CREATE DATABASE ${dbName}`)
  await admin.end()
  const url = new URL(integrationEnv.databaseUrl)
  url.pathname = `/${dbName}`

  const config = loadConfig({
    DATABASE_URL: url.toString(),
    S3_ENDPOINT: integrationEnv.s3Endpoint,
    S3_BUCKET: `sargo-test-${suffix}`,
    S3_ACCESS_KEY: integrationEnv.s3AccessKey,
    S3_SECRET_KEY: integrationEnv.s3SecretKey,
    MEDIA_SECRET: randomBytes(32).toString('hex'),
    PUBLIC_URL: 'http://localhost:3000',
    LOG_LEVEL: 'silent',
  })
  const db = createDb(config.DATABASE_URL)
  await migrate(db)
  const storage = new Storage({
    endpoint: config.S3_ENDPOINT,
    region: config.S3_REGION,
    bucket: config.S3_BUCKET,
    accessKey: config.S3_ACCESS_KEY,
    secretKey: config.S3_SECRET_KEY,
  })
  await storage.ensureBucket()
  const ctx = { config, db, storage }
  const app = buildApp(ctx)
  await app.ready()

  async function close() {
    await storage.destroyBucket().catch(() => undefined)
    await app.close()
    await db.destroy()
    const a = new pg.Client({ connectionString: integrationEnv.databaseUrl })
    await a.connect()
    await a.query(`DROP DATABASE IF EXISTS ${dbName} WITH (FORCE)`)
    await a.end()
  }
  return { app, ctx, close }
}
