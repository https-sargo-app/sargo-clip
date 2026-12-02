import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { UploadState } from '../shared/api-ops'
import { ApiClient, ApiRequestError } from './api-client'
import { UploadQueue, type UploadApi } from './upload-queue'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-up-'))
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

const PART = 10

/** Serveur simulé : mémorise les parties reçues. */
function fakeApi(opts: { failOnPart?: number; failWith?: ApiRequestError } = {}) {
  const parts = new Map<number, Buffer>()
  let completed = false
  let failures = 0
  const api: UploadApi & { parts: Map<number, Buffer>; completed: () => boolean } = {
    parts,
    completed: () => completed,
    createVideo: vi.fn(async () => ({ video: { id: 'vid-1' }, partSize: PART, receivedParts: [] })),
    uploadSession: vi.fn(async () => ({
      partSize: PART,
      receivedParts: [...parts.keys()],
      video: { status: completed ? 'ready' : 'uploading' },
    })),
    uploadPart: vi.fn(async (_id: string, part: number, data: Uint8Array) => {
      if (part === opts.failOnPart && failures === 0) {
        failures++
        throw opts.failWith ?? new ApiRequestError(0, 'offline', 'Serveur injoignable')
      }
      parts.set(part, Buffer.from(data))
    }),
    completeUpload: vi.fn(async () => {
      completed = true
    }),
    uploadThumbnail: vi.fn(async () => undefined),
    shareVideo: vi.fn(async () => undefined),
  }
  return api
}

async function setup(api: UploadApi, workspace: string | null = 'ws-1') {
  const file = join(dir, 'video.mp4')
  const content = Buffer.from('abcdefghijklmnopqrstuvwxyz') // 26 octets → 3 parties
  await writeFile(file, content)
  const states: UploadState[][] = []
  const created: string[] = []
  const deps = {
    api,
    workspaceId: vi.fn(async () => workspace),
    fileSize: async () => content.length,
    probe: async () => ({ width: 1920, height: 1080 }),
    thumbnail: async (_f: string, out: string) => writeFile(out, 'jpeg'),
    onVideoCreated: async (_r: string, v: string) => void created.push(v),
    broadcast: (s: UploadState[]) => states.push(s),
    retryDelayMs: () => 60_000,
    tmpDir: dir,
    storePath: join(dir, 'envois.json'),
  }
  const rec = {
    id: 'rec-1',
    filePath: file,
    fileName: 'video.mp4',
    createdAt: '2026-12-02T17:42:00',
    durationMs: 5000,
  }
  return { content, deps, rec, states, created }
}

describe('UploadQueue', () => {
  it('crée la vidéo, envoie miniature et parties, puis termine', async () => {
    const api = fakeApi()
    const { content, deps, rec, states, created } = await setup(api)
    const q = new UploadQueue(deps)
    await q.enqueue(rec)
    await q.idle()
    expect(api.createVideo).toHaveBeenCalledWith('ws-1', {
      title: 'Enregistrement du 2 déc. à 17:42',
      durationMs: 5000,
      sizeBytes: 26,
      mimeType: 'video/mp4',
      width: 1920,
      height: 1080,
    })
    expect(api.uploadThumbnail).toHaveBeenCalled()
    expect(Buffer.concat([1, 2, 3].map((p) => api.parts.get(p)!))).toEqual(content)
    expect(api.completed()).toBe(true)
    expect(created).toEqual(['vid-1'])
    // Le dernier état diffusé est « done » (affiché dans « Vidéo prête ») ; la tâche est ensuite oubliée.
    expect(states.at(-1)![0]).toMatchObject({ status: 'done', videoId: 'vid-1' })
    expect(await q.states()).toEqual([])
    expect(states.some((s) => s[0]?.status === 'done' && s[0].sentBytes === 26)).toBe(true)
  })

  it('réseau coupé : attend, puis reprend sans renvoyer les parties reçues', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] })
    try {
      const api = fakeApi({ failOnPart: 2 })
      const { deps, rec, states } = await setup(api)
      const q = new UploadQueue(deps)
      await q.enqueue(rec)
      await q.idle()
      expect(states.at(-1)![0]).toMatchObject({
        status: 'waiting',
        error: 'Serveur injoignable',
        sentBytes: 10,
      })
      await vi.advanceTimersByTimeAsync(60_000)
      await q.idle()
      expect(api.completed()).toBe(true)
      expect(vi.mocked(api.uploadPart).mock.calls.map((c) => c[1])).toEqual([1, 2, 2, 3])
    } finally {
      vi.useRealTimers()
    }
  })

  it('reprend après redémarrage grâce au fichier de file d’attente', async () => {
    const api = fakeApi({
      failOnPart: 3,
      failWith: new ApiRequestError(401, 'unauthorized', 'Session expirée'),
    })
    const { deps, rec } = await setup(api)
    const first = new UploadQueue(deps)
    await first.enqueue(rec)
    await first.idle()
    const saved = JSON.parse(await readFile(deps.storePath, 'utf8'))
    expect(saved[0]).toMatchObject({ videoId: 'vid-1', status: 'waiting' })

    const second = new UploadQueue(deps) // « redémarrage »
    second.kick()
    await second.idle()
    expect(api.createVideo).toHaveBeenCalledTimes(1)
    expect(api.completed()).toBe(true)
  })

  it('sans compte connecté : en attente, sans appel à l’API', async () => {
    const api = fakeApi()
    const { deps, rec, states } = await setup(api, null)
    const q = new UploadQueue(deps)
    await q.enqueue(rec)
    await q.idle()
    expect(api.createVideo).not.toHaveBeenCalled()
    expect(states.at(-1)![0]!.status).toBe('waiting')
  })

  it('erreur définitive (ex. 400) : statut « error » et relance manuelle', async () => {
    const api = fakeApi({
      failOnPart: 1,
      failWith: new ApiRequestError(400, 'bad', 'Partie invalide.'),
    })
    const { deps, rec, states } = await setup(api)
    const q = new UploadQueue(deps)
    await q.enqueue(rec)
    await q.idle()
    expect(states.at(-1)![0]).toMatchObject({ status: 'error', error: 'Partie invalide.' })
    await q.retry('rec-1')
    await q.idle()
    expect(api.completed()).toBe(true)
  })
})

describe('import de fichiers', () => {
  it('envoie un .mov avec son type et le partage dans l’espace choisi', async () => {
    const api = fakeApi()
    const { deps, rec } = await setup(api)
    const q = new UploadQueue(deps)
    await q.enqueueImport({
      id: 'imp-1',
      filePath: rec.filePath,
      title: 'Démo client',
      durationMs: 4200,
      mimeType: 'video/quicktime',
      spaceId: 'space-1',
    })
    await q.idle()
    expect(api.createVideo).toHaveBeenCalledWith(
      'ws-1',
      expect.objectContaining({
        title: 'Démo client',
        mimeType: 'video/quicktime',
        durationMs: 4200,
      }),
    )
    expect(api.shareVideo).toHaveBeenCalledWith('space-1', 'vid-1')
  })
})

describe('ApiClient', () => {
  const tokens = () => {
    let t: string | null = null
    return {
      get: async () => t,
      set: async (v: string) => void (t = v),
      clear: async () => void (t = null),
    }
  }

  it('connexion : jeton mémorisé et envoyé ensuite', async () => {
    const store = tokens()
    const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
      if (url.endsWith('/auth/login')) {
        return new Response(
          JSON.stringify({ token: 'tok', me: { user: { id: 'u' }, workspaces: [] } }),
          { status: 200 },
        )
      }
      expect((init.headers as Record<string, string>)['authorization']).toBe('Bearer tok')
      return new Response('[]', { status: 200 })
    })
    const client = new ApiClient('http://api.test/', store, fetchMock as never)
    const changes: unknown[] = []
    client.onSessionChange = (me) => changes.push(me)
    await client.operations['auth.login']({ email: 'a@b.fr', password: 'x' })
    expect(await store.get()).toBe('tok')
    await client.operations['videos.list']('ws', { state: 'archived', q: '' })
    expect(fetchMock.mock.calls[1]![0]).toBe(
      'http://api.test/api/v1/workspaces/ws/videos?state=archived',
    )
    expect(changes).toHaveLength(1)
  })

  it('401 : session effacée et signalée ; erreurs réseau en français', async () => {
    const store = tokens()
    await store.set('vieux')
    const client = new ApiClient(
      'http://api.test',
      store,
      (async () =>
        new Response(
          JSON.stringify({ error: 'unauthorized', message: 'Votre session a expiré.' }),
          {
            status: 401,
          },
        )) as never,
    )
    const changes: unknown[] = []
    client.onSessionChange = (me) => changes.push(me)
    await expect(client.operations['videos.get']('x')).rejects.toMatchObject({
      status: 401,
      message: 'Votre session a expiré.',
    })
    expect(await store.get()).toBeNull()
    expect(changes).toEqual([null])

    const offline = new ApiClient('http://api.test', tokens(), (async () => {
      throw new TypeError('fetch failed')
    }) as never)
    await expect(offline.operations['history.list']()).rejects.toMatchObject({
      status: 0,
      code: 'offline',
    })
  })
})
