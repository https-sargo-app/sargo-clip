/**
 * Icône de la barre des menus / zone de notification, dessinée en mémoire
 * (pas de fichier image) : le logo Sargo Clip — carré arrondi et point central.
 */
export interface LogoOptions {
  /** Côté en pixels physiques. */
  size: number
  /** Gabarit macOS : seule l'opacité compte, le point est découpé dans le carré. */
  template: boolean
  /** Couleur du point (hors gabarit), ex. rouge pendant l'enregistrement. */
  dot?: [number, number, number]
}

const INK: [number, number, number] = [10, 10, 10]
const WHITE: [number, number, number] = [255, 255, 255]

/** Renvoie un bitmap BGRA (format de `nativeImage.createFromBitmap`). */
export function renderLogoBitmap({ size, template, dot = WHITE }: LogoOptions): Buffer {
  const buf = Buffer.alloc(size * size * 4)
  const SS = 4 // sur-échantillonnage pour l'anticrénelage
  const radius = size * (8 / 28) // rayon du carré, proportions du logo (28 px, rayon 8)
  const dotR = size * (5 / 28)
  const c = size / 2
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let square = 0
      let inDot = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const px = x + (sx + 0.5) / SS
          const py = y + (sy + 0.5) / SS
          if (insideRoundedSquare(px, py, size, radius)) square++
          if ((px - c) ** 2 + (py - c) ** 2 <= dotR ** 2) inDot++
        }
      }
      const n = SS * SS
      const sq = square / n
      const d = inDot / n
      let r: number, g: number, b: number, a: number
      if (template) {
        ;[r, g, b] = INK
        a = Math.max(0, sq - d)
      } else {
        a = sq
        r = INK[0] * (1 - d) + dot[0] * d
        g = INK[1] * (1 - d) + dot[1] * d
        b = INK[2] * (1 - d) + dot[2] * d
      }
      const i = (y * size + x) * 4
      buf[i] = Math.round(b)
      buf[i + 1] = Math.round(g)
      buf[i + 2] = Math.round(r)
      buf[i + 3] = Math.round(a * 255)
    }
  }
  return buf
}

function insideRoundedSquare(x: number, y: number, size: number, r: number): boolean {
  const cx = Math.min(Math.max(x, r), size - r)
  const cy = Math.min(Math.max(y, r), size - r)
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r
}
