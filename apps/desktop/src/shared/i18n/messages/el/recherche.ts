import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'τίτλος',
  trouveTag: 'ετικέτα',
  trouveChapitre: 'κεφάλαιο',
  trouveTranscription: 'μεταγραφή',

  // SearchDialog.tsx — dialog
  rechercher: 'Αναζήτηση',
  placeholder: 'Αναζήτηση βίντεο, φακέλων και μεταγραφών',
  effacer: 'Απαλοιφή',
  fermer: 'Κλείσιμο',
  filtreTout: 'Όλα',
  filtreVideos: 'Βίντεο',
  filtreDossiers: 'Φάκελοι',
  resultats: 'Αποτελέσματα',
  videos: 'Βίντεο',
  recentes: 'Πρόσφατα',
  dossiers: 'Φάκελοι',
  dossierNbVideos: { one: 'Φάκελος · {count} βίντεο', other: 'Φάκελος · {count} βίντεο' },
  aucunResultat: 'Κανένα αποτέλεσμα για «{query}»',
  aucunResultatAide:
    'Η αναζήτηση καλύπτει τίτλους, φακέλους, κεφάλαια, #ετικέτες και ό,τι λέγεται στα βίντεο.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'πλοήγηση',
  ouvrir: 'άνοιγμα',
  lireAuMoment: 'αναπαραγωγή από το σημείο',
  fermerRaccourci: 'κλείσιμο',
} satisfies Catalog['recherche']
