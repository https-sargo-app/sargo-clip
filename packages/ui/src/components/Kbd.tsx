import type { HTMLAttributes } from 'react'
import { cx } from '../cx'
import { uiStrings } from '../strings'
import s from './Kbd.module.css'

export function Kbd({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  const name = typeof children === 'string' ? uiStrings.keys[children] : undefined
  return (
    <kbd className={cx(s.kbd, className)} {...rest}>
      {children}
      {name && <span className="sc-sr"> ({name})</span>}
    </kbd>
  )
}

export interface KbdComboProps {
  /** Touches dans l'ordre, ex. ['⌥', '⇧', 'R']. */
  keys: readonly string[]
  className?: string
}

/** Raccourci clavier composé de plusieurs touches. */
export function KbdCombo({ keys, className }: KbdComboProps) {
  return (
    <kbd className={cx(s.combo, className)}>
      {keys.map((k, i) => (
        <Kbd key={`${k}-${i}`}>{k}</Kbd>
      ))}
    </kbd>
  )
}
