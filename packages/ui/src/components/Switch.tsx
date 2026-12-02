import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cx } from '../cx'
import s from './Switch.module.css'

type LabelRequirement =
  { label: string; labelledBy?: never } | { label?: never; labelledBy: string }

export type SwitchProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onChange' | 'role' | 'aria-checked' | 'children'
> &
  LabelRequirement & {
    checked: boolean
    onCheckedChange: (checked: boolean) => void
  }

/** Interrupteur on/off (role="switch"). */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, onCheckedChange, label, labelledBy, className, onClick, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cx(s.switch, className)}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) onCheckedChange(!checked)
      }}
      {...rest}
    />
  )
})
