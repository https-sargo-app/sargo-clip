import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { recordingTitle } from '../shared/titles'
import { Library, LibraryError } from './library'
import { fileResponse, parseRange } from './media-protocol'

let dir: string
let videosDir: string
let now: Date

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-lib-'))
  videosDir = join(dir, 'Vidéos')
  await mkdir(videosDir, { recursive: true })
  now = new Date('2026-12-02T17:42:00Z')
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

const exists = (p: string) =>
  access(p).then(
    () => true,
    () => false,
  )

function makeLibrary() {
  const reveal = vi.fn()
  const onChange = vi.fn()
  const lib = new Library({
    dataPath: join(dir, 'bibliotheque.json'),
    videosDir,
    thumbsDir: join(dir, 'miniatures'),
    originalsDir: join(dir, 'originaux'),
    probe: async () => ({ durationMs: 4200, dimensions: { width: 1920, height: 1080 } }),
    thumbnail: async (_f, out) => writeFile(out, 'jpeg'),
    reveal,
    now: () => now,
    onChange,
  })
  return { lib, reveal, onChange, ops: lib.operations }
}

async function recording(lib: Library, id: string, createdAt = now.toISOString()) {
  const filePath = join(videosDir, `${id}.mp4`)
  await writeFile(filePath, `vidéo ${id}`)
  return lib.addRecording({ id, filePath, fileName: `${id}.mp4`, createdAt, durationMs: 5000 })
}

describe('Library', () => {
  it('ajoute un enregistrement avec titre, miniature, dimensions et adresses internes', async () => {
    const { lib, onChange, ops } = makeLibrary()
    const v = await recording(lib, 'rec-1')
    expect(v).toMatchObject({
      id: 'rec-1',
      title: recordingTitle(now),
      durationMs: 5000,
      width: 1920,
      height: 1080,
    })
    expect(v.videoUrl).toMatch(/^sargo-media:\/\/video\/rec-1\?v=\d+-5000$/)
    expect(v.thumbnailUrl).toMatch(/^sargo-media:\/\/thumb\/rec-1\?v=\d+$/)
    expect(onChange).toHaveBeenCalled()
    expect(await lib.resolveMedia('video', 'rec-1')).toBe(join(videosDir, 'rec-1.mp4'))
    expect(await lib.resolveMedia('video', 'inconnu')).toBeNull()
    expect(await lib.resolveMedia('autre', 'rec-1')).toBeNull()
    // Persistance : une nouvelle instance relit l'index.
    const again = makeLibrary()
    expect((await again.ops['videos.list']({})).map((x) => x.id)).toEqual(['rec-1'])
    void ops
  })

  it('liste par onglet, recherche, dossier ; ignore les fichiers effacés', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a', '2026-12-01T10:00:00Z')
    await recording(lib, 'b', '2026-12-02T10:00:00Z')
    await recording(lib, 'c', '2026-12-03T10:00:00Z')
    await ops['videos.update']('a', { title: 'Relance clients' })
    const folder = await ops['folders.create']('  Process facturation ')
    await ops['videos.update']('b', { folderId: folder.id })
    await ops['videos.action']('c', 'archive')

    expect((await ops['videos.list']({})).map((v) => v.id)).toEqual(['b', 'a'])
    expect((await ops['videos.list']({ q: 'RELANCE' })).map((v) => v.id)).toEqual(['a'])
    expect((await ops['videos.list']({ folderId: folder.id })).map((v) => v.id)).toEqual(['b'])
    expect((await ops['videos.list']({ state: 'archived' })).map((v) => v.id)).toEqual(['c'])
    expect(await ops['folders.list']()).toEqual([
      expect.objectContaining({ name: 'Process facturation', videoCount: 1 }),
    ])

    await rm(join(videosDir, 'a.mp4'))
    expect((await ops['videos.list']({})).map((v) => v.id)).toEqual(['b'])
  })

  it('valide titres et dossiers, avec des messages en français', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a')
    await expect(ops['videos.update']('a', { title: '   ' })).rejects.toMatchObject({
      message: 'Le titre ne peut pas être vide.',
    })
    await expect(ops['videos.update']('a', { folderId: 'absent' })).rejects.toMatchObject({
      message: 'Dossier introuvable.',
    })
    await expect(ops['videos.get']('absent')).rejects.toBeInstanceOf(LibraryError)
    await expect(ops['folders.create']('')).rejects.toMatchObject({
      message: 'Donnez un nom au dossier.',
    })
    const f = await ops['folders.create']('Démos')
    await ops['videos.update']('a', { folderId: f.id })
    await ops['folders.delete'](f.id)
    expect((await ops['videos.get']('a')).folderId).toBeNull()
  })

  it('corbeille : restauration, suppression définitive, purge après 30 jours', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a')
    await recording(lib, 'b')
    await expect(ops['videos.delete']('a')).rejects.toMatchObject({ status: 409 })
    await ops['videos.action']('a', 'trash')
    await ops['videos.action']('b', 'trash')
    expect((await ops['videos.list']({ state: 'trashed' })).map((v) => v.id).sort()).toEqual([
      'a',
      'b',
    ])
    await ops['videos.action']('b', 'restore')
    expect((await ops['videos.list']({})).map((v) => v.id)).toEqual(['b'])

    await ops['videos.action']('b', 'trash')
    await ops['videos.delete']('b')
    expect(await exists(join(videosDir, 'b.mp4'))).toBe(false)
    expect(await exists(join(dir, 'miniatures', 'b.jpg'))).toBe(false)

    now = new Date(now.getTime() + 29 * 86_400_000)
    expect(await lib.purgeTrash()).toBe(0)
    now = new Date(now.getTime() + 2 * 86_400_000)
    expect(await lib.purgeTrash()).toBe(1)
    expect(await exists(join(videosDir, 'a.mp4'))).toBe(false)
  })

  it('conservation : archives anciennes envoyées à la corbeille', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a')
    await recording(lib, 'b')
    await recording(lib, 'c')
    await ops['videos.action']('a', 'archive')
    now = new Date(now.getTime() + 100 * 86_400_000)
    await ops['videos.action']('b', 'archive')
    now = new Date(now.getTime() + 100 * 86_400_000)
    // « a » est archivée depuis 200 jours, « b » depuis 100 ; « c » n'est pas archivée.
    expect(await lib.expireArchives(6)).toBe(1)
    expect((await ops['videos.list']({ state: 'trashed' })).map((v) => v.id)).toEqual(['a'])
    expect(await lib.expireArchives(6)).toBe(0)
    expect((await lib.storage()).videos).toBe(2)
  })

  it('duplique le fichier et la miniature', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a')
    const copy = await ops['videos.duplicate']('a')
    expect(copy.title).toBe(`Copie de ${recordingTitle(now)}`)
    expect(copy.fileName).toBe('a (copie).mp4')
    expect(await readFile(join(videosDir, 'a (copie).mp4'), 'utf8')).toBe('vidéo a')
    expect(copy.thumbnailUrl).not.toBeNull()
    expect((await ops['videos.duplicate']('a')).fileName).toBe('a (copie) (2).mp4')
  })

  it('historique (position, plus récent d’abord) et « À regarder plus tard »', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a')
    await recording(lib, 'b')
    await ops['videos.progress']('a', 1200.4)
    now = new Date(now.getTime() + 60_000)
    await ops['videos.progress']('b', 300)
    now = new Date(now.getTime() + 60_000)
    await ops['videos.progress']('a', 2500)
    expect((await ops['history.list']()).map((h) => [h.video.id, h.positionMs])).toEqual([
      ['a', 2500],
      ['b', 300],
    ])
    await ops['history.remove']('b')
    expect(await ops['history.list']()).toHaveLength(1)
    await ops['watchLater.add']('b')
    await ops['watchLater.add']('b')
    expect((await ops['watchLater.list']()).map((w) => w.video.id)).toEqual(['b'])
    // Une vidéo à la corbeille disparaît des deux listes.
    await ops['videos.action']('b', 'trash')
    expect(await ops['watchLater.list']()).toEqual([])
    await ops['history.clear']()
    expect(await ops['history.list']()).toEqual([])
  })

  it('import : copie dans le dossier des vidéos, refuse les formats inconnus', async () => {
    const { ops } = makeLibrary()
    const src = join(dir, 'Démo client.mov')
    await writeFile(src, 'mov')
    await writeFile(join(dir, 'notes.txt'), 'texte')
    const res = await ops['library.import']([src, join(dir, 'notes.txt')])
    expect(res).toEqual({ imported: 1, rejected: ['notes.txt'] })
    const [v] = await ops['videos.list']({})
    expect(v).toMatchObject({ title: 'Démo client', fileName: 'Démo client.mov', durationMs: 4200 })
    expect(await exists(src)).toBe(true) // l'original n'est pas déplacé
  })

  it('reprend les enregistrements de l’étape 1 une seule fois', async () => {
    const { lib, ops } = makeLibrary()
    const filePath = join(videosDir, 'ancien.mp4')
    await writeFile(filePath, 'x')
    const legacy = [
      {
        id: 'old',
        filePath,
        fileName: 'ancien.mp4',
        createdAt: now.toISOString(),
        durationMs: 1000,
      },
      {
        id: 'gone',
        filePath: join(videosDir, 'absent.mp4'),
        fileName: 'absent.mp4',
        createdAt: now.toISOString(),
        durationMs: 1,
      },
    ]
    expect(await lib.migrate(legacy)).toBe(1)
    expect(await lib.migrate(legacy)).toBe(0)
    expect((await ops['videos.list']({})).map((v) => v.id)).toEqual(['old'])
  })

  it('affiche le fichier dans l’explorateur', async () => {
    const { lib, ops, reveal } = makeLibrary()
    await recording(lib, 'a')
    await ops['videos.reveal']('a')
    expect(reveal).toHaveBeenCalledWith(join(videosDir, 'a.mp4'))
  })
})

describe('chapitres et tags (lot 8)', () => {
  it('repères de l’enregistrement, mise à jour sans changer la date, tags normalisés', async () => {
    const { lib, ops } = makeLibrary()
    const filePath = join(videosDir, 'm.mp4')
    await writeFile(filePath, 'vidéo')
    const v = await lib.addRecording(
      { id: 'm', filePath, fileName: 'm.mp4', createdAt: now.toISOString(), durationMs: 5000 },
      [
        { id: 'm1', t: 1200, title: 'Repère 1' },
        { id: 'm2', t: 9000, title: 'Repère 2' },
      ],
    )
    expect(v.chapters).toEqual([
      { id: 'm1', t: 1200, title: 'Repère 1' },
      { id: 'm2', t: 5000, title: 'Repère 2' },
    ])
    expect(v.tags).toEqual([])
    now = new Date('2026-12-03T09:00:00Z')
    const up = await ops['videos.update']('m', {
      chapters: [{ id: 'a', t: 3000, title: '  Démo ' }],
      tags: ['#Démo client', 'démo-client', 'Vente'],
    })
    expect(up.chapters).toEqual([{ id: 'a', t: 3000, title: 'Démo' }])
    expect(up.tags).toEqual(['démo-client', 'vente'])
    // Chapitres et tags seuls : la vidéo n'est pas considérée comme modifiée.
    expect(up.updatedAt).toBe(v.updatedAt)
    await expect(
      ops['videos.update']('m', { tags: 'x' as unknown as string[] }),
    ).rejects.toMatchObject({ status: 400 })
  })

  it('filtre par tag, liste des tags des vidéos actives', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'a', '2026-12-01T10:00:00Z')
    await recording(lib, 'b', '2026-12-02T10:00:00Z')
    await recording(lib, 'c', '2026-12-03T10:00:00Z')
    await ops['videos.update']('a', { tags: ['démo', 'vente'] })
    await ops['videos.update']('b', { tags: ['démo'] })
    await ops['videos.update']('c', { tags: ['interne'] })
    await ops['videos.action']('c', 'archive')
    expect((await ops['videos.list']({ tag: '#Démo' })).map((v) => v.id)).toEqual(['b', 'a'])
    expect((await ops['videos.list']({ tag: 'inconnu' })).map((v) => v.id)).toEqual([])
    expect((await ops['videos.list']({ tag: '' })).map((v) => v.id)).toEqual([])
    expect(await ops['tags.list']()).toEqual([
      { tag: 'démo', videoCount: 2 },
      { tag: 'vente', videoCount: 1 },
    ])
  })

  it('dupliquer une vidéo montée : chapitres ramenés au temps de la vidéo montée', async () => {
    const { lib, ops } = makeLibrary()
    await recording(lib, 'e')
    await ops['videos.update']('e', {
      chapters: [
        { id: 'x', t: 1000, title: 'Coupé' },
        { id: 'y', t: 3000, title: 'Gardé' },
      ],
      tags: ['démo'],
    })
    const rendered = join(videosDir, 'rendu.mp4')
    await writeFile(rendered, 'montage')
    const plan = {
      clips: [{ id: 'c0', track: 'self', start: 2000, end: 5000 }],
      cutWords: [],
      cutFillers: false,
      cutSilences: false,
      sources: {},
    }
    const edited = await lib.applyEdit('e', plan, rendered)
    // Sur la vidéo montée, les chapitres restent en temps d'origine.
    expect(edited.chapters.map((c) => c.t)).toEqual([1000, 3000])
    const copy = await ops['videos.duplicate']('e')
    expect(copy.edited).toBe(false)
    expect(copy.chapters).toEqual([{ id: 'y', t: 1000, title: 'Gardé' }])
    expect(copy.tags).toEqual(['démo'])
  })
})

describe('protocole sargo-media', () => {
  it('interprète les plages d’octets', () => {
    expect(parseRange('bytes=0-99', 1000)).toEqual({ start: 0, end: 99 })
    expect(parseRange('bytes=900-', 1000)).toEqual({ start: 900, end: 999 })
    expect(parseRange('bytes=-100', 1000)).toEqual({ start: 900, end: 999 })
    expect(parseRange('bytes=0-5000', 1000)).toEqual({ start: 0, end: 999 })
    expect(parseRange('bytes=2000-', 1000)).toBeNull()
    expect(parseRange('octets=0-1', 1000)).toBeNull()
    expect(parseRange(null, 1000)).toBeNull()
  })

  it('sert un fichier entier ou partiel', async () => {
    const path = join(dir, 'v.mp4')
    await writeFile(path, 'abcdefghij')
    const full = await fileResponse(path, null)
    expect(full.status).toBe(200)
    expect(full.headers.get('content-type')).toBe('video/mp4')
    expect(await full.text()).toBe('abcdefghij')
    const part = await fileResponse(path, 'bytes=2-4')
    expect(part.status).toBe(206)
    expect(part.headers.get('content-range')).toBe('bytes 2-4/10')
    expect(await part.text()).toBe('cde')
  })
})
