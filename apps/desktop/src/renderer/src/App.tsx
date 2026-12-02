import { Catalogue } from '@sargo/ui/catalogue'
import { useEffect } from 'react'
import {
  createHashRouter,
  Navigate,
  Outlet,
  RouterProvider,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { Toaster } from './components/toast'
import { routes } from './routes'
import { Accueil } from './screens/accueil/Accueil'
import { Archives } from './screens/archives/Archives'
import { Bibliotheque } from './screens/bibliotheque/Bibliotheque'
import { Espace } from './screens/espaces/Espace'
import { Espaces } from './screens/espaces/Espaces'
import { Historique } from './screens/historique/Historique'
import { Connexion } from './screens/connexion/Connexion'
import { Shell } from './screens/shell/Shell'
import { VideoPage } from './screens/video/Video'
import { useMe } from './session'
import { Bubble } from './screens/enregistreur/Bubble'
import { Capture } from './screens/enregistreur/Capture'
import { Controls } from './screens/enregistreur/Controls'
import { Countdown } from './screens/enregistreur/Countdown'
import { Ready } from './screens/enregistreur/Ready'
import { Lanceur } from './screens/lanceur/Lanceur'

/** Fenêtres sans cadre : fond transparent (seul leur contenu est visible). */
const TRANSPARENT_ROUTES = new Set<string>([
  routes.lanceur,
  routes.enregistreurCompteARebours,
  routes.enregistreurControles,
  routes.enregistreurBulle,
  routes.enregistreurPret,
])

function Root() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    const transparent = TRANSPARENT_ROUTES.has(pathname)
    document.documentElement.toggleAttribute('data-transparent', transparent)
  }, [pathname])
  // Le processus principal peut ouvrir une route (« Ouvrir la vidéo », barre des menus).
  useEffect(() => window.sargo?.onNavigate((route) => navigate(route)), [navigate])
  return (
    <>
      <Outlet />
      <Toaster />
    </>
  )
}

/** Écran 14 : redirige vers la bibliothèque une fois connecté. */
function ConnexionRoute() {
  const me = useMe()
  if (me) return <Navigate to={routes.bibliotheque} replace />
  return <Connexion />
}

// Routeur par hachage : l'application est chargée en file:// une fois packagée.
const router = createHashRouter([
  {
    element: <Root />,
    children: [
      { path: '/', element: <Navigate to={routes.bibliotheque} replace /> },
      { path: routes.catalogue, element: <Catalogue /> },
      { path: routes.connexion, element: <ConnexionRoute /> },
      {
        element: <Shell />,
        children: [
          { path: routes.bibliotheque, element: <Bibliotheque /> },
          { path: routes.accueil, element: <Accueil /> },
          { path: routes.historique, element: <Historique tab="hist" /> },
          { path: routes.plusTard, element: <Historique tab="later" /> },
          { path: routes.archives, element: <Archives tab="archive" /> },
          { path: routes.corbeille, element: <Archives tab="trash" /> },
          { path: routes.espaces, element: <Espaces /> },
          { path: '/espaces/:id', element: <Espace /> },
        ],
      },
      { path: '/video/:id', element: <VideoPage /> },
      { path: routes.lanceur, element: <Lanceur /> },
      { path: routes.enregistreurCompteARebours, element: <Countdown /> },
      { path: routes.enregistreurControles, element: <Controls /> },
      { path: routes.enregistreurBulle, element: <Bubble /> },
      { path: routes.enregistreurCapture, element: <Capture /> },
      { path: routes.enregistreurPret, element: <Ready /> },
      { path: '*', element: <Navigate to={routes.bibliotheque} replace /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
