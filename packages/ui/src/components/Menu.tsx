import {
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { cx } from '../cx'
import { useDismiss, useOpenState } from './focus'
import popover from './Popover.module.css'
import s from './Menu.module.css'

export interface MenuTriggerProps {
  ref: Ref<HTMLButtonElement>
  'aria-haspopup': 'menu'
  'aria-expanded': boolean
  'aria-controls': string | undefined
  onClick: () => void
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void
}

export interface MenuProps {
  /** Nom accessible du menu. */
  label: string
  trigger: (props: MenuTriggerProps) => ReactNode
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  placement?: 'bottom-start' | 'bottom-end'
  width?: number
  className?: string
}

interface MenuContextValue {
  close: () => void
}
const MenuContext = createContext<MenuContextValue | null>(null)

const itemsOf = (root: HTMLElement | null) =>
  root
    ? Array.from(
        root.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])'),
      )
    : []

/** Menu d'actions (WAI-ARIA menu button) : flèches, Début/Fin, Échap, Tab. */
export function Menu({
  label,
  trigger,
  children,
  open: openProp,
  defaultOpen,
  onOpenChange,
  placement = 'bottom-end',
  width = 224,
  className,
}: MenuProps) {
  const [open, setOpen] = useOpenState(openProp, defaultOpen, onOpenChange)
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const refs = useMemo(() => [triggerRef, menuRef], [])
  const focusOnOpen = useRef<'first' | 'last'>('first')

  const close = useCallback(
    (restoreFocus: boolean) => {
      setOpen(false)
      if (restoreFocus) triggerRef.current?.focus()
    },
    [setOpen],
  )

  useDismiss(open, ({ restoreFocus }) => close(restoreFocus), refs)

  useLayoutEffect(() => {
    if (!open) return
    const items = itemsOf(menuRef.current)
    const target = focusOnOpen.current === 'last' ? items[items.length - 1] : items[0]
    ;(target ?? menuRef.current)?.focus()
  }, [open])

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = itemsOf(menuRef.current)
    const i = items.indexOf(document.activeElement as HTMLElement)
    let next: HTMLElement | undefined
    switch (e.key) {
      case 'ArrowDown':
        next = items[(i + 1) % items.length]
        break
      case 'ArrowUp':
        next = items[(i - 1 + items.length) % items.length]
        break
      case 'Home':
        next = items[0]
        break
      case 'End':
        next = items[items.length - 1]
        break
      case 'Tab':
        close(false)
        return
      default:
        return
    }
    e.preventDefault()
    next?.focus()
  }

  return (
    <span className={popover.anchor}>
      {trigger({
        ref: triggerRef,
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        'aria-controls': open ? id : undefined,
        onClick: () => {
          focusOnOpen.current = 'first'
          setOpen(!open)
        },
        onKeyDown: (e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            focusOnOpen.current = e.key === 'ArrowUp' ? 'last' : 'first'
            setOpen(true)
          }
        },
      })}
      {open && (
        <MenuContext.Provider value={{ close: () => close(true) }}>
          <div
            ref={menuRef}
            id={id}
            role="menu"
            aria-label={label}
            tabIndex={-1}
            onKeyDown={onMenuKeyDown}
            className={cx(
              popover.popover,
              s.menu,
              placement === 'bottom-end' ? popover.end : popover.start,
              className,
            )}
            style={{ width }}
          >
            {children}
          </div>
        </MenuContext.Provider>
      )}
    </span>
  )
}

export interface MenuItemProps {
  children: ReactNode
  icon?: ReactNode
  onSelect?: () => void
  /** Rend l'entrée sous forme de lien. */
  href?: string
  danger?: boolean
  disabled?: boolean
}

export function MenuItem({ children, icon, onSelect, href, danger, disabled }: MenuItemProps) {
  const ctx = useContext(MenuContext)
  const className = cx(s.item, danger && s.danger)
  const activate = () => {
    if (disabled) return
    onSelect?.()
    ctx?.close()
  }
  if (href && !disabled) {
    return (
      <a role="menuitem" tabIndex={-1} href={href} className={className} onClick={activate}>
        {icon}
        {children}
      </a>
    )
  }
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      className={className}
      onClick={activate}
    >
      {icon}
      {children}
    </button>
  )
}

export function MenuSeparator() {
  return <hr role="separator" className={s.separator} />
}
