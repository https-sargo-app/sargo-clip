import type { HTMLAttributes } from 'react'
import { cx } from '../cx'
import s from './Kbd.module.css'

const keyNames: Record<string, string> = {
  '⌘': 'Commande',
  '⌥': 'Option',
  '⇧': 'Maj',
  '⌃': 'Contrôle',
  Ctrl: 'Contrôle',
  Shift: 'Maj',
  Alt: 'Alt',
  '↵': 'Entrée',
  Esc: 'Échap',
}

export function Kbd({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  const name = typeof children === 'string' ? keyNames[children] : undefined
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
