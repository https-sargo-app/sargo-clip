import { Catalogue } from '@sargo/ui/catalogue'
import { useEffect } from 'react'
import { createHashRouter, Navigate, RouterProvider, useLocation, Outlet } from 'react-router-dom'
import { routes } from './routes'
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

function Shell() {
  const { pathname } = useLocation()
  useEffect(() => {
    const transparent = TRANSPARENT_ROUTES.has(pathname)
    document.documentElement.toggleAttribute('data-transparent', transparent)
  }, [pathname])
  return <Outlet />
}

// Routeur par hachage : l'application est chargée en file:// une fois packagée.
const router = createHashRouter([
  {
    element: <Shell />,
    children: [
      { path: '/', element: <Navigate to={routes.catalogue} replace /> },
      // Étape 0 : catalogue des composants. La bibliothèque (écran 1) arrive à l'étape 2.
      { path: routes.catalogue, element: <Catalogue /> },
      { path: routes.lanceur, element: <Lanceur /> },
      { path: routes.enregistreurCompteARebours, element: <Countdown /> },
      { path: routes.enregistreurControles, element: <Controls /> },
      { path: routes.enregistreurBulle, element: <Bubble /> },
      { path: routes.enregistreurCapture, element: <Capture /> },
      { path: routes.enregistreurPret, element: <Ready /> },
      { path: '*', element: <Navigate to={routes.catalogue} replace /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
