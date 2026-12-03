import type { CSSProperties } from 'react'
import { cx } from '../cx'
import s from './Avatar.module.css'

export type AvatarSize = 20 | 22 | 24 | 28 | 32 | 36 | 40 | 72

/** Taille de police relevée dans les maquettes pour chaque diamètre. */
const fontSizeFor: Record<AvatarSize, number> = {
  20: 10,
  22: 10,
  24: 10,
  28: 11,
  32: 12,
  36: 14,
  40: 14,
  72: 24,
}

export interface AvatarProps {
  /** Nom complet : sert au nom accessible et au calcul des initiales. */
  name: string
  /** Initiales imposées (sinon calculées depuis `name`). */
  initials?: string
  src?: string
  size?: AvatarSize
  shape?: 'circle' | 'square'
  tone?: 'default' | 'ink' | 'muted'
  /** Avatar purement décoratif (le nom est déjà affiché à côté). */
  decorative?: boolean
  className?: string
  style?: CSSProperties
}

export function initialsOf(name: string, max = 2): string {
  return name
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, max)
    .map((w) => w[0]?.toLocaleUpperCase('fr-FR') ?? '')
    .join('')
}

export function Avatar({
  name,
  initials,
  src,
  size = 32,
  shape = 'circle',
  tone = 'default',
  decorative = false,
  className,
  style,
}: AvatarProps) {
  const text = initials ?? initialsOf(name, shape === 'square' ? 1 : 2)
  // Les maquettes réduisent la police à 9 px pour deux lettres dans 20 px.
  const fontSize = size === 20 && text.length > 1 ? 9 : fontSizeFor[size]
  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={cx(
        s.avatar,
        shape === 'square' && s.square,
        tone === 'ink' && s.ink,
        tone === 'muted' && s.muted,
        className,
      )}
      style={{ width: size, height: size, fontSize, ...style }}
    >
      {src ? <img className={s.img} src={src} alt="" /> : text}
    </span>
  )
}
