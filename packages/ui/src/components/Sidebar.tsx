import type { ElementType, ReactNode } from 'react'
import { cx } from '../cx'
import { IconChevronDown, IconPlus, IconUserPlus } from '../icons'
import { Badge } from './Badge'
import { Button } from './Button'
import { uiStrings } from '../strings'
import s from './Sidebar.module.css'

export interface SidebarProps {
  children: ReactNode
  className?: string
}

/** Colonne de navigation de l'application (248 px). */
export function Sidebar({ children, className }: SidebarProps) {
  return <aside className={cx(s.sidebar, className)}>{children}</aside>
}

/** Composant de lien : `<a>` par défaut, ou un adaptateur du routeur qui accepte `href`. */
type LinkComponent = ElementType<{
  href?: string
  className?: string
  'aria-current'?: 'page'
  'aria-label'?: string
  children?: ReactNode
}>

export interface SidebarBrandProps {
  href: string
  name?: string
  linkAs?: LinkComponent
}

export function SidebarBrand({ href, name = 'Sargo Clip', linkAs: Link = 'a' }: SidebarBrandProps) {
  return (
    <Link href={href} className={s.brand}>
      <span className={s.logo} aria-hidden="true" />
      <span className={s.brandName}>{name}</span>
    </Link>
  )
}

export interface SidebarWorkspaceProps {
  name: string
  meta: string
  onSwitch?: () => void
  inviteHref?: string
  inviteLabel?: string
  linkAs?: LinkComponent
}

/** Carte de l'espace de travail + lien d'invitation. */
export function SidebarWorkspace({
  name,
  meta,
  onSwitch,
  inviteHref,
  inviteLabel = uiStrings.invite,
  linkAs: Link = 'a',
}: SidebarWorkspaceProps) {
  return (
    <div className={s.card}>
      <button type="button" className={cx(s.row, s.workspace)} onClick={onSwitch}>
        {/* Le nom accessible reprend le texte visible (WCAG 2.5.3) puis précise l'action. */}
        <span className={s.workspaceText}>
          <span className={s.workspaceName}>{name}</span>{' '}
          <span className={s.workspaceMeta}>{meta}</span>
        </span>
        <span className="sc-sr">{uiStrings.switchWorkspace}</span>
        <IconChevronDown style={{ color: 'var(--sc-color-text-muted)' }} />
      </button>
      {inviteHref && (
        <Link href={inviteHref} className={cx(s.row, s.invite)}>
          <IconUserPlus size={14} strokeWidth={1.9} />
          {inviteLabel}
        </Link>
      )}
    </div>
  )
}

export interface SidebarNavProps {
  label: string
  children: ReactNode
}

export function SidebarNav({ label, children }: SidebarNavProps) {
  return (
    <nav aria-label={label} className={s.nav}>
      {children}
    </nav>
  )
}

export interface SidebarItemProps {
  href: string
  icon?: ReactNode
  children: ReactNode
  current?: boolean
  /** Compteur (ex. notifications non lues). */
  count?: number
  /** `sm` : entrées des sections Espaces et Abonnements (13 px). */
  size?: 'md' | 'sm'
  linkAs?: LinkComponent
}

export function SidebarItem({
  href,
  icon,
  children,
  current,
  count,
  size = 'md',
  linkAs: Link = 'a',
}: SidebarItemProps) {
  return (
    <Link
      href={href}

      aria-current={current ? 'page' : undefined}
      className={cx(s.item, size === 'sm' && s.sm)}
    >
      {icon}
      <span className={s.itemLabel}>{children}</span>
      {count !== undefined && count > 0 && (
        <Badge variant="count">
          {count}
          <span className="sc-sr"> non lues</span>
        </Badge>
      )}
    </Link>
  )
}

export interface SidebarSectionProps {
  title: string
  /** Bouton « + » à droite du titre. */
  onAdd?: () => void
  addLabel?: string
  children: ReactNode
}

export function SidebarSection({ title, onAdd, addLabel, children }: SidebarSectionProps) {
  return (
    <section className={s.nav} aria-label={title}>
      <div className={s.sectionHead}>
        <h2 className={s.sectionTitle}>{title}</h2>
        {onAdd && (
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            aria-label={addLabel ?? uiStrings.addTo.replace('{title}', title)}
            className={s.sectionAction}
            onClick={onAdd}
          >
            <IconPlus size={14} strokeWidth={2} />
          </Button>
        )}
      </div>
      {children}
    </section>
  )
}

export function SidebarDivider() {
  return <hr className={s.divider} />
}
