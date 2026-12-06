import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { IconClose } from '../icons'
import { uiStrings } from '../strings'
import { Button } from './Button'

export interface CloseButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'children'
> {
  /** Nom accessible, repris en info-bulle. « Fermer » par défaut. */
  label?: string
}

/**
 * Bouton « × » des petits panneaux, éditeurs et dialogues : fantôme, 32 px, même rendu que la
 * croix des dialogues (`Dialog` avec `closeLabel`).
 */
export const CloseButton = forwardRef<HTMLButtonElement, CloseButtonProps>(function CloseButton(
  { label = uiStrings.close, title, ...rest },
  ref,
) {
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="sm"
      iconOnly
      aria-label={label}
      title={title ?? label}
      {...rest}
    >
      <IconClose size={16} />
    </Button>
  )
})
