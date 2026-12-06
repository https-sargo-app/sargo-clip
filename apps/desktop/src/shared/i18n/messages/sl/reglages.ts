import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Nastavitve',
  ongletGeneral: 'Splošno',
  ongletEnregistrement: 'Snemanje',
  ongletSousTitres: 'Podnapisi',
  ongletDonnees: 'Podatki',
  ongletAPropos: 'O programu',
  enregistrer: 'Shrani',
  annuler: 'Prekliči',
  supprimer: 'Izbriši',
  modificationsEnregistrees: 'Spremembe shranjene',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Jezik',
  langueOrdinateur: 'Jezik računalnika',
  langueRedemarrage: 'Novi jezik začne veljati ob ponovnem zagonu programa Sargo Clip.',
  redemarrerMaintenant: 'Znova zaženi zdaj',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Mapa za skupno rabo',
  partageLead:
    'Sinhronizirana mapa (OneDrive, Google Drive, Dropbox, iCloud…), v katero ukaz „Pošlji v mojo mapo za skupno rabo“ kopira vaše videe.',
  aucunDossier: 'Mapa ni izbrana.',
  changerDossier: 'Zamenjaj mapo…',
  choisirDossier: 'Izberi mapo…',
  retirer: 'Odstrani',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Posodobitve',
  majLead: 'Nove različice so objavljene na strani projekta v GitHubu.',
  majAuDemarrage: 'Preveri ob zagonu',
  majAuDemarrageAide: 'Zahteva se samo številka najnovejše različice; noben podatek se ne pošlje.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Snemanje',
  recLead: 'Nastavitve, ki veljajo za vsako novo snemanje.',
  qualiteVideo: 'Kakovost videa',
  qualiteAuto: 'Samodejno',
  qualiteAide: 'Samodejno: ločljivost zaslona, do 1440p. 4K ustvari večje datoteke.',
  compteARebours: 'Odštevanje',
  compteAReboursAide: 'Tri sekunde pred začetkom',
  inverserCamera: 'Zrcali kamero',
  inverserCameraAide: 'Zrcaljenje slike v mehurčku',
  sonOrdinateur: 'Zvok računalnika',
  sonOrdinateurAide: 'Posnet skupaj z mikrofonom (videi, glasba, obvestila)',
  surlignerClics: 'Poudari klike',
  surlignerClicsAideMac: 'V načinu Zaslon ali Območje. macOS zahteva dovoljenje „Nadzor vnosa“.',
  surlignerClicsAide: 'V načinu Zaslon ali Območje: rdeč krog ob vsakem kliku',
  zoomClics: 'Povečava ob klikih',
  zoomClicsAide: 'V načinu Zaslon ali Območje: povečave, predlagane pri montaži',
  masquerIcones: 'Skrij ikone na namizju',
  masquerIconesAide: 'Med snemanjem; po ustavitvi se vrnejo',
  raccourcisTitre: 'Bližnjice na tipkovnici',
  raccourciDemarrer: 'Začni / ustavi',
  raccourciRepere: 'Dodaj zaznamek (med snemanjem)',
  raccourciCapture: 'Posnetek zaslona',
  raccourciRechercher: 'Išči',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Podnapisi',
  sousTitresLead: 'Prepis v tem računalniku, brez pošiljanja zvoka.',
  genererAuto: 'Ustvari samodejno',
  genererAutoAide: 'Takoj po koncu snemanja, ko je model nameščen',
  langueParlee: 'Govorjeni jezik',
  detecter: 'Zaznaj',
  langueFr: 'Francoščina',
  langueEn: 'Angleščina',
  langueEs: 'Španščina',
  langueDe: 'Nemščina',
  langueIt: 'Italijanščina',
  languePt: 'Portugalščina',
  langueNl: 'Nizozemščina',
  langueAr: 'Arabščina',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Model za prepis izbrisan',
  modeleTitre: 'Model za prepis',
  modeleLead: 'Whisper, prenesen samo enkrat in nato uporabljen brez povezave.',
  modeleTelechargement: 'Prenašanje: {received} od {total}',
  modeleProgression: 'Prenašanje modela',
  annulerTelechargement: 'Prekliči prenos',
  modeleInstalle: 'Nameščen · {size}',
  supprimerModele: 'Izbriši model…',
  modeleNonInstalle: 'Ni nameščen · {size} za prenos',
  telechargerModele: 'Prenesi model',
  supprimerModeleTitre: 'Želite izbrisati model za prepis?',
  supprimerModeleTexte:
    'Že ustvarjeni podnapisi se ohranijo. Za prepis novih videov boste morali model znova prenesti ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Shramba',
  stockageLead: 'Vaši videi ostanejo v tem računalniku.',
  stockageUtilise: {
    one: 'Porabljeno {size} · {count} video',
    two: 'Porabljeno {size} · {count} videa',
    few: 'Porabljeno {size} · {count} videi',
    other: 'Porabljeno {size} · {count} videov',
  },
  ouvrirDossier: 'Odpri mapo',
  conservationTitre: 'Hramba',
  conservationLead:
    'Arhivirani videi se po tem obdobju premaknejo v koš in 30 dni pozneje izbrišejo.',
  conservationLabel: 'Hramba arhiviranih videov',
  conservation6Mois: '6 mesecev',
  conservation1An: '1 leto',
  conservation2Ans: '2 leti',
  conservationJamais: 'Nikoli',

  // screens/reglages/Reglages.tsx — About
  version: 'Različica {version}',
  licenceTexte: 'Prost in brezplačen program, ki ga Sargo Digital objavlja pod licenco Apache 2.0.',
  redemarrerInstaller: 'Znova zaženi in namesti',
  ouvrirPageProjet: 'Odpri stran projekta',
  rechercherMaj: 'Preveri posodobitve',
  licencesTitre: 'Licence in izvorna koda',
  licencesLead:
    'Sargo Clip uporablja prosto programje, med drugim Electron, FFmpeg (licenca GPL) in ONNX Runtime. Izvorna koda programa in programa FFmpeg je na voljo.',
  voirLicences: 'Prikaži licence',
  codeSource: 'Izvorna koda',
  confidentialiteTitre: 'Zasebnost',
  confidentialiteLead:
    'Brez računa, brez statistike uporabe. Vaši videi, prepisi in nastavitve ostanejo v tem računalniku. Internet se uporablja samo za prenos modela za prepis (če se strinjate) in za iskanje posodobitev (to lahko izklopite).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Od zagona se posodobitve niso preverjale.',
  majEtatRecherche: 'Iskanje nove različice…',
  majEtatAJour: 'Imate najnovejšo različico.',
  majEtatDisponible: 'Na voljo je različica {version}, prenašanje…',
  majEtatTelechargement: 'Prenašanje različice {version}: {percent} %',
  majEtatPrete: 'Različica {version} je pripravljena. Znova zaženite program, da jo namestite.',
  majEtatNonPrisEnCharge:
    'Samodejne posodobitve so na voljo v nameščenem programu. Nove različice lahko prenesete s strani projekta.',
} satisfies Catalog['reglages']
