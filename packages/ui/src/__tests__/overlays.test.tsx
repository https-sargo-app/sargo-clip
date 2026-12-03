import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Button, Dialog, Menu, MenuItem, MenuSeparator, Popover, usePopoverClose } from '../index'

function DialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Renommer</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Renommer la vidéo"
        description="Le titre est visible par les personnes qui ont le lien."
        footer={
          <>
            <Button onClick={() => setOpen(false)}>Annuler</Button>
            <Button variant="primary">Enregistrer</Button>
          </>
        }
      >
        <input aria-label="Titre" />
      </Dialog>
    </>
  )
}

describe('Dialog', () => {
  it('est modal, nommé, piège le focus et le rend à la fermeture', async () => {
    render(<DialogDemo />)
    const opener = screen.getByRole('button', { name: 'Renommer' })
    await userEvent.click(opener)

    const dialog = screen.getByRole('dialog', { name: 'Renommer la vidéo' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleDescription(
      'Le titre est visible par les personnes qui ont le lien.',
    )
    expect(screen.getByLabelText('Titre')).toHaveFocus()

    await userEvent.tab()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Enregistrer' })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByLabelText('Titre')).toHaveFocus()
    await userEvent.tab({ shift: true })
    expect(screen.getByRole('button', { name: 'Enregistrer' })).toHaveFocus()

    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(opener).toHaveFocus()
  })
})

function MenuDemo({ onRename }: { onRename: () => void }) {
  return (
    <Menu
      label="Actions"
      trigger={(props) => (
        <Button iconOnly aria-label="Actions" {...props}>
          …
        </Button>
      )}
    >
      <MenuItem onSelect={onRename}>Renommer</MenuItem>
      <MenuItem disabled>Dupliquer</MenuItem>
      <MenuSeparator />
      <MenuItem danger>Supprimer</MenuItem>
    </Menu>
  )
}

describe('Menu', () => {
  it('s’ouvre sur le premier élément et se parcourt au clavier', async () => {
    render(<MenuDemo onRename={() => undefined} />)
    const trigger = screen.getByRole('button', { name: 'Actions' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('menuitem', { name: 'Renommer' })).toHaveFocus()

    // « Dupliquer » est désactivé : la flèche passe directement à « Supprimer ».
    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Supprimer' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Renommer' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('menuitem', { name: 'Supprimer' })).toHaveFocus()

    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('s’ouvre avec Flèche haut sur le dernier élément', async () => {
    render(<MenuDemo onRename={() => undefined} />)
    screen.getByRole('button', { name: 'Actions' }).focus()
    await userEvent.keyboard('{ArrowUp}')
    expect(screen.getByRole('menuitem', { name: 'Supprimer' })).toHaveFocus()
  })

  it('exécute l’action, se ferme et rend le focus', async () => {
    const onRename = vi.fn()
    render(<MenuDemo onRename={onRename} />)
    const trigger = screen.getByRole('button', { name: 'Actions' })
    await userEvent.click(trigger)
    await userEvent.keyboard('{Enter}')
    expect(onRename).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})

describe('Popover', () => {
  it('s’ouvre, place le focus dedans et se ferme au clic extérieur ou avec Échap', async () => {
    render(
      <div>
        <p>Dehors</p>
        <Popover
          label="Partager dans un espace"
          title="Partager dans un espace"
          trigger={(props) => <Button {...props}>Non partagée</Button>}
        >
          <input aria-label="Rechercher un espace" />
        </Popover>
      </div>,
    )
    const trigger = screen.getByRole('button', { name: 'Non partagée' })
    await userEvent.click(trigger)
    expect(screen.getByRole('dialog', { name: 'Partager dans un espace' })).toBeInTheDocument()
    expect(screen.getByLabelText('Rechercher un espace')).toHaveFocus()

    await userEvent.click(screen.getByText('Dehors'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})

function CloseButton() {
  const close = usePopoverClose()
  return <Button onClick={close}>Partager</Button>
}

describe('usePopoverClose', () => {
  it('ferme le popover depuis l’intérieur et rend le focus au déclencheur', async () => {
    render(
      <Popover label="Partage" trigger={(props) => <Button {...props}>Ouvrir</Button>}>
        <CloseButton />
      </Popover>,
    )
    const trigger = screen.getByRole('button', { name: 'Ouvrir' })
    await userEvent.click(trigger)
    await userEvent.click(screen.getByRole('button', { name: 'Partager' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
