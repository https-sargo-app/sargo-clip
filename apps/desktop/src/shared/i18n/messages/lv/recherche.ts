import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'nosaukums',
  trouveTag: 'birka',
  trouveChapitre: 'nodaļa',
  trouveTranscription: 'transkripcija',

  // SearchDialog.tsx — dialog
  rechercher: 'Meklēt',
  placeholder: 'Meklēt video, mapes un transkripcijas',
  effacer: 'Notīrīt',
  fermer: 'Aizvērt',
  filtreTout: 'Visi',
  filtreVideos: 'Video',
  filtreDossiers: 'Mapes',
  resultats: 'Rezultāti',
  videos: 'Video',
  recentes: 'Nesenie',
  dossiers: 'Mapes',
  dossierNbVideos: {
    zero: 'Mape · {count} video',
    one: 'Mape · {count} video',
    other: 'Mape · {count} video',
  },
  aucunResultat: 'Nav rezultātu vaicājumam „{query}”',
  aucunResultatAide:
    'Meklēšana aptver nosaukumus, mapes, nodaļas, #birkas un video izrunāto tekstu.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'pārvietoties',
  ouvrir: 'atvērt',
  lireAuMoment: 'atskaņot atrasto vietu',
  fermerRaccourci: 'aizvērt',
} satisfies Catalog['recherche']
