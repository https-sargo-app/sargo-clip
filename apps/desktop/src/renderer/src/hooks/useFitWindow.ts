import { useLayoutEffect, type RefObject } from 'react'

/** Ajuste la fenêtre native à la taille de son contenu (fenêtres sans cadre). */
export function useFitWindow(ref: RefObject<HTMLElement | null>, { width = false } = {}) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    let last = ''
    const report = () => {
      const r = el.getBoundingClientRect()
      const size = { height: Math.ceil(r.height), ...(width ? { width: Math.ceil(r.width) } : {}) }
      const key = JSON.stringify(size)
      if (key === last) return
      last = key
      void window.sargo.window.fit(size)
    }
    report()
    const ro = new ResizeObserver(report)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, width])
}
