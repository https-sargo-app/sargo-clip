import { Catalogue } from '@sargo/ui/catalogue'
import { createHashRouter, Navigate, RouterProvider } from 'react-router-dom'
import { routes } from './routes'

// Routeur par hachage : l'application est chargée en file:// une fois packagée.
const router = createHashRouter([
  { path: '/', element: <Navigate to={routes.catalogue} replace /> },
  // Étape 0 : catalogue des composants. Les écrans (CAHIER_DES_CHARGES.md, §2) arrivent à l'étape 1.
  { path: routes.catalogue, element: <Catalogue /> },
  { path: '*', element: <Navigate to={routes.catalogue} replace /> },
])

export function App() {
  return <RouterProvider router={router} />
}
