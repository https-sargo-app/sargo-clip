import type {
  ApiErrorDto,
  AuthResponse,
  CreateVideoBody,
  MeDto,
  UploadSessionDto,
  VideoDto,
} from '@sargo/api'
import type { ApiFailure, ApiOperation, ApiOperations } from '../shared/api-ops'

export class ApiRequestError extends Error implements ApiFailure {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}

export interface TokenSource {
  get(): Promise<string | null>
  set(token: string): Promise<void>
  clear(): Promise<void>
}

type Fetch = typeof fetch

/** Client HTTP de l'API Sargo Clip (processus principal uniquement). */
export class ApiClient {
  /** Appelé quand la session devient invalide (401) ou change. */
  onSessionChange: (me: MeDto | null) => void = () => undefined

  constructor(
    readonly baseUrl: string,
    private readonly tokens: TokenSource,
    private readonly fetchImpl: Fetch = fetch,
  ) {}

  async request<T>(
    method: string,
    path: string,
    {
      json,
      raw,
      contentType,
      auth = true,
    }: { json?: unknown; raw?: Uint8Array; contentType?: string; auth?: boolean } = {},
  ): Promise<T> {
    const headers: Record<string, string> = {}
    const token = auth ? await this.tokens.get() : null
    if (token) headers['authorization'] = `Bearer ${token}`
    let body: string | Uint8Array | undefined
    if (raw) {
      headers['content-type'] = contentType ?? 'application/octet-stream'
      body = raw
    } else if (json !== undefined) {
      headers['content-type'] = 'application/json'
      body = JSON.stringify(json)
    }
    let res: Response
    try {
      res = await this.fetchImpl(`${this.baseUrl.replace(/\/$/, '')}${path}`, {
        method,
        headers,
        body: body as never,
      })
    } catch {
      throw new ApiRequestError(
        0,
        'offline',
        'Impossible de joindre le serveur Sargo Clip. Vérifiez votre connexion.',
      )
    }
    if (res.status === 204) return undefined as T
    const text = await res.text()
    const data: unknown = text ? safeJson(text) : null
    if (!res.ok) {
      const err = (data ?? {}) as Partial<ApiErrorDto>
      if (res.status === 401 && token) {
        await this.tokens.clear()
        this.onSessionChange(null)
      }
      throw new ApiRequestError(
        res.status,
        err.error ?? 'http_error',
        err.message ?? 'Une erreur est survenue. Réessayez dans un instant.',
      )
    }
    return data as T
  }

  private async startSession(res: AuthResponse): Promise<MeDto> {
    await this.tokens.set(res.token)
    this.onSessionChange(res.me)
    return res.me
  }

  /** Implémentation des opérations exposées aux fenêtres. */
  readonly operations: {
    [K in ApiOperation]: (...args: ApiOperations[K]['args']) => Promise<ApiOperations[K]['result']>
  } = {
    'auth.register': async (body) =>
      this.startSession(
        await this.request<AuthResponse>('POST', '/api/v1/auth/register', {
          json: body,
          auth: false,
        }),
      ),
    'auth.login': async (body) =>
      this.startSession(
        await this.request<AuthResponse>('POST', '/api/v1/auth/login', { json: body, auth: false }),
      ),
    'auth.logout': async () => {
      await this.request('POST', '/api/v1/auth/logout').catch(() => undefined)
      await this.tokens.clear()
      this.onSessionChange(null)
    },
    'me.get': async () => {
      if (!(await this.tokens.get())) return null
      try {
        return await this.request<MeDto>('GET', '/api/v1/me')
      } catch (err) {
        if (err instanceof ApiRequestError && err.status === 401) return null
        throw err
      }
    },
    'videos.list': (ws, query) =>
      this.request('GET', `/api/v1/workspaces/${enc(ws)}/videos${qs(query)}`),
    'videos.get': (id) => this.request('GET', `/api/v1/videos/${enc(id)}`),
    'videos.feed': (ws) => this.request('GET', `/api/v1/workspaces/${enc(ws)}/feed`),
    'videos.update': (id, body) =>
      this.request('PATCH', `/api/v1/videos/${enc(id)}`, { json: body }),
    'videos.action': (id, action) => this.request('POST', `/api/v1/videos/${enc(id)}/${action}`),
    'videos.delete': (id) => this.request('DELETE', `/api/v1/videos/${enc(id)}`),
    'videos.duplicate': (id) => this.request('POST', `/api/v1/videos/${enc(id)}/duplicate`),
    'videos.playback': (id) => this.request('GET', `/api/v1/videos/${enc(id)}/playback`),
    'videos.progress': (id, positionMs) =>
      this.request('PUT', `/api/v1/videos/${enc(id)}/progress`, {
        json: { positionMs: Math.round(positionMs) },
      }),
    'folders.list': (ws) => this.request('GET', `/api/v1/workspaces/${enc(ws)}/folders`),
    'folders.create': (ws, body) =>
      this.request('POST', `/api/v1/workspaces/${enc(ws)}/folders`, { json: body }),
    'folders.rename': (id, name) =>
      this.request('PATCH', `/api/v1/folders/${enc(id)}`, { json: { name } }),
    'folders.delete': (id) => this.request('DELETE', `/api/v1/folders/${enc(id)}`),
    'spaces.list': (ws) => this.request('GET', `/api/v1/workspaces/${enc(ws)}/spaces`),
    'spaces.get': (id) => this.request('GET', `/api/v1/spaces/${enc(id)}`),
    'spaces.create': (ws, body) =>
      this.request('POST', `/api/v1/workspaces/${enc(ws)}/spaces`, { json: body }),
    'spaces.join': (id) => this.request('POST', `/api/v1/spaces/${enc(id)}/join`),
    'spaces.leave': (id) => this.request('POST', `/api/v1/spaces/${enc(id)}/leave`),
    'spaces.shareVideo': (spaceId, videoId) =>
      this.request('POST', `/api/v1/spaces/${enc(spaceId)}/videos`, { json: { videoId } }),
    'spaces.unshareVideo': (spaceId, videoId) =>
      this.request('DELETE', `/api/v1/spaces/${enc(spaceId)}/videos/${enc(videoId)}`),
    'history.list': () => this.request('GET', '/api/v1/me/history'),
    'history.remove': (videoId) => this.request('DELETE', `/api/v1/me/history/${enc(videoId)}`),
    'history.clear': () => this.request('DELETE', '/api/v1/me/history'),
    'watchLater.list': () => this.request('GET', '/api/v1/me/watch-later'),
    'watchLater.add': (videoId) => this.request('PUT', `/api/v1/me/watch-later/${enc(videoId)}`),
    'watchLater.remove': (videoId) =>
      this.request('DELETE', `/api/v1/me/watch-later/${enc(videoId)}`),
  }

  // ——— Envoi (utilisé par la file d'envoi, pas par les fenêtres) ———
  createVideo(workspaceId: string, body: CreateVideoBody) {
    return this.request<UploadSessionDto>('POST', `/api/v1/workspaces/${enc(workspaceId)}/videos`, {
      json: body,
    })
  }
  uploadSession(videoId: string) {
    return this.request<UploadSessionDto>('GET', `/api/v1/videos/${enc(videoId)}/upload`)
  }
  uploadPart(videoId: string, part: number, data: Uint8Array) {
    return this.request<{ part: number; receivedBytes: number }>(
      'PUT',
      `/api/v1/videos/${enc(videoId)}/upload/parts/${part}`,
      { raw: data },
    )
  }
  completeUpload(videoId: string) {
    return this.request<VideoDto>('POST', `/api/v1/videos/${enc(videoId)}/upload/complete`)
  }
  shareVideo(spaceId: string, videoId: string) {
    return this.operations['spaces.shareVideo'](spaceId, videoId)
  }
  uploadThumbnail(videoId: string, jpeg: Uint8Array) {
    return this.request<void>('PUT', `/api/v1/videos/${enc(videoId)}/thumbnail`, {
      raw: jpeg,
      contentType: 'image/jpeg',
    })
  }
}

const enc = encodeURIComponent

function qs(query: object): string {
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(query))
    if (v !== undefined && v !== null && v !== '') params.set(k, String(v))
  const s = params.toString()
  return s ? `?${s}` : ''
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}
