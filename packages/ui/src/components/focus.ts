import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export function focusableIn(root: HTMLElement | null): HTMLElement[] {
  if (!root) return []
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.hasAttribute('inert') && el.getAttribute('aria-hidden') !== 'true',
  )
}

/** Garde le focus de tabulation dans `root` (dialogues modaux). */
export function trapTab(e: KeyboardEvent | React.KeyboardEvent, root: HTMLElement | null) {
  if (e.key !== 'Tab' || !root) return
  const items = focusableIn(root)
  if (items.length === 0) {
    e.preventDefault()
    root.focus()
    return
  }
  const first = items[0]!
  const last = items[items.length - 1]!
  const active = document.activeElement
  if (e.shiftKey && (active === first || active === root)) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && active === last) {
    e.preventDefault()
    first.focus()
  }
}

/** État ouvert/fermé contrôlé ou non contrôlé. */
export function useOpenState(
  open: boolean | undefined,
  defaultOpen: boolean | undefined,
  onOpenChange: ((open: boolean) => void) | undefined,
): [boolean, (next: boolean) => void] {
  const [inner, setInner] = useState(defaultOpen ?? false)
  const isControlled = open !== undefined
  const value = isControlled ? open : inner
  const set = useCallback(
    (next: boolean) => {
      if (!isControlled) setInner(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )
  return [value, set]
}

/**
 * Ferme une couche ancrée (popover, menu) sur clic extérieur ou Échap.
 * Échap rend le focus au déclencheur.
 */
export function useDismiss(
  open: boolean,
  close: (opts: { restoreFocus: boolean }) => void,
  refs: ReadonlyArray<RefObject<HTMLElement | null>>,
) {
  const closeRef = useRef(close)
  useLayoutEffect(() => {
    closeRef.current = close
  })
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (refs.some((r) => r.current?.contains(target))) return
      closeRef.current({ restoreFocus: false })
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeRef.current({ restoreFocus: true })
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, refs])
}
