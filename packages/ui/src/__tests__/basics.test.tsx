import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Avatar, Button, Chip, CloseButton, Field, initialsOf, Kbd, Switch } from '../index'

describe('Button', () => {
  it('est un vrai <button type="button"> par défaut', () => {
    render(<Button>Nouvelle vidéo</Button>)
    expect(screen.getByRole('button', { name: 'Nouvelle vidéo' })).toHaveAttribute('type', 'button')
  })

  it('porte le nom accessible d’un bouton icône', () => {
    render(
      <Button iconOnly aria-label="Fermer">
        <svg />
      </Button>,
    )
    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument()
  })
})

describe('CloseButton', () => {
  it('est un bouton × nommé « Fermer » par défaut, avec info-bulle', async () => {
    const onClick = vi.fn()
    render(<CloseButton onClick={onClick} />)
    const btn = screen.getByRole('button', { name: 'Fermer' })
    expect(btn).toHaveAttribute('type', 'button')
    expect(btn).toHaveAttribute('title', 'Fermer')
    await userEvent.click(btn)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('prend un nom plus précis', () => {
    render(<CloseButton label="Fermer la recherche" />)
    expect(screen.getByRole('button', { name: 'Fermer la recherche' })).toBeInTheDocument()
  })
})

describe('Field', () => {
  it('associe le libellé, l’aide et l’erreur au champ', () => {
    render(<Field label="E-mail" hint="Adresse professionnelle" error="Adresse invalide" />)
    const input = screen.getByLabelText('E-mail')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Adresse professionnelle Adresse invalide')
    expect(screen.getByRole('alert')).toHaveTextContent('Adresse invalide')
  })

  it('garde un libellé pour les lecteurs d’écran quand il est masqué', () => {
    render(<Field label="Rechercher" hideLabel placeholder="Rechercher…" />)
    expect(screen.getByLabelText('Rechercher')).toBeInTheDocument()
  })
})

describe('Switch', () => {
  it('bascule et expose son état', async () => {
    function Demo() {
      const [on, setOn] = useState(false)
      return <Switch label="Couper les silences" checked={on} onCheckedChange={setOn} />
    }
    render(<Demo />)
    const sw = screen.getByRole('switch', { name: 'Couper les silences' })
    expect(sw).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(sw)
    expect(sw).toHaveAttribute('aria-checked', 'true')
    sw.focus()
    await userEvent.keyboard(' ')
    expect(sw).toHaveAttribute('aria-checked', 'false')
  })
})

describe('Chip', () => {
  it('expose aria-pressed pour un filtre', async () => {
    const onClick = vi.fn()
    render(
      <Chip pressed onClick={onClick}>
        Toutes
      </Chip>,
    )
    const chip = screen.getByRole('button', { name: 'Toutes', pressed: true })
    await userEvent.click(chip)
    expect(onClick).toHaveBeenCalledOnce()
  })
})

describe('Avatar', () => {
  it('calcule les initiales', () => {
    expect(initialsOf('Alex Exemple')).toBe('AE')
    expect(initialsOf('jean-marc durand', 3)).toBe('JMD')
    expect(initialsOf('Équipe test', 1)).toBe('É')
  })

  it('a un nom accessible, sauf s’il est décoratif', () => {
    const { rerender } = render(<Avatar name="Alex Exemple" />)
    expect(screen.getByRole('img', { name: 'Alex Exemple' })).toHaveTextContent('AE')
    rerender(<Avatar name="Alex Exemple" decorative />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})

describe('Kbd', () => {
  it('nomme les symboles de touches pour les lecteurs d’écran', () => {
    render(<Kbd>⌥</Kbd>)
    expect(screen.getByText('⌥').closest('kbd')).toHaveTextContent('⌥ (Option)')
  })
})
