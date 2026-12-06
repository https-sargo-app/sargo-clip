import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'titlu',
  trouveTag: 'etichetă',
  trouveChapitre: 'capitol',
  trouveTranscription: 'transcriere',

  // SearchDialog.tsx — dialog
  rechercher: 'Caută',
  placeholder: 'Căutați videoclipuri, dosare și transcrieri',
  effacer: 'Golește',
  fermer: 'Închide',
  filtreTout: 'Tot',
  filtreVideos: 'Videoclipuri',
  filtreDossiers: 'Dosare',
  resultats: 'Rezultate',
  videos: 'Videoclipuri',
  recentes: 'Recente',
  dossiers: 'Dosare',
  dossierNbVideos: {
    one: 'Dosar · {count} videoclip',
    few: 'Dosar · {count} videoclipuri',
    other: 'Dosar · {count} de videoclipuri',
  },
  aucunResultat: 'Niciun rezultat pentru „{query}”',
  aucunResultatAide:
    'Căutarea acoperă titlurile, dosarele, capitolele, #etichetele și cuvintele rostite în videoclipuri.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navighează',
  ouvrir: 'deschide',
  lireAuMoment: 'redă de la potrivire',
  fermerRaccourci: 'închide',
} satisfies Catalog['recherche']
