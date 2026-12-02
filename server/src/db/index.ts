import { Kysely, PostgresDialect } from 'kysely'
import { Migrator, type Migration, type MigrationProvider } from 'kysely/migration'
import pg from 'pg'
import * as m001 from './migrations/001_init.js'
import type { Database } from './schema.js'

// bigint → number (tailles de fichiers < 2^53).
pg.types.setTypeParser(20, (v) => Number(v))

export type Db = Kysely<Database>

export function createDb(connectionString: string): Db {
  return new Kysely<Database>({
    dialect: new PostgresDialect({ pool: new pg.Pool({ connectionString, max: 10 }) }),
  })
}

/** Migrations embarquées dans le code (pas de lecture de dossier au démarrage). */
const migrations: Record<string, Migration> = { '001_init': m001 }

const provider: MigrationProvider = { getMigrations: async () => migrations }

export async function migrate(db: Db): Promise<void> {
  const { error, results } = await new Migrator({ db, provider }).migrateToLatest()
  for (const r of results ?? []) {
    if (r.status === 'Error') throw new Error(`Migration ${r.migrationName} en échec`)
  }
  if (error) throw error
}
