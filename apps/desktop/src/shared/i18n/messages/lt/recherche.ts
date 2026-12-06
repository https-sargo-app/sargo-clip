import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list)
  trouveTitre: 'pavadinimas',
  trouveTag: 'žyma',
  trouveChapitre: 'skyrius',
  trouveTranscription: 'transkripcija',

  // SearchDialog.tsx — dialog
  rechercher: 'Ieškoti',
  placeholder: 'Ieškoti vaizdo įrašų, aplankų ir transkripcijų',
  effacer: 'Išvalyti',
  fermer: 'Uždaryti',
  filtreTout: 'Visi',
  filtreVideos: 'Vaizdo įrašai',
  filtreDossiers: 'Aplankai',
  resultats: 'Rezultatai',
  videos: 'Vaizdo įrašai',
  recentes: 'Naujausi',
  dossiers: 'Aplankai',
  dossierNbVideos: {
    one: 'Aplankas · {count} vaizdo įrašas',
    few: 'Aplankas · {count} vaizdo įrašai',
    many: 'Aplankas · {count} vaizdo įrašo',
    other: 'Aplankas · {count} vaizdo įrašų',
  },
  aucunResultat: 'Pagal „{query}“ nieko nerasta',
  aucunResultatAide:
    'Ieškoma pavadinimuose, aplankuose, skyriuose, #žymose ir vaizdo įrašuose ištartame tekste.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'naršyti',
  ouvrir: 'atidaryti',
  lireAuMoment: 'leisti nuo rastos vietos',
  fermerRaccourci: 'uždaryti',
} satisfies Catalog['recherche']
