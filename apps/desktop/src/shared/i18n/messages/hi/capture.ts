import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} स्क्रीनशॉट', other: '{count} स्क्रीनशॉट' },
  nbAnnotations: { one: '{count} एनोटेशन', other: '{count} एनोटेशन' },
  captureSupprimee: 'स्क्रीनशॉट ट्रैश में भेजा गया',
  aucuneCapture: 'कोई स्क्रीनशॉट नहीं',
  aucuneCaptureTexte: 'स्क्रीन का कोई हिस्सा कैप्चर करें, उस पर एनोटेशन जोड़ें और एक क्लिक में इमेज साझा करें।',
  prendreCapture: 'स्क्रीनशॉट लें',
  ouRaccourci: 'या {keys}',
  supprimerCapture: '“{title}” हटाएँ',
  supprimerCaptureTitre: 'यह स्क्रीनशॉट हटाएँ?',
  supprimerCaptureTexte: 'इमेज उसके एनोटेशन के साथ कंप्यूटर के ट्रैश में भेज दी जाती है।',
  annuler: 'रद्द करें',
  supprimer: 'हटाएँ',

  // screens/capture/Zone.tsx
  choisirZone: 'कैप्चर करने के लिए क्षेत्र चुनें',
  glisserZone: 'क्षेत्र चुनने के लिए खींचें',
  toutEcran: 'पूरी स्क्रीन',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'स्क्रीनशॉट पर वापस जाएँ',
  imageCopiee: 'इमेज क्लिपबोर्ड पर कॉपी की गई',
  imageTelechargee: 'इमेज डाउनलोड की गई',
  telechargementEchoue: 'डाउनलोड नहीं हो सका।',
  echapRevenir: 'एडिटर पर लौटने के लिए Esc दबाएँ',
  quitter: 'बाहर निकलें',
  retourBibliotheque: 'लाइब्रेरी पर वापस जाएँ',
  enregistrementEnCours: 'सहेजा जा रहा है…',
  enregistree: 'सहेजा गया',
  afficherDossier: 'फ़ोल्डर में दिखाएँ',
  telechargerPng: '.png डाउनलोड करें',
  copierImage: 'इमेज कॉपी करें',
  outilsAnnotation: 'एनोटेशन टूल',
  couleur: '{name} रंग',
  annotations: 'एनोटेशन',
  aucuneAnnotation: 'बाईं ओर कोई टूल चुनें, फिर इमेज पर ड्रॉ करें। ब्लर संवेदनशील जानकारी को छिपाता है।',
  supprimerAnnotation: 'एनोटेशन “{title}” हटाएँ',
  transformerVideo: 'वीडियो में बदलें',
  transformerVideoTexte:
    'इस स्क्रीनशॉट को बोलकर समझाएँ: Sargo Clip इमेज को फ़ुल स्क्रीन में दिखाता है और रिकॉर्डर खोलता है।',
  commenterVideo: 'वीडियो में समझाएँ',
  nouvelleCapture: 'नया स्क्रीनशॉट',
  texteAnnotation: 'एनोटेशन का टेक्स्ट',
  votreTexte: 'आपका टेक्स्ट',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'पढ़ा नहीं जा सका',
  canevasIndisponible: 'कैनवस उपलब्ध नहीं है',
  exportImpossible: 'निर्यात नहीं हो सका',
  bandeauInvitation: 'आप भी मुफ़्त में पाएँ: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'रिकॉर्डिंग शुरू नहीं हो सकी।',
  enregistrementInterrompu: 'रिकॉर्डिंग बीच में रुक गई।',
} satisfies Catalog['capture']
