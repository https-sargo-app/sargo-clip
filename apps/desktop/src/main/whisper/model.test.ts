import { createHash } from 'node:crypto'
import { mkdtemp, readFile, rm, stat, writeFile, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ModelStore, type ModelManifest } from './model'
import { splitWindows, SAMPLE_RATE } from './chunks'

const sha = (b: Buffer) => createHash('sha256').update(b).digest('hex')
const A = Buffer.from('{"a":1}')
const B = Buffer.alloc(5000, 7)
const manifest: ModelManifest = {
  id: 'test',
  repo: 'org/model',
  revision: 'abc',
  files: [
    { path: 'config.json', size: A.length, sha256: sha(A) },
    { path: 'onnx/model.onnx', size: B.length, sha256: sha(B) },
  ],
}
const contents: Record<string, Buffer> = { 'config.json': A, 'onnx/model.onnx': B }

function fakeFetch(log: { url: string; range?: string }[], corrupt = false) {
  return async (url: string, init?: { headers?: Record<string, string> }) => {
    const range = init?.headers?.Range
    log.push({ url, range })
    const path = url.split('/resolve/abc/')[1]!
    let body = contents[path]!
    if (corrupt) body = Buffer.alloc(body.length, 1)
    if (range) {
      const from = Number(/bytes=(\d+)-/.exec(range)![1])
      return new Response(new Uint8Array(body.subarray(from)), { status: 206 })
    }
    return new Response(new Uint8Array(body), { status: 200 })
  }
}

let root: string
beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'sargo-model-'))
})
afterEach(async () => {
  await rm(root, { recursive: true, force: true })
})

describe('modèle Whisper', () => {
  it('télécharge, vérifie puis se déclare prêt', async () => {
    const log: { url: string }[] = []
    const store = new ModelStore(root, fakeFetch(log), manifest)
    expect(await store.isReady()).toBe(false)
    const progress: number[] = []
    await store.download((r) => progress.push(r))
    expect(await store.isReady()).toBe(true)
    expect(log.map((l) => l.url)).toEqual([
      'https://huggingface.co/org/model/resolve/abc/config.json',
      'https://huggingface.co/org/model/resolve/abc/onnx/model.onnx',
    ])
    expect(progress.at(-1)).toBe(A.length + B.length)
    expect(await readFile(join(root, 'test/onnx/model.onnx'))).toEqual(B)
  })

  it('reprend un téléchargement interrompu', async () => {
    await mkdir(join(root, 'test/onnx'), { recursive: true })
    await writeFile(join(root, 'test/onnx/model.onnx.part'), B.subarray(0, 1200))
    const log: { url: string; range?: string }[] = []
    await new ModelStore(root, fakeFetch(log), manifest).download(() => undefined)
    expect(log[1]!.range).toBe('bytes=1200-')
    expect(await readFile(join(root, 'test/onnx/model.onnx'))).toEqual(B)
  })

  it('refuse un fichier altéré', async () => {
    const store = new ModelStore(root, fakeFetch([], true), manifest)
    await expect(store.download(() => undefined)).rejects.toThrow(/altéré/)
    expect(await store.isReady()).toBe(false)
    await expect(stat(join(root, 'test/config.json.part'))).rejects.toThrow()
  })
})

describe('découpage du son', () => {
  it('coupe au moment le plus calme, sans dépasser 29 s', () => {
    const audio = new Float32Array(SAMPLE_RATE * 70).fill(0.2)
    // Silence à 22 s.
    audio.fill(0, SAMPLE_RATE * 22, SAMPLE_RATE * 22.3)
    const w = splitWindows(audio)
    expect(w[0]!.start).toBe(0)
    expect(w[0]!.end / SAMPLE_RATE).toBeCloseTo(22.05, 1)
    for (const x of w) expect(x.end - x.start).toBeLessThanOrEqual(SAMPLE_RATE * 29)
    expect(w.at(-1)!.end).toBe(audio.length)
    for (let i = 1; i < w.length; i++) expect(w[i]!.start).toBe(w[i - 1]!.end)
  })
})
