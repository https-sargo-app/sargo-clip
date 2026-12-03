import type { KeyboardEvent } from 'react'
import { describe, expect, it } from 'vitest'
import { nextIndexFromKey } from '../components/roving'

const key = (k: string) => ({ key: k }) as KeyboardEvent

describe('nextIndexFromKey', () => {
  it('boucle et ignore les index désactivés', () => {
    expect(nextIndexFromKey(key('ArrowRight'), 2, 3)).toBe(0)
    expect(nextIndexFromKey(key('ArrowLeft'), 0, 3)).toBe(2)
    expect(nextIndexFromKey(key('ArrowRight'), 0, 3, (i) => i === 1)).toBe(2)
    expect(nextIndexFromKey(key('Home'), 2, 3, (i) => i === 0)).toBe(1)
    expect(nextIndexFromKey(key('End'), 0, 3, (i) => i === 2)).toBe(1)
    expect(nextIndexFromKey(key('a'), 0, 3)).toBeNull()
  })
})
