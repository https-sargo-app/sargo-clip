import type { AuthResponse, SpaceDetailDto, SpaceDto, UploadSessionDto, VideoDto } from '@sargo/api'
import { randomBytes } from 'node:crypto'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { purge } from './services/purge.js'
import { PART_SIZE } from './routes/videos.js'
import { createTestApp, integrationAvailable } from './test-env.js'

const available = await integrationAvailable()
if (!available)
  console.warn(
    'PostgreSQL ou S3 indisponible : tests d’intégration ignorés (voir compose.dev.yml).',
  )

describe.skipIf(!available)('API (PostgreSQL + S3)', () => {
  let t: Awaited<ReturnType<typeof createTestApp>>
  beforeAll(async () => {
    t = await createTestApp()
  }, 30_000)
  afterAll(async () => {
    await t?.close()
  })

  const call = async <T = unknown>(
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    url: string,
    opts: {
      token?: string
      body?: unknown
      raw?: Buffer
      type?: string
      headers?: Record<string, string>
    } = {},
  ) => {
    const res = await t.app.inject({
      method,
      url,
      headers: {
        ...(opts.token ? { authorization: `Bearer ${opts.token}` } : {}),
        ...(opts.raw ? { 'content-type': opts.type ?? 'application/octet-stream' } : {}),
        ...opts.headers,
      },
      ...(opts.raw
        ? { payload: opts.raw }
        : opts.body !== undefined
          ? { payload: opts.body as object }
          : {}),
    })
    return { status: res.statusCode, json: (res.body ? res.json() : null) as T, res }
  }

  const register = (first: string, email: string) =>
    call<AuthResponse>('POST', '/api/v1/auth/register', {
      body: { firstName: first, lastName: 'Exemple', email, password: 'motdepasse-solide' },
    })

  let token = ''
  let workspaceId = ''

  describe('comptes (écran 14)', () => {
    it('inscription : compte, espace de travail et espace « Tout … »', async () => {
      const r = await register('Alex', 'Alex@Exemple.fr ')
      expect(r.status).toBe(201)
      expect(r.json.me.user).toMatchObject({
        email: 'alex@exemple.fr',
        initials: 'AE',
        name: 'Alex Exemple',
      })
      expect(r.json.me.workspaces).toEqual([
        { id: expect.any(String), name: 'Espace de Alex', role: 'owner', memberCount: 1 },
      ])
      token = r.json.token
      workspaceId = r.json.me.workspaces[0]!.id
    })

    it('refuse un e-mail déjà utilisé, un e-mail invalide, un mot de passe court', async () => {
      expect((await register('Bis', 'alex@exemple.fr')).json).toMatchObject({
        message: 'Un compte existe déjà avec cette adresse e-mail.',
      })
      const bad = await call('POST', '/api/v1/auth/register', {
        body: { firstName: 'A', lastName: 'B', email: 'pas-un-email', password: 'motdepasse' },
      })
      expect(bad.json).toMatchObject({ message: 'Saisissez une adresse e-mail valide.' })
      const short = await call('POST', '/api/v1/auth/register', {
        body: { firstName: 'A', lastName: 'B', email: 'c@d.fr', password: 'court' },
      })
      expect(short.json).toMatchObject({ message: 'Au moins 8 caractères.' })
    })

    it('connexion, erreur générique, déconnexion', async () => {
      const wrong = await call('POST', '/api/v1/auth/login', {
        body: { email: 'alex@exemple.fr', password: 'mauvais' },
      })
      expect(wrong.status).toBe(401)
      expect(wrong.json).toMatchObject({ message: 'E-mail ou mot de passe incorrect.' })
      const unknown = await call('POST', '/api/v1/auth/login', {
        body: { email: 'inconnu@exemple.fr', password: 'mauvais' },
      })
      expect(unknown.json).toEqual(wrong.json)

      const ok = await call<AuthResponse>('POST', '/api/v1/auth/login', {
        body: { email: 'ALEX@exemple.fr', password: 'motdepasse-solide' },
      })
      expect(ok.status).toBe(200)
      const other = ok.json.token
      expect((await call('GET', '/api/v1/me', { token: other })).status).toBe(200)
      expect((await call('POST', '/api/v1/auth/logout', { token: other })).status).toBe(204)
      const after = await call('GET', '/api/v1/me', { token: other })
      expect(after.status).toBe(401)
      expect(after.json).toMatchObject({
        message: 'Votre session a expiré. Connectez-vous à nouveau.',
      })
    })
  })

  let video: VideoDto
  const content = randomBytes(PART_SIZE + 12_345)

  describe('vidéos : envoi par parties, reprise, lecture', () => {
    it('crée la vidéo et reçoit les parties dans le désordre', async () => {
      const created = await call<UploadSessionDto>(
        'POST',
        `/api/v1/workspaces/${workspaceId}/videos`,
        {
          token,
          body: {
            title: 'Démonstration',
            durationMs: 5000,
            sizeBytes: content.length,
            mimeType: 'video/mp4',
            width: 1920,
            height: 1080,
          },
        },
      )
      expect(created.status).toBe(201)
      expect(created.json.partSize).toBe(PART_SIZE)
      video = created.json.video
      expect(video).toMatchObject({ status: 'uploading', receivedBytes: 0, canEdit: true })

      const p2 = await call('PUT', `/api/v1/videos/${video.id}/upload/parts/2`, {
        token,
        raw: content.subarray(PART_SIZE),
      })
      expect(p2.json).toEqual({ part: 2, receivedBytes: 12_345 })
      // Reprise : le client demande les parties déjà reçues.
      const resume = await call<UploadSessionDto>('GET', `/api/v1/videos/${video.id}/upload`, {
        token,
      })
      expect(resume.json.receivedParts).toEqual([2])
      expect(resume.json.video.receivedBytes).toBe(12_345)

      const tooSoon = await call('POST', `/api/v1/videos/${video.id}/upload/complete`, { token })
      expect(tooSoon.status).toBe(409)

      const badSize = await call('PUT', `/api/v1/videos/${video.id}/upload/parts/1`, {
        token,
        raw: content.subarray(0, 100),
      })
      expect(badSize.status).toBe(400)
      await call('PUT', `/api/v1/videos/${video.id}/upload/parts/1`, {
        token,
        raw: content.subarray(0, PART_SIZE),
      })
      const done = await call<VideoDto>('POST', `/api/v1/videos/${video.id}/upload/complete`, {
        token,
      })
      expect(done.json).toMatchObject({ status: 'ready', receivedBytes: content.length })
    }, 60_000)

    it('lecture par lien signé, avec Range', async () => {
      const pb = await call<{ videoUrl: string }>('GET', `/api/v1/videos/${video.id}/playback`, {
        token,
      })
      const path = new URL(pb.json.videoUrl).pathname + new URL(pb.json.videoUrl).search
      const full = await t.app.inject({ method: 'GET', url: path })
      expect(full.statusCode).toBe(200)
      expect(full.headers['accept-ranges']).toBe('bytes')
      expect(Buffer.compare(full.rawPayload, content)).toBe(0)

      const part = await t.app.inject({
        method: 'GET',
        url: path,
        headers: { range: 'bytes=100-199' },
      })
      expect(part.statusCode).toBe(206)
      expect(part.headers['content-range']).toBe(`bytes 100-199/${content.length}`)
      expect(Buffer.compare(part.rawPayload, content.subarray(100, 200))).toBe(0)

      const forged = await t.app.inject({
        method: 'GET',
        url: path.replace(/sig=[^&]+/, 'sig=faux-signature-xxxxxxxx'),
      })
      expect(forged.statusCode).toBe(403)
    }, 30_000)

    it('miniature, renommer, dupliquer', async () => {
      const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 0xff, 0xd9])
      expect(
        (
          await call('PUT', `/api/v1/videos/${video.id}/thumbnail`, {
            token,
            raw: jpeg,
            type: 'image/jpeg',
          })
        ).status,
      ).toBe(204)
      const renamed = await call<VideoDto>('PATCH', `/api/v1/videos/${video.id}`, {
        token,
        body: { title: '  Relance clients  ' },
      })
      expect(renamed.json.title).toBe('Relance clients')
      expect(renamed.json.thumbnailUrl).toMatch(/\/media\/thumbnails\//)
      const empty = await call('PATCH', `/api/v1/videos/${video.id}`, {
        token,
        body: { title: '   ' },
      })
      expect(empty.json).toMatchObject({ message: 'Le titre ne peut pas être vide.' })
      const copy = await call<VideoDto>('POST', `/api/v1/videos/${video.id}/duplicate`, { token })
      expect(copy.json).toMatchObject({ title: 'Copie de Relance clients', status: 'ready' })
      expect(copy.json.thumbnailUrl).not.toBeNull()
    }, 30_000)

    it('archives, corbeille, restauration, suppression définitive (écran 15)', async () => {
      const list = (state: string) =>
        call<VideoDto[]>('GET', `/api/v1/workspaces/${workspaceId}/videos?state=${state}`, {
          token,
        }).then((r) => r.json.map((v) => v.title))
      expect(await list('active')).toEqual(['Copie de Relance clients', 'Relance clients'])
      await call('POST', `/api/v1/videos/${video.id}/archive`, { token })
      expect(await list('archived')).toEqual(['Relance clients'])
      expect(await list('active')).toEqual(['Copie de Relance clients'])
      await call('POST', `/api/v1/videos/${video.id}/unarchive`, { token })

      const copyId = (
        await call<VideoDto[]>('GET', `/api/v1/workspaces/${workspaceId}/videos?q=copie`, { token })
      ).json[0]!.id
      expect((await call('DELETE', `/api/v1/videos/${copyId}`, { token })).status).toBe(409)
      await call('POST', `/api/v1/videos/${copyId}/trash`, { token })
      expect(await list('trashed')).toEqual(['Copie de Relance clients'])
      await call('POST', `/api/v1/videos/${copyId}/restore`, { token })
      expect(await list('trashed')).toEqual([])
      await call('POST', `/api/v1/videos/${copyId}/trash`, { token })
      expect((await call('DELETE', `/api/v1/videos/${copyId}`, { token })).status).toBe(204)
      expect((await call('GET', `/api/v1/videos/${copyId}`, { token })).status).toBe(404)
    }, 30_000)

    it('la corbeille est vidée après 30 jours', async () => {
      const s = await call<UploadSessionDto>('POST', `/api/v1/workspaces/${workspaceId}/videos`, {
        token,
        body: { title: 'Ancienne', durationMs: 1, sizeBytes: 10, mimeType: 'video/mp4' },
      })
      await call('PUT', `/api/v1/videos/${s.json.video.id}/upload/parts/1`, {
        token,
        raw: Buffer.alloc(10),
      })
      await call('POST', `/api/v1/videos/${s.json.video.id}/upload/complete`, { token })
      await call('POST', `/api/v1/videos/${s.json.video.id}/trash`, { token })
      await t.ctx.db
        .updateTable('videos')
        .set({ trashed_at: new Date(Date.now() - 31 * 86_400_000) })
        .where('id', '=', s.json.video.id)
        .execute()
      expect(await purge(t.ctx)).toBe(1)
      expect((await call('GET', `/api/v1/videos/${s.json.video.id}`, { token })).status).toBe(404)
    }, 30_000)
  })

  describe('dossiers, espaces, historique', () => {
    it('dossiers : création, déplacement, compteur, suppression sans perte', async () => {
      const f = await call<{ id: string; videoCount: number }>(
        'POST',
        `/api/v1/workspaces/${workspaceId}/folders`,
        { token, body: { name: 'Process facturation' } },
      )
      expect(f.status).toBe(201)
      await call('PATCH', `/api/v1/videos/${video.id}`, { token, body: { folderId: f.json.id } })
      const folders = await call<Array<{ name: string; videoCount: number }>>(
        'GET',
        `/api/v1/workspaces/${workspaceId}/folders`,
        { token },
      )
      expect(folders.json).toEqual([
        expect.objectContaining({ name: 'Process facturation', videoCount: 1 }),
      ])
      await call('DELETE', `/api/v1/folders/${f.json.id}`, { token })
      expect(
        (await call<VideoDto>('GET', `/api/v1/videos/${video.id}`, { token })).json.folderId,
      ).toBeNull()
    })

    it('espaces ouverts, fermés et accès d’un collègue', async () => {
      const bob = await register('Bob', 'bob@exemple.fr')
      const bobToken = bob.json.token
      // Bob n'est pas encore membre : aucun accès à l'espace de travail ni à la vidéo.
      expect(
        (await call('GET', `/api/v1/workspaces/${workspaceId}/spaces`, { token: bobToken })).status,
      ).toBe(403)
      expect((await call('GET', `/api/v1/videos/${video.id}`, { token: bobToken })).status).toBe(
        404,
      )
      // Invitation (étape 5) simulée directement en base.
      await t.ctx.db
        .insertInto('memberships')
        .values({ workspace_id: workspaceId, user_id: bob.json.me.user.id, role: 'member' })
        .execute()

      const closed = await call<SpaceDto>('POST', `/api/v1/workspaces/${workspaceId}/spaces`, {
        token,
        body: { name: 'Direction', kind: 'closed' },
      })
      const open = await call<SpaceDto>('POST', `/api/v1/workspaces/${workspaceId}/spaces`, {
        token,
        body: { name: 'Équipe compta', kind: 'open', description: 'Factures et relances' },
      })
      expect(closed.json.membership).toBe('manager')

      const spaces = await call<SpaceDto[]>('GET', `/api/v1/workspaces/${workspaceId}/spaces`, {
        token: bobToken,
      })
      expect(spaces.json.map((s) => [s.name, s.membership])).toEqual([
        ['Tout Espace de Alex', 'member'],
        ['Direction', null],
        ['Équipe compta', null],
      ])

      // Vidéo partagée dans l'espace fermé : invisible pour Bob tant qu'il n'est pas membre.
      await call('POST', `/api/v1/spaces/${closed.json.id}/videos`, {
        token,
        body: { videoId: video.id },
      })
      expect((await call('GET', `/api/v1/videos/${video.id}`, { token: bobToken })).status).toBe(
        404,
      )
      const hidden = await call<SpaceDetailDto>('GET', `/api/v1/spaces/${closed.json.id}`, {
        token: bobToken,
      })
      expect(hidden.json.videos).toEqual([])
      expect(
        (await call<SpaceDto>('POST', `/api/v1/spaces/${closed.json.id}/join`, { token: bobToken }))
          .json.membership,
      ).toBe('requested')

      // Partagée dans un espace ouvert : visible, mais pas modifiable.
      await call('POST', `/api/v1/spaces/${open.json.id}/videos`, {
        token,
        body: { videoId: video.id },
      })
      const seen = await call<VideoDto>('GET', `/api/v1/videos/${video.id}`, { token: bobToken })
      expect(seen.json).toMatchObject({
        canEdit: false,
        spaces: [{ name: 'Direction' }, { name: 'Équipe compta' }],
      })
      expect(
        (await call('POST', `/api/v1/videos/${video.id}/trash`, { token: bobToken })).status,
      ).toBe(403)

      expect(
        (await call<SpaceDto>('POST', `/api/v1/spaces/${open.json.id}/join`, { token: bobToken }))
          .json.membership,
      ).toBe('member')
      const detail = await call<SpaceDetailDto>('GET', `/api/v1/spaces/${open.json.id}`, {
        token: bobToken,
      })
      expect(detail.json.members.map((m) => m.name).sort()).toEqual(['Alex Exemple', 'Bob Exemple'])
      expect(detail.json.videos.map((v) => v.title)).toEqual(['Relance clients'])
      expect(
        (await call<SpaceDto>('POST', `/api/v1/spaces/${open.json.id}/leave`, { token: bobToken }))
          .json.membership,
      ).toBe(null)

      const def = spaces.json[0]!
      expect(
        (await call('POST', `/api/v1/spaces/${def.id}/leave`, { token: bobToken })).json,
      ).toMatchObject({
        message: 'On ne peut pas quitter l’espace commun de l’équipe.',
      })
    })

    it('fil de l’accueil : mes vidéos et celles des espaces visibles', async () => {
      const feed = await call<VideoDto[]>('GET', `/api/v1/workspaces/${workspaceId}/feed`, {
        token,
      })
      expect(feed.json.map((v) => v.title)).toContain('Relance clients')
    })

    it('historique et « À regarder plus tard » (écran 12)', async () => {
      await call('PUT', `/api/v1/videos/${video.id}/progress`, {
        token,
        body: { positionMs: 2500 },
      })
      await call('PUT', `/api/v1/videos/${video.id}/progress`, {
        token,
        body: { positionMs: 3200 },
      })
      const history = await call<Array<{ positionMs: number; video: VideoDto }>>(
        'GET',
        '/api/v1/me/history',
        { token },
      )
      expect(history.json.map((h) => [h.video.title, h.positionMs])).toEqual([
        ['Relance clients', 3200],
      ])
      await call('PUT', `/api/v1/me/watch-later/${video.id}`, { token })
      await call('PUT', `/api/v1/me/watch-later/${video.id}`, { token })
      expect((await call<unknown[]>('GET', '/api/v1/me/watch-later', { token })).json).toHaveLength(
        1,
      )
      await call('DELETE', `/api/v1/me/watch-later/${video.id}`, { token })
      await call('DELETE', '/api/v1/me/history', { token })
      expect((await call<unknown[]>('GET', '/api/v1/me/history', { token })).json).toEqual([])
    })
  })
})
