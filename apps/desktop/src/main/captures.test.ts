import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CaptureStore } from './captures'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-captures-'))
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

const exists = (p: string) =>
  stat(p).then(
    () => true,
    () => false,
  )

function makeStore() {
  const trash = vi.fn(async (p: string) => rm(p))
  const onChange = vi.fn()
  const store = new CaptureStore({
    dataPath: join(dir, 'captures.json'),
    imagesDir: join(dir, 'Images'),
    previewsDir: join(dir, 'apercus'),
    reveal: vi.fn(),
    trash,
    onChange,
    now: () => new Date('2026-12-03T09:41:00Z'),
  })
  return { store, trash, onChange, ops: store.operations }
}

describe('CaptureStore', () => {
  it('ajoute, annote, relit depuis le disque, supprime', async () => {
    const { store, ops, trash, onChange } = makeStore()
    const dto = await store.add(Buffer.from('png'), 800, 600, 'Capture A')
    expect(dto).toMatchObject({ width: 800, height: 600, annotations: [], previewUrl: null })
    expect(dto.imageUrl).toBe(`sargo-media://capture/${dto.id}`)
    const file = (await store.resolve('capture', dto.id))!
    expect(await readFile(file, 'utf8')).toBe('png')

    const saved = await ops['captures.save'](dto.id, {
      title: '  Factures  ',
      annotations: [
        { id: 'x', kind: 'rect', color: '#DC2626', x: 1, y: 2, w: 3, h: 4 },
        { id: 'y', kind: 'nope' } as never,
      ],
      preview: new Uint8Array([1, 2, 3]).buffer,
    })
    expect(saved.title).toBe('Factures')
    expect(saved.annotations).toHaveLength(1)
    expect(saved.previewUrl).toMatch(/^sargo-media:\/\/capture-preview\//)
    expect(onChange).toHaveBeenCalled()

    // Relu depuis captures.json par une nouvelle instance.
    const again = makeStore()
    expect((await again.ops['captures.list']()).map((c) => c.title)).toEqual(['Factures'])

    await again.ops['captures.delete'](dto.id)
    expect(again.trash).toHaveBeenCalledWith(file)
    expect(await exists(file)).toBe(false)
    expect(await exists(join(dir, 'apercus', `${dto.id}.png`))).toBe(false)
    expect(await again.ops['captures.list']()).toEqual([])
    await expect(again.ops['captures.get'](dto.id)).rejects.toMatchObject({ status: 404 })
    expect(trash).not.toHaveBeenCalled()
  })
})
