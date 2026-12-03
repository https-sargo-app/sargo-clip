import { createElement, forwardRef, type AnchorHTMLAttributes, type HTMLAttributes } from 'react'
import { cx } from '../cx'
import s from './Card.module.css'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section' | 'li'
  /** Bordure #E5E5E5 au lieu de #EAEAEA. */
  strong?: boolean
  /** Ombre au survol (carte cliquable). */
  interactive?: boolean
  selected?: boolean
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { as = 'div', strong, interactive, selected, className, ...rest },
  ref,
) {
  return createElement(as, {
    ref,
    'data-selected': selected || undefined,
    className: cx(
      s.card,
      strong && s.strong,
      interactive && s.interactive,
      selected && s.selected,
      className,
    ),
    ...rest,
  })
})

export interface CardLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  strong?: boolean
}

/** Carte entièrement cliquable (ex. dossier de la bibliothèque). */
export const CardLink = forwardRef<HTMLAnchorElement, CardLinkProps>(function CardLink(
  { strong = true, className, ...rest },
  ref,
) {
  return (
    <a ref={ref} className={cx(s.card, strong && s.strong, s.interactive, className)} {...rest} />
  )
})
