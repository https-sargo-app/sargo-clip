import { useEffect, useId, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '../cx'
import { IconClose } from '../icons'
import { Button } from './Button'
import { focusableIn, trapTab } from './focus'
import s from './Dialog.module.css'

export interface DialogProps {
  open: boolean
  onClose: () => void
  title: ReactNode
  description?: ReactNode
  /** Pictogramme au-dessus du titre (ex. corbeille pour une suppression). */
  icon?: ReactNode
  tone?: 'default' | 'danger'
  /** `alertdialog` pour une confirmation destructive. */
  role?: 'dialog' | 'alertdialog'
  children?: ReactNode
  /** Boutons d'action, alignés à droite. */
  footer?: ReactNode
  width?: number
  /** Élément à focaliser à l'ouverture (sinon le premier élément focalisable). */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Bouton de fermeture dans l'en-tête (Video.dc.html · « Partager la vidéo »), avec ce nom accessible. */
  closeLabel?: string
  /** Fermer en cliquant hors du dialogue (vrai par défaut). */
  closeOnScrimClick?: boolean
  className?: string
}

/** Dialogue modal : focus piégé, Échap pour fermer, focus rendu à l'élément d'origine. */
export function Dialog({
  open,
  onClose,
  title,
  description,
  icon,
  tone = 'default',
  role = 'dialog',
  children,
  footer,
  width = 440,
  initialFocusRef,
  closeOnScrimClick = true,
  closeLabel,
  className,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const descId = useId()
  const onCloseRef = useRef(onClose)
  useLayoutEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    const target = initialFocusRef?.current ?? focusableIn(panel)[0] ?? panel
    target?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current()
      } else {
        trapTab(e, panelRef.current)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previous && document.contains(previous)) previous.focus()
    }
  }, [open, initialFocusRef])

  if (!open) return null

  return createPortal(
    <div
      className={s.scrim}
      onMouseDown={(e) => {
        if (closeOnScrimClick && e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cx(s.dialog, className)}
        style={{ width }}
      >
        {icon && (
          <span className={cx(s.icon, tone === 'danger' && s.iconDanger)} aria-hidden="true">
            {icon}
          </span>
        )}
        <div className={s.head}>
          <div className={s.titleRow}>
            <h2 id={titleId} className={s.title}>
              {title}
            </h2>
            {closeLabel && (
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={closeLabel}
                onClick={onClose}
                className={s.close}
              >
                <IconClose />
              </Button>
            )}
          </div>
          {description && (
            <p id={descId} className={s.description}>
              {description}
            </p>
          )}
        </div>
        {children}
        {footer && <div className={s.footer}>{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
