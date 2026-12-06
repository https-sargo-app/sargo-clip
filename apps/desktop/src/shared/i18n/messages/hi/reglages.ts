import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'सेटिंग्स',
  ongletGeneral: 'सामान्य',
  ongletEnregistrement: 'रिकॉर्डिंग',
  ongletSousTitres: 'सबटाइटल',
  ongletDonnees: 'डेटा',
  ongletAPropos: 'के बारे में',
  enregistrer: 'सहेजें',
  annuler: 'रद्द करें',
  supprimer: 'हटाएँ',
  modificationsEnregistrees: 'बदलाव सहेजे गए',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'भाषा',
  langueOrdinateur: 'कंप्यूटर की भाषा',
  langueRedemarrage: 'नई भाषा Sargo Clip को रीस्टार्ट करने पर लागू होगी।',
  redemarrerMaintenant: 'अभी रीस्टार्ट करें',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'साझा फ़ोल्डर',
  partageLead:
    'सिंक किया गया फ़ोल्डर (OneDrive, Google Drive, Dropbox, iCloud…), जिसमें “मेरे साझा फ़ोल्डर में भेजें” आपके वीडियो कॉपी करता है।',
  aucunDossier: 'कोई फ़ोल्डर नहीं चुना गया।',
  changerDossier: 'फ़ोल्डर बदलें…',
  choisirDossier: 'फ़ोल्डर चुनें…',
  retirer: 'हटाएँ',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'अपडेट',
  majLead: 'नए संस्करण प्रोजेक्ट के GitHub पेज पर प्रकाशित किए जाते हैं।',
  majAuDemarrage: 'शुरू होने पर जाँचें',
  majAuDemarrageAide: 'सिर्फ़ नवीनतम संस्करण का नंबर माँगा जाता है; कोई डेटा नहीं भेजा जाता।',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'रिकॉर्डिंग',
  recLead: 'हर नई रिकॉर्डिंग पर लागू होने वाली सेटिंग्स।',
  qualiteVideo: 'वीडियो क्वालिटी',
  qualiteAuto: 'ऑटो',
  qualiteAide: 'ऑटो: स्क्रीन का रिज़ॉल्यूशन, 1440p तक। 4K से फ़ाइलें बड़ी बनती हैं।',
  compteARebours: 'काउंटडाउन',
  compteAReboursAide: 'शुरू होने से तीन सेकंड पहले',
  inverserCamera: 'कैमरा पलटें',
  inverserCameraAide: 'बबल पर मिरर इफ़ेक्ट',
  sonOrdinateur: 'कंप्यूटर की आवाज़',
  sonOrdinateurAide: 'माइक के साथ रिकॉर्ड होती है (वीडियो, संगीत, सूचनाएँ)',
  surlignerClics: 'क्लिक हाइलाइट करें',
  surlignerClicsAideMac: 'स्क्रीन या क्षेत्र मोड में। macOS “इनपुट मॉनिटरिंग” की अनुमति माँगता है।',
  surlignerClicsAide: 'स्क्रीन या क्षेत्र मोड में: हर क्लिक पर एक लाल घेरा',
  zoomClics: 'क्लिक पर ज़ूम',
  zoomClicsAide: 'स्क्रीन या क्षेत्र मोड में: एडिट करते समय आपको ज़ूम सुझाए जाते हैं',
  masquerIcones: 'डेस्कटॉप आइकन छिपाएँ',
  masquerIconesAide: 'रिकॉर्डिंग के दौरान; रोकने पर वापस दिखते हैं',
  raccourcisTitre: 'कीबोर्ड शॉर्टकट',
  raccourciDemarrer: 'शुरू करें / रोकें',
  raccourciRepere: 'मार्कर जोड़ें (रिकॉर्डिंग के दौरान)',
  raccourciCapture: 'स्क्रीनशॉट',
  raccourciRechercher: 'खोजें',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'सबटाइटल',
  sousTitresLead: 'इसी कंप्यूटर पर ट्रांसक्रिप्शन, ऑडियो भेजे बिना।',
  genererAuto: 'अपने-आप बनाएँ',
  genererAutoAide: 'मॉडल इंस्टॉल होने के बाद, रिकॉर्डिंग खत्म होते ही',
  langueParlee: 'बोली गई भाषा',
  detecter: 'पहचानें',
  langueFr: 'फ़्रेंच',
  langueEn: 'अंग्रेज़ी',
  langueEs: 'स्पेनिश',
  langueDe: 'जर्मन',
  langueIt: 'इतालवी',
  languePt: 'पुर्तगाली',
  langueNl: 'डच',
  langueAr: 'अरबी',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'ट्रांसक्रिप्शन मॉडल हटाया गया',
  modeleTitre: 'ट्रांसक्रिप्शन मॉडल',
  modeleLead: 'Whisper, सिर्फ़ एक बार डाउनलोड होता है, फिर ऑफ़लाइन इस्तेमाल होता है।',
  modeleTelechargement: 'डाउनलोड: {total} में से {received}',
  modeleProgression: 'मॉडल डाउनलोड हो रहा है',
  annulerTelechargement: 'डाउनलोड रद्द करें',
  modeleInstalle: 'इंस्टॉल है · {size}',
  supprimerModele: 'मॉडल हटाएँ…',
  modeleNonInstalle: 'इंस्टॉल नहीं है · {size} डाउनलोड करना है',
  telechargerModele: 'मॉडल डाउनलोड करें',
  supprimerModeleTitre: 'ट्रांसक्रिप्शन मॉडल हटाएँ?',
  supprimerModeleTexte:
    'पहले से बने सबटाइटल बने रहेंगे। नए वीडियो ट्रांसक्राइब करने के लिए मॉडल ({size}) फिर से डाउनलोड करना होगा।',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'स्टोरेज',
  stockageLead: 'आपके वीडियो इसी कंप्यूटर पर रहते हैं।',
  stockageUtilise: {
    one: '{size} इस्तेमाल हुआ · {count} वीडियो',
    other: '{size} इस्तेमाल हुआ · {count} वीडियो',
  },
  ouvrirDossier: 'फ़ोल्डर खोलें',
  conservationTitre: 'रखने की अवधि',
  conservationLead: 'संग्रहीत वीडियो इस अवधि के बाद ट्रैश में चले जाते हैं, फिर 30 दिन बाद मिटा दिए जाते हैं।',
  conservationLabel: 'संग्रहीत वीडियो रखने की अवधि',
  conservation6Mois: '6 महीने',
  conservation1An: '1 साल',
  conservation2Ans: '2 साल',
  conservationJamais: 'कभी नहीं',

  // screens/reglages/Reglages.tsx — About
  version: 'संस्करण {version}',
  licenceTexte: 'मुफ़्त और ओपन सोर्स ऐप, Sargo Digital द्वारा Apache 2.0 लाइसेंस के तहत प्रकाशित।',
  redemarrerInstaller: 'रीस्टार्ट करें और इंस्टॉल करें',
  ouvrirPageProjet: 'प्रोजेक्ट पेज खोलें',
  rechercherMaj: 'अपडेट की जाँच करें',
  licencesTitre: 'लाइसेंस और सोर्स कोड',
  licencesLead:
    'Sargo Clip ओपन सोर्स सॉफ़्टवेयर पर आधारित है, जिनमें Electron, FFmpeg (GPL लाइसेंस) और ONNX Runtime शामिल हैं। ऐप और FFmpeg दोनों का सोर्स कोड उपलब्ध है।',
  voirLicences: 'लाइसेंस देखें',
  codeSource: 'सोर्स कोड',
  confidentialiteTitre: 'गोपनीयता',
  confidentialiteLead:
    'कोई खाता नहीं, इस्तेमाल के कोई आँकड़े नहीं। आपके वीडियो, ट्रांसक्रिप्ट और सेटिंग्स इसी कंप्यूटर पर रहते हैं। इंटरनेट का इस्तेमाल सिर्फ़ ट्रांसक्रिप्शन मॉडल डाउनलोड करने (अगर आप सहमति दें) और अपडेट की जाँच करने (बंद किया जा सकता है) के लिए होता है।',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'शुरू होने के बाद से अपडेट की जाँच नहीं की गई।',
  majEtatRecherche: 'नए संस्करण की जाँच हो रही है…',
  majEtatAJour: 'आपके पास नवीनतम संस्करण है।',
  majEtatDisponible: 'संस्करण {version} उपलब्ध है, डाउनलोड हो रहा है…',
  majEtatTelechargement: 'संस्करण {version} डाउनलोड हो रहा है: {percent}%',
  majEtatPrete: 'संस्करण {version} तैयार है। इसे इंस्टॉल करने के लिए रीस्टार्ट करें।',
  majEtatNonPrisEnCharge:
    'अपने-आप अपडेट सिर्फ़ इंस्टॉल किए गए ऐप में उपलब्ध हैं। नए संस्करण प्रोजेक्ट पेज से डाउनलोड किए जा सकते हैं।',
} satisfies Catalog['reglages']
