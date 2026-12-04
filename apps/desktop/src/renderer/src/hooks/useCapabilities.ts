import { useEffect, useState } from 'react'
import type { SystemCapabilities } from '../../../shared/system'

/** Fonctions proposées sur ce système (son de l'ordinateur, clics, icônes du bureau). */
export function useCapabilities(): SystemCapabilities | null {
  const [caps, setCaps] = useState<SystemCapabilities | null>(null)
  useEffect(() => {
    let alive = true
    void window.sargo.getCapabilities().then((c) => alive && setCaps(c))
    return () => {
      alive = false
    }
  }, [])
  return caps
}
