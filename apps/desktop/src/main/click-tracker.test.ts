import { describe, expect, it } from 'vitest'
import { ClickTracker, type HookLike, type MouseEventLike } from './click-tracker'

function fakeHook() {
  const listeners = new Set<(e: MouseEventLike) => void>()
  const hook = {
    started: 0,
    stopped: 0,
    on: (_e: 'mousedown', l: (e: MouseEventLike) => void) => listeners.add(l),
    removeListener: (_e: 'mousedown', l: (e: MouseEventLike) => void) => listeners.delete(l),
    start() {
      hook.started++
    },
    stop() {
      hook.stopped++
    },
    click: (x: number, y: number) => listeners.forEach((l) => l({ x, y })),
    listeners,
  }
  return hook
}

describe('clics surlignés', () => {
  it('écoute pendant l’enregistrement seulement, module chargé une fois', () => {
    const hook = fakeHook()
    let loads = 0
    const clicks: MouseEventLike[] = []
    const tracker = new ClickTracker(
      () => {
        loads++
        return hook as HookLike
      },
      (p) => clicks.push(p),
    )
    expect(tracker.start()).toBe(true)
    expect(tracker.start()).toBe(true)
    hook.click(10, 20)
    tracker.stop()
    hook.click(30, 40)
    expect(clicks).toEqual([{ x: 10, y: 20 }])
    expect(hook.listeners.size).toBe(0)
    tracker.start()
    expect(loads).toBe(1)
    expect(hook).toMatchObject({ started: 2, stopped: 1 })
  })

  it('module natif ou autorisation manquants : pas d’erreur, pas de clics', () => {
    const tracker = new ClickTracker(
      () => {
        throw new Error('module introuvable')
      },
      () => undefined,
    )
    expect(tracker.start()).toBe(false)
    expect(() => tracker.stop()).not.toThrow()
  })
})
