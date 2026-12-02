import {
  Field,
  IconBookmark,
  IconClock,
  IconHome,
  IconLibrary,
  IconSearch,
  Sidebar,
  SidebarBrand,
  SidebarItem,
  SidebarNav,
} from '@sargo/ui'
import { useState } from 'react'
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { routes } from '../../routes'
import s from './Shell.module.css'

/** Coquille des écrans de la fenêtre principale (écran 1 : barre latérale + en-tête). */
export function Shell() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const urlQuery = params.get('q') ?? ''
  const [query, setQuery] = useState(urlQuery)
  // Le champ suit l'adresse (recherche lancée ailleurs, retour en arrière).
  const [shownQuery, setShownQuery] = useState(urlQuery)
  if (urlQuery !== shownQuery) {
    setShownQuery(urlQuery)
    setQuery(urlQuery)
  }
  const at = (route: string) => pathname === route

  return (
    <div className={s.layout}>
      <Sidebar className={s.sidebar}>
        <SidebarBrand href={`#${routes.accueil}`} />
        <SidebarNav label="Navigation principale">
          <SidebarItem
            href={`#${routes.accueil}`}
            icon={<IconHome size={18} />}
            current={at(routes.accueil)}
          >
            Accueil
          </SidebarItem>
          <SidebarItem
            href={`#${routes.bibliotheque}`}
            icon={<IconLibrary size={18} />}
            current={at(routes.bibliotheque) || at(routes.archives) || at(routes.corbeille)}
          >
            Ma bibliothèque
          </SidebarItem>
          <SidebarItem
            href={`#${routes.plusTard}`}
            icon={<IconBookmark size={18} />}
            current={at(routes.plusTard)}
          >
            À regarder plus tard
          </SidebarItem>
          <SidebarItem
            href={`#${routes.historique}`}
            icon={<IconClock size={18} />}
            current={at(routes.historique)}
          >
            Historique
          </SidebarItem>
        </SidebarNav>
      </Sidebar>

      <button
        type="button"
        className={s.fab}
        onClick={() => void window.sargo.window.openLauncher()}
      >
        <span className={s.fabDot} aria-hidden="true" />
        Enregistrer une vidéo
      </button>

      <div className={s.main}>
        <header className={s.header}>
          <form
            className={s.search}
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              const q = query.trim()
              navigate(
                q ? `${routes.bibliotheque}?q=${encodeURIComponent(q)}` : routes.bibliotheque,
              )
            }}
          >
            <Field
              label="Rechercher"
              hideLabel
              variant="muted"
              shape="pill"
              icon={<IconSearch />}
              placeholder="Rechercher des vidéos"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
