import type { Rect } from '../shared/composition'
import { runCommand, type Runner } from './desktop-icons'

/**
 * Fenêtres ouvertes à l'écran, de la plus en avant à la plus en arrière, pour choisir la
 * fenêtre à enregistrer en la survolant (lot Studio). Aucun module natif : la liste vient
 * du système (macOS : `CGWindowListCopyWindowInfo` par JavaScript for Automation ;
 * Windows : `EnumWindows` par PowerShell). Sous Linux, rien : le choix par vignette reste.
 */
export interface NativeWindow {
  /** Identifiant de capture, comme ceux de `desktopCapturer` (`window:<n>:0`). */
  id: string
  /** Cadre de la fenêtre, en pixels du système (macOS : points ; Windows : pixels réels). */
  bounds: Rect
}

const MAC_SCRIPT = `
ObjC.import('CoreGraphics');
// kCGWindowListOptionOnScreenOnly (1) | kCGWindowListExcludeDesktopElements (16), en clair :
// les constantes ne sont pas toujours exposées au pont JavaScript.
var list = ObjC.castRefToObject($.CGWindowListCopyWindowInfo(1 | 16, 0));
JSON.stringify(ObjC.deepUnwrap(list).map(function (w) {
  return [w.kCGWindowNumber, w.kCGWindowLayer, w.kCGWindowAlpha, w.kCGWindowBounds];
}));
`

const WINDOWS_SCRIPT = `
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class SargoWindows {
  public delegate bool Proc(IntPtr h, IntPtr l);
  [StructLayout(LayoutKind.Sequential)] public struct R { public int L, T, Ri, B; }
  [DllImport("user32.dll")] static extern bool EnumWindows(Proc p, IntPtr l);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int a, out R r, int s);
  [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr h, int a, out int v, int s);
  public static string List() {
    var sb = new StringBuilder();
    EnumWindows((h, l) => {
      if (!IsWindowVisible(h) || IsIconic(h)) return true;
      if ((GetWindowLong(h, -20) & 0x80) != 0) return true;
      int cloaked; DwmGetWindowAttribute(h, 14, out cloaked, 4);
      if (cloaked != 0) return true;
      R r; if (DwmGetWindowAttribute(h, 9, out r, 16) != 0) return true;
      sb.Append(h.ToInt64()).Append(' ').Append(r.L).Append(' ').Append(r.T).Append(' ')
        .Append(r.Ri - r.L).Append(' ').Append(r.B - r.T).Append('\\n');
      return true;
    }, IntPtr.Zero);
    return sb.ToString();
  }
}
"@
[SargoWindows]::List()
`

const finite = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)

/** Sortie du script macOS : fenêtres normales (couche 0), visibles, d'au moins 40 × 40. */
export function parseMacWindows(json: string): NativeWindow[] {
  let rows: unknown
  try {
    rows = JSON.parse(json)
  } catch {
    return []
  }
  if (!Array.isArray(rows)) return []
  const out: NativeWindow[] = []
  for (const row of rows) {
    if (!Array.isArray(row)) continue
    const [num, layer, alpha, b] = row as [unknown, unknown, unknown, Record<string, unknown>]
    if (!finite(num) || layer !== 0 || (finite(alpha) && alpha <= 0)) continue
    if (typeof b !== 'object' || b === null) continue
    const bounds = { x: b['X'], y: b['Y'], width: b['Width'], height: b['Height'] }
    if (!finite(bounds.x) || !finite(bounds.y) || !finite(bounds.width) || !finite(bounds.height))
      continue
    if (bounds.width < 40 || bounds.height < 40) continue
    out.push({ id: `window:${num}:0`, bounds: bounds as Rect })
  }
  return out
}

/** Sortie du script Windows : « hwnd x y largeur hauteur » par ligne. */
export function parseWindowsWindows(text: string): NativeWindow[] {
  const out: NativeWindow[] = []
  for (const line of text.split(/\r?\n/)) {
    const parts = line.trim().split(' ').map(Number)
    if (parts.length !== 5 || !parts.every(Number.isFinite)) continue
    const [hwnd, x, y, width, height] = parts as [number, number, number, number, number]
    if (width < 40 || height < 40) continue
    out.push({ id: `window:${hwnd}:0`, bounds: { x, y, width, height } })
  }
  return out
}

/**
 * Fenêtres qui peuvent être enregistrées : celles que `desktopCapturer` propose (nos
 * propres fenêtres en sont déjà retirées), dans l'ordre d'empilement du système.
 */
export function capturableWindows(
  native: readonly NativeWindow[],
  capturable: ReadonlySet<string>,
): NativeWindow[] {
  return native.filter((w) => capturable.has(w.id))
}

/** Fenêtre la plus en avant sous le point (même repère que les cadres). */
export function windowAt<T extends { bounds: Rect }>(
  list: readonly T[],
  point: { x: number; y: number },
): T | null {
  return (
    list.find(
      (w) =>
        point.x >= w.bounds.x &&
        point.y >= w.bounds.y &&
        point.x < w.bounds.x + w.bounds.width &&
        point.y < w.bounds.y + w.bounds.height,
    ) ?? null
  )
}

/** Liste des fenêtres du système ; null : non disponible (Linux, ou échec du script). */
export async function listNativeWindows(
  platform: NodeJS.Platform = process.platform,
  run: Runner = runCommand,
): Promise<NativeWindow[] | null> {
  try {
    if (platform === 'darwin')
      return parseMacWindows(await run('osascript', ['-l', 'JavaScript', '-e', MAC_SCRIPT]))
    if (platform === 'win32')
      return parseWindowsWindows(
        await run('powershell.exe', [
          '-NoProfile',
          '-NonInteractive',
          '-ExecutionPolicy',
          'Bypass',
          '-Command',
          WINDOWS_SCRIPT,
        ]),
      )
  } catch (err) {
    console.warn('Liste des fenêtres indisponible', err)
  }
  return null
}

const BOTTOM_SCRIPT = (hwnd: string) => `
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class SargoBottom {
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr a, int x, int y, int cx, int cy, uint f);
}
"@
[void][SargoBottom]::SetWindowPos([IntPtr]${hwnd}, [IntPtr]1, 0, 0, 0, 0, 0x13)
`

/**
 * Windows : place une fenêtre sous toutes les autres (HWND_BOTTOM, sans la déplacer ni
 * l'activer). macOS et Linux utilisent le type de fenêtre « desktop » à la place.
 */
export async function sendToBack(handle: Buffer, run: Runner = runCommand): Promise<boolean> {
  const hwnd =
    handle.length >= 8 ? handle.readBigUInt64LE(0).toString() : String(handle.readUInt32LE(0))
  try {
    await run('powershell.exe', [
      '-NoProfile',
      '-NonInteractive',
      '-ExecutionPolicy',
      'Bypass',
      '-Command',
      BOTTOM_SCRIPT(hwnd),
    ])
    return true
  } catch (err) {
    console.warn('Fond du studio : mise en arrière-plan impossible', err)
    return false
  }
}
