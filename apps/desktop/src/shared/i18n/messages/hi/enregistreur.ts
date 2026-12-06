import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'रद्द करें',
  termine: 'हो गया',
  fermer: 'बंद करें',
  camera: 'कैमरा',
  apercuCamera: 'कैमरा प्रीव्यू',
  niveauMicro: 'माइक का स्तर',
  notesOrateur: 'स्पीकर नोट्स',
  couleurLibre: 'कस्टम रंग',
  aucuneCamera: 'कोई कैमरा नहीं मिला',
  pourcentage: '{value}%',
  secondes: '{seconds} से॰',

  // Blur.tsx
  flouTitre: 'ब्लर करने के क्षेत्र',
  flouChoisirZones: 'ब्लर करने के क्षेत्र चुनें',
  zoneFloutee: 'ब्लर किया गया क्षेत्र',
  retirerZoneFloutee: 'ब्लर किया गया क्षेत्र {number} हटाएँ',
  flouMaximum: { one: 'अधिकतम {count} क्षेत्र', other: 'अधिकतम {count} क्षेत्र' },
  flouConsigne: 'ब्लर करने के क्षेत्र चुनने के लिए खींचें',
  toutEffacer: 'सब मिटाएँ',

  // Bubble.tsx
  bulleTitre: 'कैमरा बबल',
  afficherCamera: 'कैमरा दिखाएँ',
  tailleEtFormeBulle: 'बबल का साइज़ और आकार',
  tailleBulle: 'बबल का साइज़',
  reglagesCamera: 'कैमरा सेटिंग्स',
  fermerPanneauCamera: 'कैमरा पैनल बंद करें',
  forme: 'आकार',
  filtre: 'फ़िल्टर',
  arrierePlan: 'बैकग्राउंड',
  aucunArrierePlan: 'कोई बैकग्राउंड नहीं',
  flouLeger: 'हल्का ब्लर',
  flouFort: 'तेज़ ब्लर',
  fondGrisClair: 'हल्का स्लेटी बैकग्राउंड',
  fondGris: 'स्लेटी बैकग्राउंड',
  fondNoir: 'काला बैकग्राउंड',
  imageArrierePlan: 'बैकग्राउंड इमेज…',
  preparationDetourage: 'बैकग्राउंड हटाने की तैयारी हो रही है…',
  arrierePlansIndisponibles: 'इस कंप्यूटर पर बैकग्राउंड उपलब्ध नहीं हैं (ग्राफ़िक्स एक्सेलेरेशन ज़रूरी है)।',
  effetMiroir: 'मिरर इफ़ेक्ट',

  // CameraStage.tsx
  cameraSeule: 'सिर्फ़ कैमरा',
  imageCamera: 'कैमरा इमेज',
  quitterPleinEcran: 'फ़ुल स्क्रीन से बाहर निकलें',
  pleinEcran: 'फ़ुल स्क्रीन',

  // Controls.tsx
  controlesEnregistrement: 'रिकॉर्डिंग कंट्रोल',
  arreterEtTerminer: 'रोकें और पूरा करें',
  reprendre: 'फिर से शुरू करें',
  pause: 'रोकें',
  revenirEtRogner: 'पीछे जाएँ और ट्रिम करें',
  dureeEnregistree: 'रिकॉर्ड की गई अवधि',
  microMuetDetail: 'कोई आवाज़ नहीं आ रही: जाँचें कि माइक म्यूट या डिस्कनेक्ट तो नहीं है।',
  microMuet: 'माइक म्यूट है?',
  ajouterRepere: 'मार्कर जोड़ें',
  ajouterRepereRaccourci: 'मार्कर जोड़ें ({keys})',
  repereAjoute: 'मार्कर {number} जोड़ा गया',
  dessinerEcran: 'स्क्रीन पर ड्रॉ करें',
  recommencer: 'शुरू से करें',
  annulerEtSupprimer: 'रद्द करें और हटाएँ',

  // Draw.tsx
  dessinEcran: 'स्क्रीन पर ड्रॉइंग',
  outilsDessin: 'ड्रॉइंग टूल',

  // Notes.tsx
  notes: 'नोट्स',
  terminer: 'हो गया',
  modifier: 'संपादित करें',
  fermerNotes: 'नोट्स बंद करें',
  texteNotes: 'नोट्स का टेक्स्ट',
  notesExemple: '# परिचय\nअपने नोट्स यहाँ लिखें। # से शुरू होने वाली लाइन शीर्षक बन जाती है।',
  aucuneNote: 'कोई नोट नहीं। लिखने के लिए “संपादित करें” चुनें।',
  pauseDefilement: 'स्क्रॉलिंग रोकें',
  lancerDefilement: 'स्क्रॉलिंग शुरू करें',
  vitesse: 'गति',
  vitesseDefilement: 'स्क्रॉलिंग की गति',

  // Ready.tsx
  videoPrete: 'आपका वीडियो तैयार है',
  enregistreeLocalement: 'इस कंप्यूटर पर MP4 फ़ॉर्मेट में सहेजा गया।',
  afficherDansDossier: 'फ़ोल्डर में दिखाएँ',
  ouvrirVideo: 'वीडियो खोलें',
  partager: 'साझा करें',
  refaireEnregistrement: 'दोबारा रिकॉर्ड करें',
  finalisation: 'वीडियो तैयार किया जा रहा है…',
  conversionLocale: 'इस कंप्यूटर पर MP4 में बदला जा रहा है।',
  conversionVideo: 'वीडियो कन्वर्ज़न',

  // RecordZone.tsx
  choisirZone: 'रिकॉर्ड करने के लिए क्षेत्र चुनें',
  zoneConsigne: 'रिकॉर्ड करने का क्षेत्र चुनने के लिए खींचें',

  // Studio.tsx
  fondStudio: 'स्टूडियो बैकग्राउंड',
  choisirFenetre: 'रिकॉर्ड करने के लिए विंडो चुनें',
  choisirFenetreNommee: '“{name}” चुनें',
  enregistrerFenetreNommee: 'विंडो “{name}” रिकॉर्ड करें',
  fenetresOuvertes: 'खुली विंडो',
  rechercheFenetres: 'विंडो खोजी जा रही हैं…',
  fenetreConsigne: 'किसी विंडो पर पॉइंटर ले जाएँ, फिर उसे रिकॉर्ड करने के लिए क्लिक करें',
  fenetreChoisie: 'चुनी गई विंडो',

  // Trim.tsx
  secondesRognees: '{seconds} सेकंड ट्रिम किए गए',
  retablir: 'वापस लाएँ',
  reprendreEnregistrement: 'रिकॉर्डिंग फिर से शुरू करें',
  rognerFin: 'रिकॉर्डिंग का अंत ट्रिम करें',
  dureeARogner: 'ट्रिम करने की अवधि',
  quitter: 'बाहर निकलें',
  rognerResume: 'ट्रिम किए जाएँगे · रिकॉर्डिंग रोकने तक वापस लाए जा सकते हैं',
  rogner: 'ट्रिम करें',
} satisfies Catalog['enregistreur']
