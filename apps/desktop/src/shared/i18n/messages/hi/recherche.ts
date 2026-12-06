import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'शीर्षक',
  trouveTag: 'टैग',
  trouveChapitre: 'चैप्टर',
  trouveTranscription: 'ट्रांसक्रिप्ट',

  // SearchDialog.tsx — dialog
  rechercher: 'खोजें',
  placeholder: 'वीडियो, फ़ोल्डर और ट्रांसक्रिप्ट खोजें',
  effacer: 'साफ़ करें',
  fermer: 'बंद करें',
  filtreTout: 'सभी',
  filtreVideos: 'वीडियो',
  filtreDossiers: 'फ़ोल्डर',
  resultats: 'परिणाम',
  videos: 'वीडियो',
  recentes: 'हाल के',
  dossiers: 'फ़ोल्डर',
  dossierNbVideos: { one: 'फ़ोल्डर · {count} वीडियो', other: 'फ़ोल्डर · {count} वीडियो' },
  aucunResultat: '“{query}” के लिए कोई परिणाम नहीं',
  aucunResultatAide: 'खोज में शीर्षक, फ़ोल्डर, चैप्टर, #टैग और वीडियो में बोले गए शब्द शामिल हैं।',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'नेविगेट करें',
  ouvrir: 'खोलें',
  lireAuMoment: 'मिली जगह से चलाएँ',
  fermerRaccourci: 'बंद करें',
} satisfies Catalog['recherche']
