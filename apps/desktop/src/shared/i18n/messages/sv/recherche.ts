import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'titel',
  trouveTag: 'tagg',
  trouveChapitre: 'kapitel',
  trouveTranscription: 'transkription',

  // SearchDialog.tsx — dialog
  rechercher: 'Sök',
  placeholder: 'Sök efter videor, mappar och transkriptioner',
  effacer: 'Rensa',
  fermer: 'Stäng',
  filtreTout: 'Alla',
  filtreVideos: 'Videor',
  filtreDossiers: 'Mappar',
  resultats: 'Resultat',
  videos: 'Videor',
  recentes: 'Senaste',
  dossiers: 'Mappar',
  dossierNbVideos: { one: 'Mapp · {count} video', other: 'Mapp · {count} videor' },
  aucunResultat: 'Inga resultat för ”{query}”',
  aucunResultatAide:
    'Sökningen omfattar titlar, mappar, kapitel, #taggar och det som sägs i videorna.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigera',
  ouvrir: 'öppna',
  lireAuMoment: 'spela upp vid träffen',
  fermerRaccourci: 'stäng',
} satisfies Catalog['recherche']
