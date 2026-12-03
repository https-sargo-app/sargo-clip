import { createWriteStream, type WriteStream } from 'node:fs'
import { mkdir, rm } from 'node:fs/promises'
import { dirname } from 'node:path'

/**
 * Écrit les morceaux WebM au fil de l'enregistrement : rien n'est gardé en mémoire et
 * la prise survit à une coupure réseau (tampon local, CAHIER_DES_CHARGES.md §5).
 */
export class ChunkWriter {
  private stream: WriteStream | null = null
  private ready: Promise<void>
  bytes = 0

  constructor(readonly path: string) {
    this.ready = mkdir(dirname(path), { recursive: true }).then(() => {
      this.stream = createWriteStream(path, { flags: 'w' })
    })
  }

  async write(data: ArrayBuffer | Uint8Array): Promise<void> {
    await this.ready
    const chunk = data instanceof Uint8Array ? data : new Uint8Array(data)
    this.bytes += chunk.byteLength
    await new Promise<void>((resolve, reject) =>
      this.stream!.write(chunk, (err) => (err ? reject(err) : resolve())),
    )
  }

  async close(): Promise<void> {
    await this.ready
    await new Promise<void>((resolve) => this.stream!.end(() => resolve()))
  }

  async discard(): Promise<void> {
    await this.close().catch(() => undefined)
    await rm(this.path, { force: true })
  }
}
