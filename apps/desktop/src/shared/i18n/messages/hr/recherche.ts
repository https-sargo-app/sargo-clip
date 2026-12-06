import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list)
  trouveTitre: 'naslov',
  trouveTag: 'oznaka',
  trouveChapitre: 'poglavlje',
  trouveTranscription: 'transkripcija',

  // SearchDialog.tsx — dialog
  rechercher: 'Pretraži',
  placeholder: 'Pretraži videozapise, mape i transkripcije',
  effacer: 'Očisti',
  fermer: 'Zatvori',
  filtreTout: 'Sve',
  filtreVideos: 'Videozapisi',
  filtreDossiers: 'Mape',
  resultats: 'Rezultati',
  videos: 'Videozapisi',
  recentes: 'Nedavno',
  dossiers: 'Mape',
  dossierNbVideos: {
    one: 'Mapa · {count} videozapis',
    few: 'Mapa · {count} videozapisa',
    other: 'Mapa · {count} videozapisa',
  },
  aucunResultat: 'Nema rezultata za „{query}“',
  aucunResultatAide:
    'Pretražuju se naslovi, mape, poglavlja, #oznake i izgovoreni tekst u videozapisima.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'kretanje',
  ouvrir: 'otvaranje',
  lireAuMoment: 'reprodukcija od pronađenog mjesta',
  fermerRaccourci: 'zatvaranje',
} satisfies Catalog['recherche']
