import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Seg, Tabs } from '../index'

function TabsDemo() {
  const [value, setValue] = useState<'a' | 'b' | 'c'>('a')
  return (
    <Tabs
      label="Contenus"
      value={value}
      onChange={setValue}
      items={[
        { value: 'a', label: 'Vidéos' },
        { value: 'b', label: 'Captures', count: 2 },
        { value: 'c', label: 'Archives' },
      ]}
    >
      Panneau {value}
    </Tabs>
  )
}

describe('Tabs', () => {
  it('suit le motif WAI-ARIA (tablist, tabpanel, tabindex itinérant)', () => {
    render(<TabsDemo />)
    const tabs = screen.getAllByRole('tab')
    expect(screen.getByRole('tablist', { name: 'Contenus' })).toBeInTheDocument()
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveAttribute('tabindex', '0')
    expect(tabs[1]).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Vidéos')
  })

  it('change d’onglet avec les flèches, Début et Fin', async () => {
    render(<TabsDemo />)
    screen.getByRole('tab', { name: 'Vidéos' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: /Captures/ })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panneau b')
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Archives' })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Vidéos' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}{Home}')
    expect(screen.getByRole('tab', { name: 'Vidéos' })).toHaveAttribute('aria-selected', 'true')
  })
})

describe('Seg', () => {
  it('est un groupe radio navigable qui saute les options désactivées', async () => {
    function Demo() {
      const [v, setV] = useState<'720' | '1080' | '4k'>('720')
      return (
        <Seg
          label="Qualité"
          value={v}
          onChange={setV}
          options={[
            { value: '720', label: '720p' },
            { value: '1080', label: '1080p', disabled: true },
            { value: '4k', label: '4K' },
          ]}
        />
      )
    }
    render(<Demo />)
    expect(screen.getByRole('radiogroup', { name: 'Qualité' })).toBeInTheDocument()
    screen.getByRole('radio', { name: '720p' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    const fourK = screen.getByRole('radio', { name: '4K' })
    expect(fourK).toHaveFocus()
    expect(fourK).toHaveAttribute('aria-checked', 'true')
  })
})
