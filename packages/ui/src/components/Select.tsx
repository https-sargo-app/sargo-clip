import {
  useCallback,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { cx } from '../cx'
import { IconCheck, IconChevronDown } from '../icons'
import { useDismiss, useOpenState } from './focus'
import { uiStrings } from '../strings'
import s from './Select.module.css'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}

export interface SelectProps<T extends string = string> {
  /** Libellé affiché au-dessus de la valeur (« Zone », « Caméra », « Micro »). */
  label: string
  value: T | null
  options: ReadonlyArray<SelectOption<T>>
  onChange: (value: T) => void
  icon?: ReactNode
  /** Texte si aucune option ne correspond à `value`. */
  placeholder?: string
  disabled?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

/** Liste déroulante (bouton + listbox WAI-ARIA) : flèches, Début/Fin, Entrée, Échap. */
export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  icon,
  placeholder = uiStrings.none,
  disabled,
  open: openProp,
  onOpenChange,
  className,
}: SelectProps<T>) {
  const [open, setOpen] = useOpenState(openProp, false, onOpenChange)
  const listId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const refs = useMemo(() => [triggerRef, listRef], [])
  const current = options.find((o) => o.value === value)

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
    const items = optionsOf(listRef.current)
    ;(items.find((el) => el.getAttribute('aria-selected') === 'true') ?? items[0])?.focus()
  }, [open])

  const onListKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = optionsOf(listRef.current)
    const i = items.indexOf(document.activeElement as HTMLElement)
    let next: HTMLElement | undefined
    if (e.key === 'ArrowDown') next = items[Math.min(items.length - 1, i + 1)]
    else if (e.key === 'ArrowUp') next = items[Math.max(0, i - 1)]
    else if (e.key === 'Home') next = items[0]
    else if (e.key === 'End') next = items[items.length - 1]
    else if (e.key === 'Tab') return close(false)
    else return
    e.preventDefault()
    next?.focus()
  }

  return (
    <div className={cx(s.anchor, className)}>
      <button
        ref={triggerRef}
        type="button"
        className={s.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            setOpen(true)
          }
        }}
      >
        {icon}
        <span className={s.text}>
          {/* Nom accessible = texte visible « Zone Plein écran · … » (WCAG 2.5.3). */}
          <span className={s.label}>{label}</span>{' '}
          <span className={s.value}>{current?.label ?? placeholder}</span>
        </span>
        <IconChevronDown size={14} />
      </button>
      {open && (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          className={s.listbox}
          onKeyDown={onListKeyDown}
        >
          {options.map((o) => {
            const selected = o.value === value
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                className={s.option}
                onClick={() => {
                  onChange(o.value)
                  close(true)
                }}
              >
                <span className={s.optionLabel}>{o.label}</span>
                {selected && <IconCheck size={14} strokeWidth={2.5} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

const optionsOf = (root: HTMLElement | null) =>
  root ? Array.from(root.querySelectorAll<HTMLElement>('[role="option"]')) : []
