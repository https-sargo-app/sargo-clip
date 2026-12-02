import { useId, useRef, type ReactNode } from 'react'
import { cx } from '../cx'
import { nextIndexFromKey } from './roving'
import s from './Tabs.module.css'

export interface TabItem<T extends string = string> {
  value: T
  label: ReactNode
  /** Compteur affiché dans une pastille à droite du libellé. */
  count?: number
}

export interface TabsProps<T extends string = string> {
  /** Nom accessible de la liste d'onglets. */
  label: string
  items: ReadonlyArray<TabItem<T>>
  value: T
  onChange: (value: T) => void
  /** Texte aligné à droite dans la barre (ex. « 6 vidéos »). */
  trailing?: ReactNode
  /** Contenu du panneau de l'onglet actif. */
  children?: ReactNode
  className?: string
  panelClassName?: string
}

/** Onglets WAI-ARIA (activation automatique, flèches, Début/Fin). */
export function Tabs<T extends string>({
  label,
  items,
  value,
  onChange,
  trailing,
  children,
  className,
  panelClassName,
}: TabsProps<T>) {
  const base = useId()
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const activeIndex = Math.max(
    0,
    items.findIndex((t) => t.value === value),
  )
  const tabId = (i: number) => `${base}-tab-${i}`
  const panelId = `${base}-panel`

  return (
    <>
      <div role="tablist" aria-label={label} className={cx(s.tabs, className)}>
        {items.map((item, i) => {
          const selected = i === activeIndex
          return (
            <button
              key={item.value}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              role="tab"
              id={tabId(i)}
              aria-selected={selected}
              aria-controls={children !== undefined ? panelId : undefined}
              tabIndex={selected ? 0 : -1}
              className={s.tab}
              onClick={() => onChange(item.value)}
              onKeyDown={(e) => {
                const next = nextIndexFromKey(e, i, items.length)
                if (next === null) return
                e.preventDefault()
                const target = items[next]
                if (!target) return
                onChange(target.value)
                refs.current[next]?.focus()
              }}
            >
              {item.label}
              {item.count !== undefined && <span className={s.count}>{item.count}</span>}
            </button>
          )
        })}
        {trailing !== undefined && <span className={cx(s.trailing, 'sc-num')}>{trailing}</span>}
      </div>
      {children !== undefined && (
        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={tabId(activeIndex)}
          tabIndex={0}
          className={panelClassName}
        >
          {children}
        </div>
      )}
    </>
  )
}
