import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Seaded',
  ongletGeneral: 'Üldine',
  ongletEnregistrement: 'Lindistamine',
  ongletSousTitres: 'Subtiitrid',
  ongletDonnees: 'Andmed',
  ongletAPropos: 'Teave',
  enregistrer: 'Salvesta',
  annuler: 'Tühista',
  supprimer: 'Kustuta',
  modificationsEnregistrees: 'Muudatused salvestatud',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Keel',
  langueOrdinateur: 'Arvuti keel',
  langueRedemarrage: 'Uus keel rakendub, kui Sargo Clip taaskäivitatakse.',
  redemarrerMaintenant: 'Taaskäivita kohe',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Jagamiskaust',
  partageLead:
    'Sünkroonitud kaust (OneDrive, Google Drive, Dropbox, iCloud…), kuhu „Saada minu jagamiskausta“ sinu videod kopeerib.',
  aucunDossier: 'Kausta pole valitud.',
  changerDossier: 'Muuda kausta…',
  choisirDossier: 'Vali kaust…',
  retirer: 'Eemalda',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Värskendused',
  majLead: 'Uued versioonid avaldatakse projekti GitHubi lehel.',
  majAuDemarrage: 'Otsi käivitamisel',
  majAuDemarrageAide: 'Küsitakse ainult uusima versiooni numbrit, andmeid ei saadeta.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Lindistamine',
  recLead: 'Seaded, mida rakendatakse igale uuele lindistusele.',
  qualiteVideo: 'Video kvaliteet',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: ekraani eraldusvõime, kuni 1440p. 4K annab suuremad failid.',
  compteARebours: 'Loendus',
  compteAReboursAide: 'Kolm sekundit enne algust',
  inverserCamera: 'Peegelda kaamerat',
  inverserCameraAide: 'Peegeldus mullil',
  sonOrdinateur: 'Arvuti heli',
  sonOrdinateurAide: 'Lindistatakse koos mikrofoniga (videod, muusika, teavitused)',
  surlignerClics: 'Tõsta klõpsud esile',
  surlignerClicsAideMac: 'Režiimis Ekraan või Ala. macOS küsib õigust „Sisendi jälgimine“.',
  surlignerClicsAide: 'Režiimis Ekraan või Ala: punane ring iga klõpsu juures',
  zoomClics: 'Suumi klõpsudele',
  zoomClicsAide: 'Režiimis Ekraan või Ala: montaažil pakutakse välja suume',
  masquerIcones: 'Peida töölaua ikoonid',
  masquerIconesAide: 'Lindistamise ajal, peatamisel ilmuvad tagasi',
  raccourcisTitre: 'Kiirklahvid',
  raccourciDemarrer: 'Alusta / peata',
  raccourciRepere: 'Lisa marker (lindistamise ajal)',
  raccourciCapture: 'Kuvatõmmis',
  raccourciRechercher: 'Otsi',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Subtiitrid',
  sousTitresLead: 'Transkribeerimine selles arvutis, heli välja saatmata.',
  genererAuto: 'Loo automaatselt',
  genererAutoAide: 'Kohe pärast lindistamise lõppu, kui mudel on installitud',
  langueParlee: 'Kõnekeel',
  detecter: 'Tuvasta',
  langueFr: 'Prantsuse',
  langueEn: 'Inglise',
  langueEs: 'Hispaania',
  langueDe: 'Saksa',
  langueIt: 'Itaalia',
  languePt: 'Portugali',
  langueNl: 'Hollandi',
  langueAr: 'Araabia',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkribeerimismudel kustutati',
  modeleTitre: 'Transkribeerimismudel',
  modeleLead: 'Whisper, laaditakse alla üks kord ja kasutatakse seejärel võrguühenduseta.',
  modeleTelechargement: 'Allalaadimine: {received} / {total}',
  modeleProgression: 'Mudeli allalaadimine',
  annulerTelechargement: 'Tühista allalaadimine',
  modeleInstalle: 'Installitud · {size}',
  supprimerModele: 'Kustuta mudel…',
  modeleNonInstalle: 'Pole installitud · allalaaditav {size}',
  telechargerModele: 'Laadi mudel alla',
  supprimerModeleTitre: 'Kas kustutada transkribeerimismudel?',
  supprimerModeleTexte:
    'Juba loodud subtiitrid säilivad. Uute videote transkribeerimiseks tuleb mudel ({size}) uuesti alla laadida.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Salvestusruum',
  stockageLead: 'Sinu videod jäävad sellesse arvutisse.',
  stockageUtilise: {
    one: '{size} kasutatud · {count} video',
    other: '{size} kasutatud · {count} videot',
  },
  ouvrirDossier: 'Ava kaust',
  conservationTitre: 'Säilitamine',
  conservationLead:
    'Arhiveeritud videod liiguvad pärast seda perioodi prügikasti ja kustutatakse 30 päeva hiljem.',
  conservationLabel: 'Arhiveeritud videote säilitamine',
  conservation6Mois: '6 kuud',
  conservation1An: '1 aasta',
  conservation2Ans: '2 aastat',
  conservationJamais: 'Mitte kunagi',

  // screens/reglages/Reglages.tsx — About
  version: 'Versioon {version}',
  licenceTexte:
    'Vaba ja tasuta rakendus, mille Sargo Digital on avaldanud Apache 2.0 litsentsi alusel.',
  redemarrerInstaller: 'Taaskäivita ja installi',
  ouvrirPageProjet: 'Ava projekti leht',
  rechercherMaj: 'Otsi värskendusi',
  licencesTitre: 'Litsentsid ja lähtekood',
  licencesLead:
    'Sargo Clip põhineb vabal tarkvaral, sealhulgas Electron, FFmpeg (GPL-litsents) ja ONNX Runtime. Saadaval on nii rakenduse kui ka FFmpegi lähtekood.',
  voirLicences: 'Kuva litsentsid',
  codeSource: 'Lähtekood',
  confidentialiteTitre: 'Privaatsus',
  confidentialiteLead:
    'Pole kontot ega kasutusstatistikat. Sinu videod, transkriptsioonid ja seaded jäävad sellesse arvutisse. Internetti kasutatakse ainult transkribeerimismudeli allalaadimiseks (kui sa nõustud) ja värskenduste otsimiseks (saab välja lülitada).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Pärast käivitamist pole värskendusi otsitud.',
  majEtatRecherche: 'Uue versiooni otsimine…',
  majEtatAJour: 'Sul on uusim versioon.',
  majEtatDisponible: 'Versioon {version} on saadaval, allalaadimine…',
  majEtatTelechargement: 'Versiooni {version} allalaadimine: {percent}%',
  majEtatPrete: 'Versioon {version} on valmis. Installimiseks taaskäivita.',
  majEtatNonPrisEnCharge:
    'Automaatsed värskendused on saadaval installitud rakenduses. Uued versioonid saab alla laadida projekti lehelt.',
} satisfies Catalog['reglages']
