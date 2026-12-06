import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Navegación principal',
  accueil: 'Inicio',
  maBibliotheque: 'Mi biblioteca',
  aRegarderPlusTard: 'Ver más tarde',
  historique: 'Historial',
  reglages: 'Ajustes',
  miseAJourPrete: 'Actualización lista',
  version: 'Versión {version}',
  redemarrer: 'Reiniciar',
  enregistrerVideo: 'Grabar un vídeo',
  rechercher: 'Buscar vídeos, carpetas y transcripciones',
  aLInstant: 'ahora mismo',
  erreurAutorisations:
    'Sargo Clip no tiene acceso a la pantalla, la cámara o el micrófono. Revisa los permisos.',
  erreurIntrouvable: 'No se encuentra la cámara o el micrófono elegido. Elige otro.',
  erreurOccupe: 'Otra aplicación ya está usando la cámara o el micrófono.',
  erreurDemarrage: 'No se ha podido iniciar la grabación.',
  erreurInconnue: 'Se ha producido un error. Vuelve a intentarlo en un momento.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
