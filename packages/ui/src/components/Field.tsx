import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../cx'
import s from './Field.module.css'

export interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Libellé, toujours présent pour l'accessibilité. */
  label: string
  /** Masque visuellement le libellé (champ de recherche, par exemple). */
  hideLabel?: boolean
  /** Élément placé à droite du libellé (ex. lien « Mot de passe oublié ? »). */
  labelAside?: ReactNode
  /** Icône décorative à gauche du texte. */
  icon?: ReactNode
  /** Élément à droite dans le champ (ex. bouton « Afficher »). */
  end?: ReactNode
  variant?: 'default' | 'muted'
  size?: 'md' | 'lg'
  shape?: 'rounded' | 'pill'
  hint?: string
  error?: string
  wrapperClassName?: string
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  {
    label,
    hideLabel = false,
    labelAside,
    icon,
    end,
    variant = 'default',
    size = 'md',
    shape = 'rounded',
    hint,
    error,
    id,
    className,
    wrapperClassName,
    ...inputProps
  },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const hintId = hint ? `${inputId}-hint` : undefined
  const errorId = error ? `${inputId}-error` : undefined
  const describedBy = [inputProps['aria-describedby'], hintId, errorId].filter(Boolean).join(' ')

  const box = (
    <span
      className={cx(
        s.field,
        variant === 'muted' && s.muted,
        size === 'lg' && s.lg,
        shape === 'pill' && s.pill,
        end != null && s.hasEnd,
        error && s.invalid,
        className,
      )}
    >
      {icon}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        {...inputProps}
      />
      {end}
    </span>
  )

  return (
    <div className={cx(s.wrapper, wrapperClassName)}>
      {hideLabel ? (
        <label htmlFor={inputId} className="sc-sr">
          {label}
        </label>
      ) : (
        <span className={s.labelRow}>
          <label htmlFor={inputId} className={s.label}>
            {label}
          </label>
          {labelAside}
        </span>
      )}
      {box}
      {hint && (
        <span id={hintId} className={s.hint}>
          {hint}
        </span>
      )}
      {error && (
        <span id={errorId} role="alert" className={s.error}>
          {error}
        </span>
      )}
    </div>
  )
})
