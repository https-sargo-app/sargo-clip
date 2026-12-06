import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'naslov',
  trouveTag: 'oznaka',
  trouveChapitre: 'poglavje',
  trouveTranscription: 'prepis',

  // SearchDialog.tsx — dialog
  rechercher: 'Išči',
  placeholder: 'Iščite videe, mape in prepise',
  effacer: 'Počisti',
  fermer: 'Zapri',
  filtreTout: 'Vse',
  filtreVideos: 'Videi',
  filtreDossiers: 'Mape',
  resultats: 'Rezultati',
  videos: 'Videi',
  recentes: 'Nedavno',
  dossiers: 'Mape',
  dossierNbVideos: {
    one: 'Mapa · {count} video',
    two: 'Mapa · {count} videa',
    few: 'Mapa · {count} videi',
    other: 'Mapa · {count} videov',
  },
  aucunResultat: 'Ni rezultatov za „{query}“',
  aucunResultatAide:
    'Iskanje zajema naslove, mape, poglavja, #oznake in izgovorjene besede v videih.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'premikanje',
  ouvrir: 'odpri',
  lireAuMoment: 'predvajaj na najdenem mestu',
  fermerRaccourci: 'zapri',
} satisfies Catalog['recherche']
