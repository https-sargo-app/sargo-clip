import { execFile } from 'node:child_process'
import { readFile, rm, writeFile } from 'node:fs/promises'

/** Lance une commande et renvoie sa sortie standard (rejette si elle échoue). */
export type Runner = (file: string, args: string[]) => Promise<string>

export const runCommand: Runner = (file, args) =>
  new Promise((resolve, reject) => {
    execFile(file, args, { timeout: 15_000, windowsHide: true }, (err, stdout) =>
      err ? reject(err) : resolve(String(stdout)),
    )
  })

/**
 * Bureau de Windows : la vue des icônes (SHELLDLL_DefView, sous Progman ou un WorkerW)
 * bascule avec la commande 0x7402 (« Afficher les icônes du bureau ») ; son état se lit
 * sur la liste d'icônes (SysListView32). `ACTION` : hide ou show.
 */
const WINDOWS_SCRIPT = `
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class SargoDesktop {
  [DllImport("user32.dll")] static extern IntPtr FindWindow(string c, string w);
  [DllImport("user32.dll")] static extern IntPtr FindWindowEx(IntPtr p, IntPtr a, string c, string w);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  static IntPtr DefView() {
    IntPtr view = FindWindowEx(FindWindow("Progman", null), IntPtr.Zero, "SHELLDLL_DefView", null);
    IntPtr worker = IntPtr.Zero;
    while (view == IntPtr.Zero) {
      worker = FindWindowEx(IntPtr.Zero, worker, "WorkerW", null);
      if (worker == IntPtr.Zero) break;
      view = FindWindowEx(worker, IntPtr.Zero, "SHELLDLL_DefView", null);
    }
    return view;
  }
  public static int State() {
    IntPtr view = DefView();
    if (view == IntPtr.Zero) return -1;
    return IsWindowVisible(FindWindowEx(view, IntPtr.Zero, "SysListView32", null)) ? 1 : 0;
  }
  public static void Toggle() { SendMessage(DefView(), 0x111, (IntPtr)0x7402, IntPtr.Zero); }
}
"@
$state = [SargoDesktop]::State()
if (('ACTION' -eq 'hide' -and $state -eq 1) -or ('ACTION' -eq 'show' -and $state -eq 0)) {
  [SargoDesktop]::Toggle()
  'toggled'
} else {
  "state $state"
}
`

/**
 * Icônes du bureau masquées pendant l'enregistrement (macOS : Finder ; Windows : vue du
 * bureau). Un marqueur dans le profil dit qu'elles ont été masquées par Sargo Clip : elles
 * sont rétablies à l'arrêt, ou au lancement suivant après un plantage.
 */
export class DesktopIcons {
  constructor(
    private readonly platform: string,
    private readonly run: Runner,
    private readonly marker: string,
  ) {}

  get supported(): boolean {
    return this.platform === 'darwin' || this.platform === 'win32'
  }

  /** Masque les icônes ; true si Sargo Clip les a masquées (elles étaient visibles). */
  async hide(): Promise<boolean> {
    if (!this.supported || (await this.hiddenByUs())) return false
    try {
      if (this.platform === 'darwin') {
        const current = await this.run('defaults', ['read', 'com.apple.finder', 'CreateDesktop'])
          .then((out) => out.trim().toLowerCase())
          .catch(() => '1')
        if (current === '0' || current === 'false') return false
        await writeFile(this.marker, JSON.stringify({ platform: this.platform }))
        await this.run('defaults', ['write', 'com.apple.finder', 'CreateDesktop', '-bool', 'false'])
        await this.run('killall', ['Finder'])
        return true
      }
      const out = await this.windows('hide')
      if (!out.includes('toggled')) return false
      await writeFile(this.marker, JSON.stringify({ platform: this.platform }))
      return true
    } catch (err) {
      console.warn('Icônes du bureau :', err)
      return false
    }
  }

  /** Rétablit les icônes si Sargo Clip les a masquées (arrêt, ou plantage précédent). */
  async restore(): Promise<void> {
    if (!(await this.hiddenByUs())) return
    try {
      if (this.platform === 'darwin') {
        await this.run('defaults', ['delete', 'com.apple.finder', 'CreateDesktop']).catch(
          () => undefined,
        )
        await this.run('killall', ['Finder'])
      } else if (this.platform === 'win32') {
        await this.windows('show')
      }
    } catch (err) {
      console.warn('Icônes du bureau :', err)
    } finally {
      await rm(this.marker, { force: true })
    }
  }

  private async hiddenByUs(): Promise<boolean> {
    return readFile(this.marker, 'utf8').then(
      () => true,
      () => false,
    )
  }

  private windows(action: 'hide' | 'show') {
    return this.run('powershell.exe', [
      '-NoProfile',
      '-NonInteractive',
      '-ExecutionPolicy',
      'Bypass',
      '-Command',
      WINDOWS_SCRIPT.replaceAll('ACTION', action),
    ])
  }
}
