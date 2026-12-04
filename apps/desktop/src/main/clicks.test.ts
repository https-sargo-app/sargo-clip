import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { ClickStore, parseClicks } from './clicks'

describe('clics notés pour les zooms', () => {
  let dir: string
  beforeAll(async () => {
    dir = await mkdtemp(join(tmpdir(), 'sargo-clics-'))
  })
  afterAll(async () => {
    await rm(dir, { recursive: true, force: true })
  })

  it('garde les points valides', () => {
    expect(
      parseClicks({
        clicks: [{ t: 10, x: 0.5, y: 0.5 }, { t: -1, x: 0, y: 0 }, { t: 5, x: 2, y: 0 }, 'x'],
      }),
    ).toEqual([{ t: 10, x: 0.5, y: 0.5 }])
    expect(parseClicks(null)).toEqual([])
  })

  it('enregistre, copie, supprime', async () => {
    const store = new ClickStore(join(dir, 'clics'))
    const none = { clicks: [], reviewed: false }
    expect(await store.get('a')).toEqual(none)
    await store.save('a', [])
    expect(await store.get('a')).toEqual(none)
    await store.markReviewed('a')
    expect(await store.get('a')).toEqual(none)
    await store.save('a', [{ t: 1200, x: 0.25, y: 0.75 }])
    expect(await store.get('a')).toEqual({
      clicks: [{ t: 1200, x: 0.25, y: 0.75 }],
      reviewed: false,
    })
    await store.copy('a', 'b')
    await store.copy('inconnu', 'c')
    expect((await store.get('b')).clicks).toHaveLength(1)
    expect(await store.get('c')).toEqual(none)
    await store.markReviewed('a')
    expect((await store.get('a')).reviewed).toBe(true)
    await store.remove('a')
    expect(await store.get('a')).toEqual(none)
    await expect(store.get('../x')).resolves.toEqual(none)
  })
})
