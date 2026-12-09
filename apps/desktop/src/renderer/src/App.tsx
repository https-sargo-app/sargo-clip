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
import { GlobalSearch } from './components/SearchDialog'
import { Toaster } from './components/toast'
import { routes } from './routes'
import { Accueil } from './screens/accueil/Accueil'
import { Activation } from './screens/activation/Activation'
import { Archives } from './screens/archives/Archives'
import { Bibliotheque } from './screens/bibliotheque/Bibliotheque'
import { Historique } from './screens/historique/Historique'
import { Reglages } from './screens/reglages/Reglages'
import { CaptureEditor } from './screens/capture/CaptureEditor'
import { Zone } from './screens/capture/Zone'
import { Shell } from './screens/shell/Shell'
import { VideoPage } from './screens/video/Video'
import { Montage } from './screens/editeur/Montage'
import { SousTitres } from './screens/editeur/SousTitres'
import { Bubble } from './screens/enregistreur/Bubble'
import { Capture } from './screens/enregistreur/Capture'
import { Controls } from './screens/enregistreur/Controls'
import { Countdown } from './screens/enregistreur/Countdown'
import { Ready } from './screens/enregistreur/Ready'
import { Lanceur } from './screens/lanceur/Lanceur'
import { Notes } from './screens/enregistreur/Notes'
import { RecordZone, ZoneFrame } from './screens/enregistreur/RecordZone'
import { Trim } from './screens/enregistreur/Trim'
import { DrawLayer, DrawTools } from './screens/enregistreur/Draw'
import { BlurFrame, BlurPick } from './screens/enregistreur/Blur'
import { StudioBackdrop, WindowMark, WindowPick } from './screens/enregistreur/Studio'
import { CameraStage } from './screens/enregistreur/CameraStage'

/** Fenêtres sans cadre : fond transparent (seul leur contenu est visible). */
const TRANSPARENT_ROUTES = new Set<string>([
  routes.lanceur,
  routes.enregistreurCompteARebours,
  routes.enregistreurControles,
  routes.enregistreurBulle,
  routes.enregistreurPret,
  routes.captureZone,
  routes.enregistreurZone,
  routes.enregistreurCadre,
  // Choix et repère de la fenêtre, aperçu Caméra seule : l'écran reste visible autour.
  routes.enregistreurFenetres,
  routes.enregistreurFenetreChoisie,
  routes.enregistreurCamera,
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
  // Recherche ⌘K : fenêtre principale seulement (pas le lanceur ni les fenêtres d'enregistrement).
  const mainWindow =
    !TRANSPARENT_ROUTES.has(pathname) &&
    !pathname.startsWith('/enregistreur') &&
    pathname !== routes.catalogue
  return (
    <>
      <Outlet />
      {mainWindow && <GlobalSearch />}
      <Toaster />
    </>
  )
}

// Routeur par hachage : l'application est chargée en file:// une fois packagée.
const router = createHashRouter([
  {
    element: <Root />,
    children: [
      { path: '/', element: <Navigate to={routes.bibliotheque} replace /> },
      { path: routes.catalogue, element: <Catalogue /> },
      {
        element: <Shell />,
        children: [
          { path: routes.bibliotheque, element: <Bibliotheque /> },
          { path: routes.accueil, element: <Accueil /> },
          { path: routes.historique, element: <Historique tab="hist" /> },
          { path: routes.plusTard, element: <Historique tab="later" /> },
          { path: routes.archives, element: <Archives tab="archive" /> },
          { path: routes.corbeille, element: <Archives tab="trash" /> },
          { path: routes.reglages, element: <Reglages /> },
        ],
      },
      { path: routes.activation, element: <Activation /> },
      { path: '/video/:id', element: <VideoPage /> },
      { path: '/video/:id/sous-titres', element: <SousTitres /> },
      { path: '/video/:id/montage', element: <Montage /> },
      { path: '/capture/:id', element: <CaptureEditor /> },
      { path: routes.captureZone, element: <Zone /> },
      { path: routes.lanceur, element: <Lanceur /> },
      { path: routes.enregistreurCompteARebours, element: <Countdown /> },
      { path: routes.enregistreurControles, element: <Controls /> },
      { path: routes.enregistreurBulle, element: <Bubble /> },
      { path: routes.enregistreurCapture, element: <Capture /> },
      { path: routes.enregistreurPret, element: <Ready /> },
      { path: routes.enregistreurZone, element: <RecordZone /> },
      { path: routes.enregistreurCadre, element: <ZoneFrame /> },
      { path: routes.enregistreurNotes, element: <Notes /> },
      { path: routes.enregistreurRogner, element: <Trim /> },
      { path: routes.enregistreurDessin, element: <DrawLayer /> },
      { path: routes.enregistreurOutils, element: <DrawTools /> },
      { path: routes.enregistreurFlou, element: <BlurPick /> },
      { path: routes.enregistreurZonesFloutees, element: <BlurFrame /> },
      { path: routes.enregistreurFond, element: <StudioBackdrop /> },
      { path: routes.enregistreurFenetres, element: <WindowPick /> },
      { path: routes.enregistreurFenetreChoisie, element: <WindowMark /> },
      { path: routes.enregistreurCamera, element: <CameraStage /> },
      { path: '*', element: <Navigate to={routes.bibliotheque} replace /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
