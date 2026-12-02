import { buildApp } from './app.js'
import { loadConfig } from './config.js'
import { createDb, migrate } from './db/index.js'
import { purge } from './services/purge.js'
import { Storage } from './storage.js'

const config = loadConfig()
const db = createDb(config.DATABASE_URL)
const storage = new Storage({
  endpoint: config.S3_ENDPOINT,
  region: config.S3_REGION,
  bucket: config.S3_BUCKET,
  accessKey: config.S3_ACCESS_KEY,
  secretKey: config.S3_SECRET_KEY,
})
const ctx = { config, db, storage }
const app = buildApp(ctx, { logger: { level: config.LOG_LEVEL } })

async function main() {
  await migrate(db)
  await storage.ensureBucket()
  // Corbeille (30 jours) et envois abandonnés : vérification toutes les heures.
  const timer = setInterval(() => {
    purge(ctx).then(
      (n) => n > 0 && app.log.info(`${n} vidéo(s) supprimée(s) définitivement`),
      (err: unknown) => app.log.error(err),
    )
  }, 3_600_000)
  timer.unref()
  await app.listen({ port: config.PORT, host: config.HOST })
}

main().catch((err) => {
  app.log.error(err)
  process.exit(1)
})

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    void app
      .close()
      .then(() => db.destroy())
      .then(() => process.exit(0))
  })
}
