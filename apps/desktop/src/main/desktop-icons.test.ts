import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DesktopIcons } from './desktop-icons'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-icones-'))
})
afterEach(() => rm(dir, { recursive: true, force: true }))

/** Commandes simulées : journal, et réponse selon la commande. */
function runner(reply: (cmd: string) => string | Error) {
  const log: string[] = []
  const run = async (file: string, args: string[]) => {
    const cmd = [file, ...args.filter((a) => !a.includes('\n'))].join(' ')
    log.push(
      file === 'powershell.exe' ? `powershell ${/'(hide|show)'/.exec(args.at(-1)!)?.[1]}` : cmd,
    )
    const out = reply(log.at(-1)!)
    if (out instanceof Error) throw out
    return out
  }
  return { run, log }
}

describe('icônes du bureau', () => {
  it('macOS : masquées par le Finder, puis rétablies', async () => {
    const { run, log } = runner(() => '')
    const icons = new DesktopIcons('darwin', run, join(dir, 'marqueur.json'))
    // Réglage absent : les icônes sont visibles.
    const missing = runner((cmd) => (cmd.startsWith('defaults read') ? new Error('absent') : ''))
    const first = new DesktopIcons('darwin', missing.run, join(dir, 'marqueur.json'))
    expect(await first.hide()).toBe(true)
    expect(missing.log).toEqual([
      'defaults read com.apple.finder CreateDesktop',
      'defaults write com.apple.finder CreateDesktop -bool false',
      'killall Finder',
    ])
    expect(await readdir(dir)).toEqual(['marqueur.json'])
    // Rétablies par une autre instance (lancement suivant après un plantage).
    await icons.restore()
    expect(log).toEqual(['defaults delete com.apple.finder CreateDesktop', 'killall Finder'])
    expect(await readdir(dir)).toEqual([])
    // Rien à rétablir ensuite.
    await icons.restore()
    expect(log).toHaveLength(2)
  })

  it('macOS : déjà masquées par l’utilisateur, on n’y touche pas', async () => {
    const { run, log } = runner((cmd) => (cmd.startsWith('defaults read') ? '0\n' : ''))
    const icons = new DesktopIcons('darwin', run, join(dir, 'marqueur.json'))
    expect(await icons.hide()).toBe(false)
    await icons.restore()
    expect(log).toEqual(['defaults read com.apple.finder CreateDesktop'])
  })

  it('Windows : bascule de la vue du bureau, seulement si elle était visible', async () => {
    const { run, log } = runner((cmd) => (cmd === 'powershell hide' ? 'toggled\r\n' : 'toggled'))
    const icons = new DesktopIcons('win32', run, join(dir, 'marqueur.json'))
    expect(await icons.hide()).toBe(true)
    await icons.restore()
    expect(log).toEqual(['powershell hide', 'powershell show'])

    const hidden = runner(() => 'state 0')
    const already = new DesktopIcons('win32', hidden.run, join(dir, 'marqueur.json'))
    expect(await already.hide()).toBe(false)
    await already.restore()
    expect(hidden.log).toEqual(['powershell hide'])
  })

  it('échec de la commande : pas d’erreur, rien de masqué ; Linux : non proposé', async () => {
    const failing = runner(() => new Error('refusé'))
    const icons = new DesktopIcons('win32', failing.run, join(dir, 'marqueur.json'))
    expect(await icons.hide()).toBe(false)
    const linux = runner(() => '')
    const none = new DesktopIcons('linux', linux.run, join(dir, 'marqueur.json'))
    expect(none.supported).toBe(false)
    expect(await none.hide()).toBe(false)
    expect(linux.log).toEqual([])
  })
})
