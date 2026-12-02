import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Select } from '../index'

function Demo() {
  const [value, setValue] = useState<string | null>('b')
  return (
    <Select
      label="Micro"
      value={value}
      onChange={setValue}
      options={[
        { value: 'a', label: 'Micro intégré' },
        { value: 'b', label: 'Micro USB' },
        { value: 'none', label: 'Pas de micro' },
      ]}
    />
  )
}

describe('Select', () => {
  it('annonce libellé et valeur, s’ouvre sur l’option choisie', async () => {
    render(<Demo />)
    const trigger = screen.getByRole('button', { name: 'Micro Micro USB' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
    await userEvent.click(trigger)
    expect(screen.getByRole('listbox', { name: 'Micro' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Micro USB' })).toHaveFocus()
    expect(screen.getByRole('option', { name: 'Micro USB' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('se pilote au clavier et rend le focus', async () => {
    render(<Demo />)
    const trigger = screen.getByRole('button', { name: /^Micro/ })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveAccessibleName('Micro Pas de micro')
    expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await userEvent.keyboard('{Home}{Escape}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveAccessibleName('Micro Pas de micro')
  })
})
