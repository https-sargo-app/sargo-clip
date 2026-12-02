import type { HTMLAttributes } from 'react'
import { cx } from '../cx'
import s from './Badge.module.css'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** `pill` (durée sur miniature), `square` (classe .badge d'origine), `count` (compteur). */
  variant?: 'pill' | 'square' | 'count'
  solid?: boolean
}

export function Badge({ variant = 'pill', solid, className, ...rest }: BadgeProps) {
  return (
    <span
      className={cx(
        s.badge,
        variant === 'square' && s.square,
        variant === 'count' && s.count,
        solid && s.solid,
        'sc-num',
        className,
      )}
      {...rest}
    />
  )
}
