import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '“{title}” चुनें',
  actions: 'कार्रवाइयाँ',
  actionsPour: '“{title}” के लिए कार्रवाइयाँ',
  partager: 'साझा करें…',
  renommer: 'नाम बदलें',
  deplacerVers: 'इसमें ले जाएँ…',
  dupliquer: 'डुप्लिकेट करें',
  afficherDansDossier: 'फ़ोल्डर में दिखाएँ',
  desarchiver: 'संग्रह से निकालें',
  archiver: 'संग्रहीत करें',
  supprimer: 'हटाएँ',

  // toast.tsx
  annulerToast: 'पूर्ववत करें',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'रद्द करें',

  // captions.ts
  styleClassique: 'क्लासिक',
  styleContour: 'आउटलाइन',
  styleMotAMot: 'शब्द-दर-शब्द',
  styleReseaux: 'सोशल',
  styleMinimal: 'मिनिमल',
  styleBandeau: 'बैनर',
  positionHaut: 'ऊपर',
  positionMilieu: 'बीच में',
  positionBas: 'नीचे',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'अभी कोई सबटाइटल नहीं',
  transcriptionLocale:
    'ट्रांसक्रिप्शन आपके कंप्यूटर पर ही होता है। इसके बाद आप हर लाइन सुधार सकते हैं और उसे .srt में निर्यात कर सकते हैं।',
  transcription: 'ट्रांसक्रिप्शन',
  enAttenteModele: 'मॉडल की प्रतीक्षा है…',
  enAttente: 'प्रतीक्षा है…',
  transcriptionPourcentage: 'ट्रांसक्रिप्शन… {percent}%',
  genererSousTitres: 'सबटाइटल बनाएँ',

  // ModelDialog.tsx
  transcriptionActivee: 'ट्रांसक्रिप्शन चालू है',
  activerTranscription: 'ट्रांसक्रिप्शन चालू करें',
  activerTranscriptionDescription: 'सबटाइटल आपके कंप्यूटर पर बनते हैं। आपके वीडियो कभी ऑनलाइन नहीं भेजे जाते।',
  continuerArrierePlan: 'बैकग्राउंड में जारी रखें',
  annulerTelechargement: 'डाउनलोड रद्द करें',
  plusTard: 'बाद में',
  telechargerTaille: 'डाउनलोड करें ({size})',
  modeleUneFois:
    'Whisper स्पीच रिकग्निशन मॉडल (OpenAI, ओपन सोर्स) सिर्फ़ एक बार डाउनलोड होता है, फिर सब कुछ ऑफ़लाइन काम करता है।',
  modeleLangue: 'भाषा अपने-आप पहचानी जाती है, सबटाइटल बदले जा सकते हैं और .srt में निर्यात किए जा सकते हैं।',
  modeleDuree: '5 मिनट का वीडियो कुछ ही मिनटों में ट्रांसक्राइब हो जाता है, यह आपके कंप्यूटर पर निर्भर करता है।',
  telechargementModele: 'मॉडल डाउनलोड हो रहा है',
  telechargementAvancement: 'डाउनलोड हो रहा है… {total} में से {received}',

  // useVideoActions.tsx
  videosArchivees: { one: '{count} वीडियो संग्रहीत किया गया', other: '{count} वीडियो संग्रहीत किए गए' },
  videosDesarchivees: {
    one: '{count} वीडियो संग्रह से निकाला गया',
    other: '{count} वीडियो संग्रह से निकाले गए',
  },
  videosSupprimees: { one: '{count} वीडियो हटाया गया', other: '{count} वीडियो हटाए गए' },
  videoRenommee: 'वीडियो का नाम बदला गया',
  videoDupliquee: 'वीडियो डुप्लिकेट किया गया',
  fermer: 'बंद करें',
  enregistrer: 'सहेजें',
  renommerVideo: 'वीडियो का नाम बदलें',
  titre: 'शीर्षक',
  deplacerVersDossier: 'फ़ोल्डर में ले जाएँ',
  nbVideosADeplacer: { one: '{count} वीडियो', other: '{count} वीडियो' },
  deplaceVers: '“{name}” में ले जाया गया',
  retireDuDossier: 'फ़ोल्डर से निकाला गया',
  deplacer: 'ले जाएँ',
  dossier: 'फ़ोल्डर',
  aucunDossier: 'कोई फ़ोल्डर नहीं',
  creerDossierDabord: 'पहले “नया फ़ोल्डर” से एक फ़ोल्डर बनाएँ।',
  supprimerVideo: '“{title}” हटाएँ?',
  supprimerVideos: { one: '{count} वीडियो हटाएँ?', other: '{count} वीडियो हटाएँ?' },
  supprimerDescription: 'स्थायी रूप से हटाए जाने से पहले वीडियो 30 दिन तक ट्रैश में रहता है।',
  nouveauDossier: 'नया फ़ोल्डर',
  nomDossier: 'फ़ोल्डर का नाम',
  creer: 'बनाएँ',
  dossierCree: 'फ़ोल्डर बनाया गया',
} satisfies Catalog['composants']
