import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'Titel',
  trouveTag: 'Tag',
  trouveChapitre: 'Kapitel',
  trouveTranscription: 'Transkript',

  // SearchDialog.tsx — dialog
  rechercher: 'Suchen',
  placeholder: 'Videos, Ordner und Transkripte durchsuchen',
  effacer: 'Löschen',
  fermer: 'Schließen',
  filtreTout: 'Alle',
  filtreVideos: 'Videos',
  filtreDossiers: 'Ordner',
  resultats: 'Ergebnisse',
  videos: 'Videos',
  recentes: 'Zuletzt',
  dossiers: 'Ordner',
  dossierNbVideos: { one: 'Ordner · {count} Video', other: 'Ordner · {count} Videos' },
  aucunResultat: 'Keine Ergebnisse für „{query}“',
  aucunResultatAide:
    'Durchsucht werden Titel, Ordner, Kapitel, #Tags und der gesprochene Text in den Videos.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigieren',
  ouvrir: 'öffnen',
  lireAuMoment: 'an der Fundstelle abspielen',
  fermerRaccourci: 'schließen',
} satisfies Catalog['recherche']
