import { safeStorage } from 'electron'
import { chmod, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

/**
 * Jeton de session sur le disque, chiffré par le trousseau du système
 * (Trousseau macOS, DPAPI Windows). Sans trousseau (certains Linux), le fichier est
 * lisible par l'utilisateur seul.
 */
export class TokenStore {
  private readonly path: string
  private cached: string | null | undefined

  constructor(userData: string) {
    this.path = join(userData, 'session.bin')
  }

  private get encrypted() {
    return safeStorage.isEncryptionAvailable()
  }

  async get(): Promise<string | null> {
    if (this.cached !== undefined) return this.cached
    try {
      const raw = await readFile(this.path)
      const [kind, ...rest] = [raw.subarray(0, 1).toString(), raw.subarray(1)]
      const data = rest[0]!
      this.cached = kind === 'E' ? safeStorage.decryptString(data) : data.toString('utf8')
    } catch {
      this.cached = null
    }
    return this.cached
  }

  async set(token: string): Promise<void> {
    this.cached = token
    await mkdir(dirname(this.path), { recursive: true })
    const body = this.encrypted
      ? Buffer.concat([Buffer.from('E'), safeStorage.encryptString(token)])
      : Buffer.concat([Buffer.from('P'), Buffer.from(token, 'utf8')])
    await writeFile(this.path, body, { mode: 0o600 })
    await chmod(this.path, 0o600).catch(() => undefined)
  }

  async clear(): Promise<void> {
    this.cached = null
    await rm(this.path, { force: true })
  }
}
