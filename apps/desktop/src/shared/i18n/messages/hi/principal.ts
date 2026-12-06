import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — रिकॉर्डिंग जारी है',
  menuNouvelEnregistrement: 'नई रिकॉर्डिंग',
  menuCapture: 'स्क्रीनशॉट',
  menuBibliotheque: 'लाइब्रेरी',
  menuQuitter: 'Sargo Clip से बाहर निकलें',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'स्क्रीन कैप्चर नहीं हो सकी।',
  fenetreSansNom: 'विंडो',
  choisirZone: 'रिकॉर्ड करने के लिए क्षेत्र चुनें।',
  aucunEcran: 'रिकॉर्ड करने के लिए कोई स्क्रीन नहीं।',
  choisirFenetre: 'रिकॉर्ड करने के लिए विंडो चुनें।',
  expediteurInconnu: 'अज्ञात प्रेषक।',
  operationInconnue: 'अज्ञात कार्रवाई।',
  erreurInterne: 'कोई गड़बड़ी हुई। थोड़ी देर बाद फिर से कोशिश करें।',
  formatInconnu: 'अज्ञात फ़ॉर्मेट।',

  // main/index.ts — file dialogs
  choisirImageFond: 'बैकग्राउंड इमेज चुनें',
  filtreImages: 'इमेज',
  telechargerCapture: 'स्क्रीनशॉट डाउनलोड करें',
  nomCaptureDefaut: 'स्क्रीनशॉट',
  filtreImagePng: 'PNG इमेज',
  importerVideo: 'वीडियो आयात करें',
  filtreVideos: 'वीडियो',
  exporterVideo: 'वीडियो निर्यात करें',
  exporterGif: 'निर्यात करें (एनिमेटेड इमेज)',
  exporterAudio: 'निर्यात करें (ऑडियो)',
  filtreVideo: 'वीडियो',
  filtreImageAnimee: 'एनिमेटेड इमेज',
  filtreAudio: 'ऑडियो',
  choisirDossierPartage: 'साझा फ़ोल्डर चुनें',
  choisirDossierPartageMessage:
    'कोई सिंक किया गया फ़ोल्डर चुनें (OneDrive, Google Drive, Dropbox, iCloud…)।',
  nomSousTitresDefaut: 'सबटाइटल',
  exporterSousTitres: 'सबटाइटल निर्यात करें',
  filtreSousTitres: 'SubRip सबटाइटल',

  // main/sources.ts
  ecranIntegre: 'बिल्ट-इन स्क्रीन',
  ecranNumero: 'स्क्रीन {n}',
  sourcePleinEcran: 'फ़ुल स्क्रीन · {name}',
  sourceFenetre: 'विंडो · {name}',

  // main/library.ts
  videoIntrouvable: 'वीडियो नहीं मिला।',
  dossierIntrouvable: 'फ़ोल्डर नहीं मिला।',
  titreVide: 'शीर्षक खाली नहीं हो सकता।',
  chapitresInvalides: 'अमान्य चैप्टर।',
  tagsInvalides: 'अमान्य टैग।',
  placerDansCorbeille: 'पहले वीडियो को ट्रैश में डालें।',
  copieDe: '{title} की कॉपी',
  nomDossierVide: 'फ़ोल्डर को कोई नाम दें।',
  nomDossierTropLong: 'नाम बहुत लंबा है (अधिकतम {max} वर्ण)।',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'यह स्क्रीनशॉट अब मौजूद नहीं है।',
  identifiantInvalide: 'अमान्य ID।',
  texteInvalide: 'अमान्य टेक्स्ट।',

  // main/updates.ts
  majServeurInjoignable: 'अपडेट सर्वर से कनेक्ट नहीं हो सका। अपना कनेक्शन जाँचें।',
  majEchec: 'अपडेट की जाँच नहीं हो सकी।',

  // main/transcription.ts
  transcriptionAnnulee: 'ट्रांसक्रिप्शन रद्द किया गया।',
  modeleOccupe: 'मॉडल हटाने से पहले चल रहे ट्रांसक्रिप्शन के पूरा होने की प्रतीक्षा करें।',
  modeleAbsent: 'पहले ट्रांसक्रिप्शन मॉडल डाउनलोड करें।',
  transcriptionEchouee: 'ट्रांसक्रिप्शन नहीं हो सका।',
  telechargementModeleImpossible: 'डाउनलोड नहीं हो सका। अपना इंटरनेट कनेक्शन जाँचें और फिर से कोशिश करें।',

  // main/whisper/model.ts
  modeleErreurHttp: 'डाउनलोड नहीं हो सका (त्रुटि {status})।',
  modeleReponseVide: 'डाउनलोड नहीं हो सका (खाली जवाब)।',
  modeleFichierInattendu: 'मॉडल की फ़ाइल अनपेक्षित है।',
  modeleInterrompu: 'डाउनलोड बीच में रुक गया। फिर से कोशिश करें।',
  modeleAltere: 'मॉडल की फ़ाइल {file} खराब है। फिर से कोशिश करें।',

  // main/whisper/engine.ts
  moteurArrete: 'ट्रांसक्रिप्शन इंजन रुक गया।',
  transcriptionEchoueeDetail: 'ट्रांसक्रिप्शन नहीं हो सका: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'इस प्लेटफ़ॉर्म के लिए ffmpeg उपलब्ध नहीं है।',
  ffmpegEchec: 'ffmpeg विफल रहा (कोड {code}): {detail}',
  miniatureImpossible: 'थंबनेल नहीं बन सका: {detail}',
  pasDeSon: 'इस वीडियो में आवाज़ नहीं है।',
  extractionSonImpossible: 'आवाज़ नहीं निकाली जा सकी: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'वीडियो के आयाम पढ़े नहीं जा सके।',
  pasDeSousTitres: 'इस वीडियो में अभी सबटाइटल नहीं हैं।',
  policeIntrouvable: 'सबटाइटल का फ़ॉन्ट नहीं मिला।',
  sousTitresInvalides: 'अमान्य सबटाइटल।',

  // main/montage.ts
  montageInvalide: 'अमान्य एडिट।',
  garderUnClip: 'कम से कम एक क्लिप रखें।',
  tropDeClips: 'बहुत ज़्यादा क्लिप।',
  clipInvalide: 'अमान्य क्लिप।',
  choisirAutreVideo: 'कोई दूसरा वीडियो चुनें।',
  montageEnCours: 'एडिट पहले से चल रहा है।',
  montageVide: 'एडिट खाली है।',
  clipIntrouvable: 'एडिट की एक क्लिप नहीं मिली।',
  montageEchec: 'एडिट नहीं हो सका: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'वीडियो कन्वर्ज़न नहीं हो सका।',
  conversionEchoueeDetail: 'वीडियो कन्वर्ज़न नहीं हो सका। {detail}',
  enregistrementInacheve: 'रिकॉर्डिंग ठीक से पूरी नहीं हुई।',
} satisfies Catalog['principal']
