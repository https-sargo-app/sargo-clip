import type { KeyboardEvent } from 'react'

/**
 * Navigation au clavier entre options (onglets, boutons segmentés) :
 * flèches gauche/droite (et haut/bas), Début, Fin. Renvoie l'index cible ou null.
 */
export function nextIndexFromKey(
  e: KeyboardEvent,
  current: number,
  count: number,
  isDisabled: (i: number) => boolean = () => false,
): number | null {
  const step = (from: number, dir: 1 | -1) => {
    for (let n = 1; n <= count; n++) {
      const i = (from + dir * n + count) % count
      if (!isDisabled(i)) return i
    }
    return from
  }
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return step(current, 1)
    case 'ArrowLeft':
    case 'ArrowUp':
      return step(current, -1)
    case 'Home':
      return step(-1, 1)
    case 'End':
      return step(count, -1)
    default:
      return null
  }
}
