import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'název',
  trouveTag: 'štítek',
  trouveChapitre: 'kapitola',
  trouveTranscription: 'přepis',

  // SearchDialog.tsx — dialog
  rechercher: 'Hledat',
  placeholder: 'Hledat videa, složky a přepisy',
  effacer: 'Vymazat',
  fermer: 'Zavřít',
  filtreTout: 'Vše',
  filtreVideos: 'Videa',
  filtreDossiers: 'Složky',
  resultats: 'Výsledky',
  videos: 'Videa',
  recentes: 'Nedávné',
  dossiers: 'Složky',
  dossierNbVideos: {
    one: 'Složka · {count} video',
    few: 'Složka · {count} videa',
    many: 'Složka · {count} videa',
    other: 'Složka · {count} videí',
  },
  aucunResultat: 'Žádné výsledky pro „{query}“',
  aucunResultatAide:
    'Hledá se v názvech, složkách, kapitolách, #štítcích a v tom, co ve videích zazní.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'procházet',
  ouvrir: 'otevřít',
  lireAuMoment: 'přehrát od nalezeného místa',
  fermerRaccourci: 'zavřít',
} satisfies Catalog['recherche']
