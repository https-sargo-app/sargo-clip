import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { BubbleImages } from './bubble-images'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-fonds-'))
})
afterEach(() => rm(dir, { recursive: true, force: true }))

describe('images de fond de la bulle', () => {
  it('copie l’image dans le profil et ne garde que la dernière', async () => {
    let t = 1
    const images = new BubbleImages(join(dir, 'fonds'), () => t++)
    const a = join(dir, 'a.PNG')
    const b = join(dir, 'b.jpg')
    await writeFile(a, 'aaa')
    await writeFile(b, 'bbb')
    expect(await images.import(a)).toBe('bulle-1.png')
    expect(await images.import(b)).toBe('bulle-2.jpg')
    expect(await readdir(join(dir, 'fonds'))).toEqual(['bulle-2.jpg'])
    const data = await images.read('bulle-2.jpg')
    expect(Buffer.from(data!).toString()).toBe('bbb')
  })

  it('refuse les autres fichiers', async () => {
    const images = new BubbleImages(join(dir, 'fonds'))
    const txt = join(dir, 'notes.txt')
    await writeFile(txt, 'x')
    expect(await images.import(txt)).toBeNull()
    expect(await images.read('../notes.txt')).toBeNull()
    expect(await images.read('bulle-9.png')).toBeNull()
  })
})
