import { describe, expect, it } from 'vitest'
import {
  capturableWindows,
  listNativeWindows,
  parseMacWindows,
  parseWindowsWindows,
  sendToBack,
  windowAt,
} from './native-windows'

describe('fenêtres du système', () => {
  it('macOS : fenêtres normales et visibles seulement', () => {
    const json = JSON.stringify([
      [41, 0, 1, { X: 10, Y: 30, Width: 800, Height: 600 }],
      // Barre des menus (couche 25), fenêtre invisible, trop petite, invalide.
      [2, 25, 1, { X: 0, Y: 0, Width: 1512, Height: 24 }],
      [7, 0, 0, { X: 0, Y: 0, Width: 400, Height: 400 }],
      [8, 0, 1, { X: 0, Y: 0, Width: 20, Height: 400 }],
      [9, 0, 1, null],
      'x',
    ])
    expect(parseMacWindows(json)).toEqual([
      { id: 'window:41:0', bounds: { x: 10, y: 30, width: 800, height: 600 } },
    ])
    expect(parseMacWindows('pas du JSON')).toEqual([])
  })

  it('Windows : une ligne par fenêtre', () => {
    expect(parseWindowsWindows('132456 -8 0 1936 1048\r\n99 0 0 10 10\r\nbruit\r\n')).toEqual([
      { id: 'window:132456:0', bounds: { x: -8, y: 0, width: 1936, height: 1048 } },
    ])
  })

  it('garde l’ordre d’empilement et les seules fenêtres enregistrables', () => {
    const front = { id: 'window:1:0', bounds: { x: 100, y: 100, width: 200, height: 200 } }
    const back = { id: 'window:2:0', bounds: { x: 0, y: 0, width: 1000, height: 800 } }
    const ours = { id: 'window:3:0', bounds: { x: 0, y: 0, width: 1000, height: 800 } }
    const list = capturableWindows([ours, front, back], new Set(['window:1:0', 'window:2:0']))
    expect(list).toEqual([front, back])
    expect(windowAt(list, { x: 150, y: 150 })).toBe(front)
    expect(windowAt(list, { x: 50, y: 50 })).toBe(back)
    expect(windowAt(list, { x: 1200, y: 50 })).toBeNull()
  })

  it('Linux ou échec du script : pas de liste', async () => {
    expect(await listNativeWindows('linux')).toBeNull()
    const failing = () => Promise.reject(new Error('refusé'))
    expect(await listNativeWindows('darwin', failing)).toBeNull()
    const calls: string[] = []
    const mac = (file: string) => {
      calls.push(file)
      return Promise.resolve('[[5,0,1,{"X":0,"Y":0,"Width":300,"Height":200}]]')
    }
    expect(await listNativeWindows('darwin', mac)).toHaveLength(1)
    expect(calls).toEqual(['osascript'])
  })

  it('Windows : mise en arrière-plan par le handle de la fenêtre', async () => {
    const args: string[][] = []
    const run = (_file: string, a: string[]) => {
      args.push(a)
      return Promise.resolve('')
    }
    const handle = Buffer.alloc(8)
    handle.writeBigUInt64LE(197_234n)
    expect(await sendToBack(handle, run)).toBe(true)
    expect(args[0]!.at(-1)).toContain('[IntPtr]197234, [IntPtr]1')
  })
})
