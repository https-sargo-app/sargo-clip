import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'názov',
  trouveTag: 'štítok',
  trouveChapitre: 'kapitola',
  trouveTranscription: 'prepis',

  // SearchDialog.tsx — dialog
  rechercher: 'Hľadať',
  placeholder: 'Hľadať videá, priečinky a prepisy',
  effacer: 'Vymazať',
  fermer: 'Zavrieť',
  filtreTout: 'Všetko',
  filtreVideos: 'Videá',
  filtreDossiers: 'Priečinky',
  resultats: 'Výsledky',
  videos: 'Videá',
  recentes: 'Nedávne',
  dossiers: 'Priečinky',
  dossierNbVideos: {
    one: 'Priečinok · {count} video',
    few: 'Priečinok · {count} videá',
    many: 'Priečinok · {count} videa',
    other: 'Priečinok · {count} videí',
  },
  aucunResultat: 'Žiadne výsledky pre „{query}“',
  aucunResultatAide:
    'Hľadá sa v názvoch, priečinkoch, kapitolách, #štítkoch a v tom, čo vo videách zaznie.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'prechádzať',
  ouvrir: 'otvoriť',
  lireAuMoment: 'prehrať od nájdeného miesta',
  fermerRaccourci: 'zavrieť',
} satisfies Catalog['recherche']
