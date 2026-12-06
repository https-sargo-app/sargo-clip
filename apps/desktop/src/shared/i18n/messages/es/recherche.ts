import type { Catalog } from '../../types'

export default {
  trouveTitre: 'título',
  trouveTag: 'etiqueta',
  trouveChapitre: 'capítulo',
  trouveTranscription: 'transcripción',

  rechercher: 'Buscar',
  placeholder: 'Buscar vídeos, carpetas y transcripciones',
  effacer: 'Borrar',
  fermer: 'Cerrar',
  filtreTout: 'Todo',
  filtreVideos: 'Vídeos',
  filtreDossiers: 'Carpetas',
  resultats: 'Resultados',
  videos: 'Vídeos',
  recentes: 'Recientes',
  dossiers: 'Carpetas',
  dossierNbVideos: {
    one: 'Carpeta · {count} vídeo',
    many: 'Carpeta · {count} vídeos',
    other: 'Carpeta · {count} vídeos',
  },
  aucunResultat: 'No hay resultados para «{query}»',
  aucunResultatAide:
    'La búsqueda abarca títulos, carpetas, capítulos, #etiquetas y el texto hablado en los vídeos.',

  naviguer: 'navegar',
  ouvrir: 'abrir',
  lireAuMoment: 'reproducir en ese momento',
  fermerRaccourci: 'cerrar',
} satisfies Catalog['recherche']
