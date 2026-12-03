import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  type ReactNode,
  type Ref,
} from 'react'
import { cx } from '../cx'
import { focusableIn, useDismiss, useOpenState } from './focus'
import s from './Popover.module.css'

export interface PopoverTriggerProps {
  ref: Ref<HTMLButtonElement>
  'aria-haspopup': 'dialog'
  'aria-expanded': boolean
  'aria-controls': string | undefined
  onClick: () => void
}

export interface PopoverProps {
  /** Nom accessible du panneau. */
  label: string
  /** Titre visible en haut du panneau (13 px, 500). */
  title?: ReactNode
  trigger: (props: PopoverTriggerProps) => ReactNode
  /** Contenu. Pour fermer depuis l'intérieur, utiliser `usePopoverClose()`. */
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  placement?: 'bottom-start' | 'bottom-end'
  width?: number
  className?: string
}

const PopoverContext = createContext<{ close: () => void } | null>(null)

/** Ferme le popover parent et rend le focus à son déclencheur. */
export function usePopoverClose(): () => void {
  const ctx = useContext(PopoverContext)
  return ctx?.close ?? noop
}
const noop = () => undefined

/** Panneau non modal ancré à un bouton (ex. « Partager dans un espace »). */
export function Popover({
  label,
  title,
  trigger,
  children,
  open: openProp,
  defaultOpen,
  onOpenChange,
  placement = 'bottom-start',
  width = 272,
  className,
}: PopoverProps) {
  const [open, setOpen] = useOpenState(openProp, defaultOpen, onOpenChange)
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const refs = useMemo(() => [triggerRef, panelRef], [])

  const close = useCallback(
    (restoreFocus: boolean) => {
      setOpen(false)
      if (restoreFocus) triggerRef.current?.focus()
    },
    [setOpen],
  )

  useDismiss(open, ({ restoreFocus }) => close(restoreFocus), refs)

  useLayoutEffect(() => {
    if (open) (focusableIn(panelRef.current)[0] ?? panelRef.current)?.focus()
  }, [open])

  return (
    <span className={s.anchor}>
      {trigger({
        ref: triggerRef,
        'aria-haspopup': 'dialog',
        'aria-expanded': open,
        'aria-controls': open ? id : undefined,
        onClick: () => setOpen(!open),
      })}
      {open && (
        <div
          ref={panelRef}
          id={id}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className={cx(
            s.popover,
            s.panel,
            placement === 'bottom-end' ? s.end : s.start,
            className,
          )}
          style={{ width }}
        >
          {title && <div className={s.title}>{title}</div>}
          <PopoverContext.Provider value={{ close: () => close(true) }}>
            {children}
          </PopoverContext.Provider>
        </div>
      )}
    </span>
  )
}
