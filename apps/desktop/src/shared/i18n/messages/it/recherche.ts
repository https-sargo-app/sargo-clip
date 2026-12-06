import type { Catalog } from '../../types'

export default {
  trouveTitre: 'titolo',
  trouveTag: 'tag',
  trouveChapitre: 'capitolo',
  trouveTranscription: 'trascrizione',

  rechercher: 'Cerca',
  placeholder: 'Cerca video, cartelle e trascrizioni',
  effacer: 'Cancella',
  fermer: 'Chiudi',
  filtreTout: 'Tutto',
  filtreVideos: 'Video',
  filtreDossiers: 'Cartelle',
  resultats: 'Risultati',
  videos: 'Video',
  recentes: 'Recenti',
  dossiers: 'Cartelle',
  dossierNbVideos: {
    one: 'Cartella · {count} video',
    many: 'Cartella · {count} video',
    other: 'Cartella · {count} video',
  },
  aucunResultat: 'Nessun risultato per «{query}»',
  aucunResultatAide: 'La ricerca riguarda titoli, cartelle, capitoli, #tag e il parlato dei video.',

  naviguer: 'naviga',
  ouvrir: 'apri',
  lireAuMoment: 'riproduci dal punto trovato',
  fermerRaccourci: 'chiudi',
} satisfies Catalog['recherche']
