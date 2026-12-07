import type { Catalog } from '../../types'

export default {
  titre: 'अपना मुफ़्त खाता बनाएँ',
  description:
    'आपने अपने पहले वीडियो रिकॉर्ड कर लिए हैं। रिकॉर्डिंग जारी रखने के लिए अपना खाता बनाएँ: यह मुफ़्त है और इसमें बस एक मिनट लगता है।',
  email: 'ईमेल पता',
  nom: 'नाम',
  profil: 'आप Sargo Clip का इस्तेमाल किसलिए करते हैं?',
  profilEntreprise: 'किसी कंपनी के लिए',
  profilPersonnel: 'निजी इस्तेमाल के लिए',
  entreprise: 'कंपनी',
  consentement: 'Sargo Digital की खबरें ईमेल पर पाएँ',
  confidentialite:
    'आपके वीडियो आपके कंप्यूटर पर ही रहते हैं। Sargo Digital को सिर्फ़ यही जानकारी भेजी जाती है।',
  recevoirCode: 'मेरा कोड भेजें',
  codeTitre: 'अपना कोड डालें',
  codeDescription: 'हमने {email} पर 6 अंकों का कोड भेजा है। यह 10 मिनट तक मान्य है।',
  code: 'कोड',
  activer: 'मेरा खाता सक्रिय करें',
  renvoyer: 'कोड फिर से भेजें',
  modifier: 'पता बदलें',
  active: 'खाता सक्रिय हो गया',
  codeEnvoye: 'कोड भेजा गया',
  erreurEmail: 'अमान्य ईमेल पता।',
  erreurNom: 'अपना नाम डालें।',
  erreurEntreprise: 'अपनी कंपनी का नाम डालें।',
  erreurPatientez: 'अभी-अभी एक कोड भेजा गया है। दूसरा कोड माँगने से पहले एक मिनट रुकें।',
  erreurTropDeDemandes: 'बहुत ज़्यादा अनुरोध हो गए। बाद में फिर से कोशिश करें।',
  erreurCodeFaux: 'कोड गलत है।',
  erreurCodeExpire: 'यह कोड अब मान्य नहीं है। नया कोड माँगें।',
  erreurTropEssais: 'बहुत ज़्यादा कोशिशें हो गईं। नया कोड माँगें।',
  erreurReseau: 'कनेक्ट नहीं हो सका। अपना इंटरनेट कनेक्शन जाँचें और फिर से कोशिश करें।',
  erreurService: 'सेवा फ़िलहाल उपलब्ध नहीं है। बाद में फिर से कोशिश करें।',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'इस्तेमाल के कोई आँकड़े नहीं। आपके वीडियो, ट्रांसक्रिप्ट और सेटिंग्स इसी कंप्यूटर पर रहते हैं। इंटरनेट का इस्तेमाल सिर्फ़ आपका खाता बनाने (ईमेल, नाम, कंपनी), ट्रांसक्रिप्शन मॉडल डाउनलोड करने (अगर आप सहमति दें) और अपडेट की जाँच करने (बंद किया जा सकता है) के लिए होता है।',
} satisfies Catalog['compte']
