import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'कोई नहीं',
  flouZones: { one: '{count} क्षेत्र', other: '{count} क्षेत्र' },

  // shared/share.ts
  nomVideoDefaut: 'वीडियो',
  fichierExtrait: 'क्लिप',
  fichierCarre: 'वर्गाकार',
  fichierSousTitres: 'सबटाइटल',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'चयन',
  outilFleche: 'तीर',
  outilCadre: 'फ़्रेम',
  outilTexte: 'टेक्स्ट',
  outilNumero: 'संख्या',
  outilFlou: 'ब्लर',
  outilSurligner: 'हाइलाइट करें',
  couleurCaptureRouge: 'लाल',
  couleurCaptureBleu: 'नीला',
  couleurCaptureJaune: 'पीला',
  couleurCaptureNoir: 'काला',
  annotationFleche: 'तीर',
  annotationCadre: 'फ़्रेम',
  annotationRectangle: 'आयत',
  annotationSurlignage: 'हाइलाइट',
  annotationSurligneur: 'हाइलाइटर',
  annotationZoneMasquee: 'छिपा हुआ क्षेत्र',
  annotationFlouDetail: 'ब्लर · निर्यात की गई इमेज पर पढ़ा नहीं जा सकेगा',
  annotationTexteVide: 'खाली टेक्स्ट',
  annotationTexte: 'टेक्स्ट',
  annotationNumeroTitre: 'संख्या {n}',
  annotationNumero: 'संख्या',
  titreCapture: 'स्क्रीनशॉट, {date} को {time} बजे',

  // shared/drawing.ts
  dessinStylo: 'पेन',
  dessinFleche: 'तीर',
  dessinGomme: 'इरेज़र',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'लाल',
  couleurNoir: 'काला',
  couleurBlanc: 'सफ़ेद',
  couleurGris: 'स्लेटी',
  couleurGrisClair: 'हल्का स्लेटी',

  // shared/backdrop.ts
  fondCraie: 'चॉक',
  fondPapier: 'कागज़',
  fondArdoise: 'स्लेट',
  fondBraise: 'अंगारा',
  fondTrame: 'बुनावट',
  fondCiel: 'आसमान',
  fondAcier: 'स्टील',
  fondPeche: 'आड़ू',
  fondNuit: 'रात',

  // shared/bubble.ts
  formeRond: 'गोल',
  formeCarre: 'वर्गाकार',
  formePaysage: 'लैंडस्केप',
  formePortrait: 'पोर्ट्रेट',
  filtreAucun: 'कोई नहीं',
  filtreLumineux: 'चमकीला',
  filtreChaud: 'गर्म',
  filtreFroid: 'ठंडा',
  filtreNoirEtBlanc: 'ब्लैक एंड व्हाइट',

  // shared/titles.ts
  titreEnregistrement: 'रिकॉर्डिंग, {date} को {time} बजे',

  // shared/brand.ts
  mentionCredit: 'Sargo Digital द्वारा बनाया गया',
  mentionAppel: 'आप भी मुफ़्त में पाएँ',

  // shared/chapters.ts
  repere: 'मार्कर {n}',
  chapitreSansTitre: 'बिना शीर्षक',
  chapitreIntroduction: 'परिचय',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'फ़्रेंच',
  langueEn: 'अंग्रेज़ी',
  langueEs: 'स्पेनिश',
  langueDe: 'जर्मन',
  langueIt: 'इतालवी',
  languePt: 'पुर्तगाली',
  langueNl: 'डच',
  langueAr: 'अरबी',
} satisfies Catalog['commun']
