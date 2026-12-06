import type { Catalog } from '../../types'

export default {
  trouveTitre: 'título',
  trouveTag: 'etiqueta',
  trouveChapitre: 'capítulo',
  trouveTranscription: 'transcrição',

  rechercher: 'Pesquisar',
  placeholder: 'Pesquisar vídeos, pastas e transcrições',
  effacer: 'Limpar',
  fermer: 'Fechar',
  filtreTout: 'Tudo',
  filtreVideos: 'Vídeos',
  filtreDossiers: 'Pastas',
  resultats: 'Resultados',
  videos: 'Vídeos',
  recentes: 'Recentes',
  dossiers: 'Pastas',
  dossierNbVideos: {
    one: 'Pasta · {count} vídeo',
    many: 'Pasta · {count} vídeos',
    other: 'Pasta · {count} vídeos',
  },
  aucunResultat: 'Nenhum resultado para “{query}”',
  aucunResultatAide:
    'A pesquisa abrange títulos, pastas, capítulos, #etiquetas e o texto falado nos vídeos.',

  naviguer: 'navegar',
  ouvrir: 'abrir',
  lireAuMoment: 'reproduzir no momento encontrado',
  fermerRaccourci: 'fechar',
} satisfies Catalog['recherche']
