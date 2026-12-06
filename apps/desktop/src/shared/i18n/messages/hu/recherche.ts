import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'cím',
  trouveTag: 'címke',
  trouveChapitre: 'fejezet',
  trouveTranscription: 'átirat',

  // SearchDialog.tsx — dialog
  rechercher: 'Keresés',
  placeholder: 'Videók, mappák és átiratok keresése',
  effacer: 'Törlés',
  fermer: 'Bezárás',
  filtreTout: 'Összes',
  filtreVideos: 'Videók',
  filtreDossiers: 'Mappák',
  resultats: 'Találatok',
  videos: 'Videók',
  recentes: 'Legutóbbiak',
  dossiers: 'Mappák',
  dossierNbVideos: { one: 'Mappa · {count} videó', other: 'Mappa · {count} videó' },
  aucunResultat: 'Nincs találat: „{query}”',
  aucunResultatAide:
    'A keresés kiterjed a címekre, mappákra, fejezetekre, #címkékre és a videókban elhangzott szövegre.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigálás',
  ouvrir: 'megnyitás',
  lireAuMoment: 'lejátszás a találatnál',
  fermerRaccourci: 'bezárás',
} satisfies Catalog['recherche']
