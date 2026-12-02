import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react'
import { cx } from '../cx'
import s from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'record' | 'danger' | 'danger-ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonShape = 'rounded' | 'pill'

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  /** `rounded` (10 px, 8 px en sm, 12 px en lg) ou `pill` (999 px). */
  shape?: ButtonShape
  /** Bouton carré ne contenant qu'une icône : `aria-label` obligatoire. */
  iconOnly?: boolean
  block?: boolean
}

const variantClass: Record<ButtonVariant, string | undefined> = {
  primary: s.primary,
  secondary: s.secondary,
  ghost: s.ghost,
  record: s.record,
  danger: s.danger,
  'danger-ghost': s.dangerGhost,
}

/** Classes d'un bouton, pour les appliquer à un autre élément (ex. `<Link>` du routeur). */
export function buttonClassName({
  variant = 'secondary',
  size = 'md',
  shape = 'rounded',
  iconOnly = false,
  block = false,
}: ButtonStyleOptions = {}): string {
  return cx(
    s.btn,
    variantClass[variant],
    size === 'sm' && s.sm,
    size === 'lg' && s.lg,
    shape === 'pill' && s.pill,
    iconOnly && s.icon,
    block && s.block,
  )
}

type IconOnlyRequirement =
  { iconOnly: true; 'aria-label': string } | { iconOnly?: false; 'aria-label'?: string }

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> &
  Omit<ButtonStyleOptions, 'iconOnly'> &
  IconOnlyRequirement

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, shape, iconOnly, block, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(buttonClassName({ variant, size, shape, iconOnly, block }), className)}
      {...rest}
    />
  )
})

export type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-label'> &
  Omit<ButtonStyleOptions, 'iconOnly'> &
  IconOnlyRequirement & { href: string }

/** Lien présenté comme un bouton (navigation). */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { variant, size, shape, iconOnly, block, className, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx(buttonClassName({ variant, size, shape, iconOnly, block }), className)}
      {...rest}
    />
  )
})
