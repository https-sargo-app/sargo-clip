import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Nustatymai',
  ongletGeneral: 'Bendrieji',
  ongletEnregistrement: 'Įrašymas',
  ongletSousTitres: 'Subtitrai',
  ongletDonnees: 'Duomenys',
  ongletAPropos: 'Apie',
  enregistrer: 'Išsaugoti',
  annuler: 'Atšaukti',
  supprimer: 'Ištrinti',
  modificationsEnregistrees: 'Pakeitimai išsaugoti',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Kalba',
  langueOrdinateur: 'Kompiuterio kalba',
  langueRedemarrage: 'Nauja kalba bus pritaikyta iš naujo paleidus Sargo Clip.',
  redemarrerMaintenant: 'Paleisti iš naujo dabar',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Bendrinimo aplankas',
  partageLead:
    'Sinchronizuojamas aplankas (OneDrive, Google Drive, Dropbox, iCloud…), į kurį „Siųsti į mano bendrinimo aplanką“ kopijuoja jūsų vaizdo įrašus.',
  aucunDossier: 'Aplankas nepasirinktas.',
  changerDossier: 'Keisti aplanką…',
  choisirDossier: 'Pasirinkti aplanką…',
  retirer: 'Pašalinti',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Naujinimai',
  majLead: 'Naujos versijos skelbiamos projekto GitHub puslapyje.',
  majAuDemarrage: 'Ieškoti paleidžiant',
  majAuDemarrageAide: 'Užklausiamas tik naujausios versijos numeris; jokie duomenys nesiunčiami.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Įrašymas',
  recLead: 'Nustatymai, taikomi kiekvienam naujam įrašui.',
  qualiteVideo: 'Vaizdo kokybė',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: ekrano skyra, iki 1440p. 4K sukuria didesnius failus.',
  compteARebours: 'Atgalinė atskaita',
  compteAReboursAide: 'Trys sekundės iki pradžios',
  inverserCamera: 'Apversti kamerą',
  inverserCameraAide: 'Veidrodinis vaizdas burbule',
  sonOrdinateur: 'Kompiuterio garsas',
  sonOrdinateurAide: 'Įrašomas kartu su mikrofonu (vaizdo įrašai, muzika, pranešimai)',
  surlignerClics: 'Paryškinti spustelėjimus',
  surlignerClicsAideMac:
    'Režimu „Ekranas“ arba „Sritis“. macOS prašo leidimo „Įvesties stebėjimas“.',
  surlignerClicsAide:
    'Režimu „Ekranas“ arba „Sritis“: raudonas apskritimas ties kiekvienu spustelėjimu',
  zoomClics: 'Priartinti spustelėjimus',
  zoomClicsAide: 'Režimu „Ekranas“ arba „Sritis“: priartinimai siūlomi montuojant',
  masquerIcones: 'Slėpti darbalaukio piktogramas',
  masquerIconesAide: 'Įrašymo metu; sustabdžius jos vėl rodomos',
  raccourcisTitre: 'Spartieji klavišai',
  raccourciDemarrer: 'Pradėti / sustabdyti',
  raccourciRepere: 'Pridėti žymeklį (įrašymo metu)',
  raccourciCapture: 'Ekrano kopija',
  raccourciRechercher: 'Ieškoti',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Subtitrai',
  sousTitresLead: 'Transkripcija šiame kompiuteryje, nesiunčiant garso.',
  genererAuto: 'Generuoti automatiškai',
  genererAutoAide: 'Vos baigus įrašymą, kai modelis įdiegtas',
  langueParlee: 'Šnekamoji kalba',
  detecter: 'Aptikti',
  langueFr: 'Prancūzų',
  langueEn: 'Anglų',
  langueEs: 'Ispanų',
  langueDe: 'Vokiečių',
  langueIt: 'Italų',
  languePt: 'Portugalų',
  langueNl: 'Nyderlandų',
  langueAr: 'Arabų',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkripcijos modelis ištrintas',
  modeleTitre: 'Transkripcijos modelis',
  modeleLead: 'Whisper, atsisiunčiamas tik kartą ir naudojamas neprisijungus.',
  modeleTelechargement: 'Atsisiunčiama: {received} iš {total}',
  modeleProgression: 'Modelio atsisiuntimas',
  annulerTelechargement: 'Atšaukti atsisiuntimą',
  modeleInstalle: 'Įdiegta · {size}',
  supprimerModele: 'Ištrinti modelį…',
  modeleNonInstalle: 'Neįdiegta · reikia atsisiųsti {size}',
  telechargerModele: 'Atsisiųsti modelį',
  supprimerModeleTitre: 'Ištrinti transkripcijos modelį?',
  supprimerModeleTexte:
    'Jau sukurti subtitrai išsaugomi. Norėdami transkribuoti naujus vaizdo įrašus, turėsite iš naujo atsisiųsti modelį ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Saugykla',
  stockageLead: 'Jūsų vaizdo įrašai lieka šiame kompiuteryje.',
  stockageUtilise: {
    one: 'Naudojama {size} · {count} vaizdo įrašas',
    few: 'Naudojama {size} · {count} vaizdo įrašai',
    many: 'Naudojama {size} · {count} vaizdo įrašo',
    other: 'Naudojama {size} · {count} vaizdo įrašų',
  },
  ouvrirDossier: 'Atidaryti aplanką',
  conservationTitre: 'Saugojimas',
  conservationLead:
    'Po šio laikotarpio archyvuoti vaizdo įrašai perkeliami į šiukšlinę, o po 30 dienų ištrinami.',
  conservationLabel: 'Archyvuotų vaizdo įrašų saugojimas',
  conservation6Mois: '6 mėnesiai',
  conservation1An: '1 metai',
  conservation2Ans: '2 metai',
  conservationJamais: 'Niekada',

  // screens/reglages/Reglages.tsx — About
  version: 'Versija {version}',
  licenceTexte:
    'Laisva ir nemokama programa, kurią išleido Sargo Digital pagal Apache 2.0 licenciją.',
  redemarrerInstaller: 'Paleisti iš naujo ir įdiegti',
  ouvrirPageProjet: 'Atidaryti projekto puslapį',
  rechercherMaj: 'Ieškoti naujinimų',
  licencesTitre: 'Licencijos ir pirminis kodas',
  licencesLead:
    'Sargo Clip naudoja laisvąją programinę įrangą, įskaitant Electron, FFmpeg (GPL licencija) ir ONNX Runtime. Programos ir FFmpeg pirminis kodas yra prieinamas.',
  voirLicences: 'Peržiūrėti licencijas',
  codeSource: 'Pirminis kodas',
  confidentialiteTitre: 'Privatumas',
  confidentialiteLead:
    'Jokios paskyros, jokios naudojimo statistikos. Jūsų vaizdo įrašai, transkripcijos ir nustatymai lieka šiame kompiuteryje. Internetas naudojamas tik transkripcijos modeliui atsisiųsti (jei sutinkate) ir naujinimų ieškoti (galima išjungti).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Nuo paleidimo naujinimų neieškota.',
  majEtatRecherche: 'Ieškoma naujos versijos…',
  majEtatAJour: 'Turite naujausią versiją.',
  majEtatDisponible: 'Yra versija {version}, atsisiunčiama…',
  majEtatTelechargement: 'Atsisiunčiama versija {version}: {percent} %',
  majEtatPrete: 'Versija {version} paruošta. Paleiskite iš naujo, kad ją įdiegtumėte.',
  majEtatNonPrisEnCharge:
    'Automatiniai naujinimai veikia įdiegtoje programoje. Naujas versijas galima atsisiųsti iš projekto puslapio.',
} satisfies Catalog['reglages']
