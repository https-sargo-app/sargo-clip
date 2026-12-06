import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'pealkiri',
  trouveTag: 'silt',
  trouveChapitre: 'peatükk',
  trouveTranscription: 'transkriptsioon',

  // SearchDialog.tsx — dialog
  rechercher: 'Otsi',
  placeholder: 'Otsi videoid, kaustu ja transkriptsioone',
  effacer: 'Tühjenda',
  fermer: 'Sulge',
  filtreTout: 'Kõik',
  filtreVideos: 'Videod',
  filtreDossiers: 'Kaustad',
  resultats: 'Tulemused',
  videos: 'Videod',
  recentes: 'Hiljutised',
  dossiers: 'Kaustad',
  dossierNbVideos: { one: 'Kaust · {count} video', other: 'Kaust · {count} videot' },
  aucunResultat: 'Päringule „{query}“ pole tulemusi',
  aucunResultatAide:
    'Otsing hõlmab pealkirju, kaustu, peatükke, #silte ja videotes räägitud teksti.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'liigu',
  ouvrir: 'ava',
  lireAuMoment: 'esita leitud kohast',
  fermerRaccourci: 'sulge',
} satisfies Catalog['recherche']
