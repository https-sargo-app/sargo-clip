import { useRef, type ReactNode } from 'react'
import { cx } from '../cx'
import { nextIndexFromKey } from './roving'
import s from './Seg.module.css'

export interface SegOption<T extends string = string> {
  value: T
  label: ReactNode
  icon?: ReactNode
  /** Nom accessible si `label` n'est qu'une icône. */
  ariaLabel?: string
  disabled?: boolean
}

export interface SegProps<T extends string = string> {
  /** Nom accessible du groupe. */
  label: string
  options: ReadonlyArray<SegOption<T>>
  value: T
  onChange: (value: T) => void
  shape?: 'rounded' | 'pill'
  className?: string
}

/** Contrôle segmenté : groupe de boutons radio (un seul choix). */
export function Seg<T extends string>({
  label,
  options,
  value,
  onChange,
  shape = 'rounded',
  className,
}: SegProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const selectedIndex = options.findIndex((o) => o.value === value)
  const focusIndex = selectedIndex >= 0 ? selectedIndex : options.findIndex((o) => !o.disabled)

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx(s.seg, shape === 'pill' && s.pill, className)}
    >
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el
          }}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          aria-label={o.ariaLabel}
          disabled={o.disabled}
          tabIndex={i === focusIndex ? 0 : -1}
          className={s.item}
          onClick={() => onChange(o.value)}
          onKeyDown={(e) => {
            const next = nextIndexFromKey(e, i, options.length, (j) => !!options[j]?.disabled)
            if (next === null) return
            e.preventDefault()
            const target = options[next]
            if (!target) return
            onChange(target.value)
            refs.current[next]?.focus()
          }}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  )
}
