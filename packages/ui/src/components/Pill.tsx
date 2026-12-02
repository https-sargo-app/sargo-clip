import type { HTMLAttributes } from 'react'
import { cx } from '../cx'
import s from './Pill.module.css'

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'success' | 'danger' | 'outline'
}

/** Étiquette d'état (ex. « Prête », « Expiré »). */
export function Pill({ tone = 'neutral', className, ...rest }: PillProps) {
  return (
    <span
      className={cx(
        s.pill,
        tone === 'success' && s.success,
        tone === 'danger' && s.danger,
        tone === 'outline' && s.outline,
        className,
      )}
      {...rest}
    />
  )
}
