/**
 * Modèle Whisper « small » : téléchargé une seule fois, avec l'accord de l'utilisateur,
 * puis lu sur le disque (transcription hors connexion). Version figée et sommes de contrôle
 * SHA-256 vérifiées : un fichier altéré est refusé.
 */
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { mkdir, open, rename, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { t } from '../../shared/i18n'

export interface ModelFile {
  path: string
  size: number
  sha256: string
}

export interface ModelManifest {
  id: string
  /** Dépôt Hugging Face et révision (commit) figée. */
  repo: string
  revision: string
  files: ModelFile[]
}

/** whisper-small (OpenAI, licence MIT), export ONNX quantifié avec horodatage des mots. */
export const WHISPER_SMALL: ModelManifest = {
  id: 'whisper-small',
  repo: 'onnx-community/whisper-small_timestamped',
  revision: '65caa70f294b46e1c33ff820aae6b16d048ab818',
  files: [
    {
      path: 'config.json',
      size: 2227,
      sha256: '457854d452f17661e197d74aee12b8e74fb75ba30ebfaa7426d0d61ea1e08a18',
    },
    {
      path: 'generation_config.json',
      size: 3893,
      sha256: 'f538b28220c6a6d6f1af1458d4141cacb4ef4963df3de98a19490440c412ddf0',
    },
    {
      path: 'preprocessor_config.json',
      size: 339,
      sha256: 'a6a76d28c93edb273669eb9e0b0636a2bddbb1272c3261e47b7ca6dfdbac1b8d',
    },
    {
      path: 'tokenizer.json',
      size: 2480466,
      sha256: '27fc476bfe7f17299480be2273fc0608e4d5a99aba2ab5dec5374b4482d1a566',
    },
    {
      path: 'tokenizer_config.json',
      size: 282683,
      sha256: '2a4c4281cf9f51ac6ccc406fdc711a087afe6530f671fa7b80953edc498275ce',
    },
    {
      path: 'onnx/encoder_model_quantized.onnx',
      size: 92240498,
      sha256: '9f5635b596e6084045c7426ca6f6f99db8ce606ea895397c3b4a3c0aa3f9b070',
    },
    {
      path: 'onnx/decoder_model_merged_quantized.onnx',
      size: 156795750,
      sha256: 'c831996a6d5a535cf17447b0d7ecc36da6b72696e6fb906852ba6136b9199abb',
    },
  ],
}

export const manifestSize = (m: ModelManifest) => m.files.reduce((a, f) => a + f.size, 0)

export function fileUrl(m: ModelManifest, f: ModelFile): string {
  return `https://huggingface.co/${m.repo}/resolve/${m.revision}/${f.path}`
}

/** Fichier témoin écrit une fois tous les fichiers vérifiés. */
const READY_MARK = '.verifie'

type Fetch = (
  url: string,
  init?: { headers?: Record<string, string>; signal?: AbortSignal },
) => Promise<Response>

export class ModelDownloadError extends Error {
  /** Message assez précis pour être montré tel quel (sinon : message générique). */
  constructor(
    message: string,
    readonly explained = true,
  ) {
    super(message)
  }
}

async function sha256File(path: string, hash = createHash('sha256')) {
  for await (const chunk of createReadStream(path)) hash.update(chunk as Buffer)
  return hash
}

export class ModelStore {
  constructor(
    readonly root: string,
    private readonly fetchImpl: Fetch,
    readonly manifest: ModelManifest = WHISPER_SMALL,
  ) {}

  get dir() {
    return join(this.root, this.manifest.id)
  }

  async isReady(): Promise<boolean> {
    try {
      const mark = await stat(join(this.dir, READY_MARK))
      if (!mark.isFile()) return false
      for (const f of this.manifest.files) {
        const s = await stat(join(this.dir, f.path))
        if (s.size !== f.size) return false
      }
      return true
    } catch {
      return false
    }
  }

  /**
   * Télécharge les fichiers manquants (reprise d'un téléchargement interrompu), vérifie
   * leur empreinte. `onProgress` reçoit les octets reçus sur le total.
   */
  async download(onProgress: (received: number, total: number) => void, signal?: AbortSignal) {
    const total = manifestSize(this.manifest)
    let before = 0
    for (const f of this.manifest.files) {
      const target = join(this.dir, f.path)
      const done = await stat(target).catch(() => null)
      if (done?.size === f.size && (await sha256File(target)).digest('hex') === f.sha256) {
        before += f.size
        onProgress(before, total)
        continue
      }
      await rm(target, { force: true })
      await this.downloadFile(f, target, (n) => onProgress(before + n, total), signal)
      before += f.size
    }
    await writeFile(join(this.dir, READY_MARK), this.manifest.revision)
  }

  private async downloadFile(
    f: ModelFile,
    target: string,
    onProgress: (n: number) => void,
    signal?: AbortSignal,
  ) {
    await mkdir(dirname(target), { recursive: true })
    const part = `${target}.part`
    let have = (await stat(part).catch(() => null))?.size ?? 0
    if (have > f.size) {
      await rm(part, { force: true })
      have = 0
    }
    const res = await this.fetchImpl(fileUrl(this.manifest, f), {
      headers: have > 0 ? { Range: `bytes=${have}-` } : {},
      signal,
    })
    if (res.status === 200) have = 0
    else if (res.status !== 206 || have === 0)
      throw new ModelDownloadError(t('principal.modeleErreurHttp', { status: String(res.status) }))
    if (!res.body) throw new ModelDownloadError(t('principal.modeleReponseVide'))
    const fh = await open(part, have > 0 ? 'a' : 'w')
    let received = have
    onProgress(received)
    try {
      const reader = res.body.getReader()
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        await fh.write(value)
        received += value.byteLength
        if (received > f.size)
          throw new ModelDownloadError(t('principal.modeleFichierInattendu'), false)
        onProgress(received)
      }
    } finally {
      await fh.close()
    }
    if (received !== f.size) throw new ModelDownloadError(t('principal.modeleInterrompu'))
    const digest = (await sha256File(part)).digest('hex')
    if (digest !== f.sha256) {
      await rm(part, { force: true })
      throw new ModelDownloadError(t('principal.modeleAltere', { file: f.path }))
    }
    await rename(part, target)
  }

  async remove() {
    await rm(this.dir, { recursive: true, force: true })
  }
}
