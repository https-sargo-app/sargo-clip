import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'tytuł',
  trouveTag: 'tag',
  trouveChapitre: 'rozdział',
  trouveTranscription: 'transkrypcja',

  // SearchDialog.tsx — dialog
  rechercher: 'Szukaj',
  placeholder: 'Szukaj filmów, folderów i transkrypcji',
  effacer: 'Wyczyść',
  fermer: 'Zamknij',
  filtreTout: 'Wszystko',
  filtreVideos: 'Filmy',
  filtreDossiers: 'Foldery',
  resultats: 'Wyniki',
  videos: 'Filmy',
  recentes: 'Ostatnie',
  dossiers: 'Foldery',
  dossierNbVideos: {
    one: 'Folder · {count} film',
    few: 'Folder · {count} filmy',
    many: 'Folder · {count} filmów',
    other: 'Folder · {count} filmu',
  },
  aucunResultat: 'Brak wyników dla „{query}”',
  aucunResultatAide:
    'Wyszukiwanie obejmuje tytuły, foldery, rozdziały, #tagi i słowa wypowiadane w filmach.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'nawiguj',
  ouvrir: 'otwórz',
  lireAuMoment: 'odtwórz od znalezionego miejsca',
  fermerRaccourci: 'zamknij',
} satisfies Catalog['recherche']
