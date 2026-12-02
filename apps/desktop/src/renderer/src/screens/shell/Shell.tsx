import {
  Avatar,
  Field,
  IconBookmark,
  IconClock,
  IconHome,
  IconLibrary,
  IconSearch,
  Menu,
  MenuItem,
  Sidebar,
  SidebarBrand,
  SidebarDivider,
  SidebarItem,
  SidebarNav,
  SidebarSection,
  SidebarWorkspace,
} from '@sargo/ui'
import { useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../../api'
import { useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useMe, useWorkspace } from '../../session'
import s from './Shell.module.css'

const memberLabel = (n: number) => `${n} membre${n > 1 ? 's' : ''}`

/** Coquille des écrans de la fenêtre principale (écran 1 : barre latérale + en-tête). */
export function Shell() {
  const me = useMe()
  const workspace = useWorkspace()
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
  const spaces = useAsync(
    () => (workspace ? api('spaces.list', workspace.id) : Promise.resolve([])),
    [workspace?.id],
  )

  if (me === undefined) return <div className={s.loading}>Chargement…</div>
  // `key` : la redirection se rejoue si l'adresse change pendant qu'elle est en cours.
  if (me === null) return <Navigate key={pathname} to={routes.connexion} replace />

  const joined = (spaces.data ?? []).filter(
    (sp) => sp.membership === 'member' || sp.membership === 'manager',
  )
  const at = (route: string) => pathname === route

  return (
    <div className={s.layout}>
      <Sidebar className={s.sidebar}>
        <SidebarBrand href={`#${routes.accueil}`} />
        {workspace && (
          <SidebarWorkspace name={workspace.name} meta={memberLabel(workspace.memberCount)} />
        )}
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
        <SidebarDivider />
        <SidebarSection
          title="Espaces"
          addLabel="Nouvel espace"
          onAdd={() => navigate(`${routes.espaces}?nouveau=1`)}
        >
          <SidebarItem
            href={`#${routes.espaces}`}
            size="sm"
            icon={<IconSearch />}
            current={at(routes.espaces)}
          >
            Parcourir les espaces
          </SidebarItem>
          {joined.map((sp) => (
            <SidebarItem
              key={sp.id}
              href={`#${routes.espace(sp.id)}`}
              size="sm"
              current={at(routes.espace(sp.id))}
              icon={
                <Avatar
                  name={sp.name.replace(/^Tout /, '')}
                  shape="square"
                  size={20}
                  tone={sp.isDefault ? 'ink' : 'muted'}
                  decorative
                />
              }
            >
              {sp.name}
            </SidebarItem>
          ))}
        </SidebarSection>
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
          <Menu
            label="Mon compte"
            trigger={(props) => (
              <button
                type="button"
                className={s.avatarButton}
                aria-label={`Mon compte — ${me.user.name}`}
                {...props}
              >
                <Avatar name={me.user.name} initials={me.user.initials} tone="ink" decorative />
              </button>
            )}
          >
            <MenuItem onSelect={() => void api('auth.logout')}>Se déconnecter</MenuItem>
          </Menu>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
