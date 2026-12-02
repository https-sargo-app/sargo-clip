import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx'
import s from './Chip.module.css'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Filtre actif. Absent : puce simple (action). */
  pressed?: boolean
  icon?: ReactNode
  size?: 'sm' | 'md'
}

/** Puce de filtre (bouton bascule). */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { pressed, icon, size = 'md', className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={pressed}
      className={cx(s.chip, size === 'sm' && s.sm, className)}
      {...rest}
    >
      {icon}
      {children}
    </button>
  )
})
