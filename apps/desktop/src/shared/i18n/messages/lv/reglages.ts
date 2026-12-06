import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Iestatījumi',
  ongletGeneral: 'Vispārīgi',
  ongletEnregistrement: 'Ierakstīšana',
  ongletSousTitres: 'Subtitri',
  ongletDonnees: 'Dati',
  ongletAPropos: 'Par',
  enregistrer: 'Saglabāt',
  annuler: 'Atcelt',
  supprimer: 'Dzēst',
  modificationsEnregistrees: 'Izmaiņas saglabātas',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Valoda',
  langueOrdinateur: 'Datora valoda',
  langueRedemarrage: 'Jaunā valoda tiks lietota pēc Sargo Clip restartēšanas.',
  redemarrerMaintenant: 'Restartēt tagad',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Kopīgošanas mape',
  partageLead:
    'Sinhronizēta mape (OneDrive, Google Drive, Dropbox, iCloud…), kurā „Sūtīt uz manu kopīgošanas mapi” kopē jūsu video.',
  aucunDossier: 'Nav izvēlēta neviena mape.',
  changerDossier: 'Mainīt mapi…',
  choisirDossier: 'Izvēlēties mapi…',
  retirer: 'Noņemt',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Atjauninājumi',
  majLead: 'Jaunās versijas tiek publicētas projekta GitHub lapā.',
  majAuDemarrage: 'Meklēt startēšanas laikā',
  majAuDemarrageAide: 'Tiek pieprasīts tikai jaunākās versijas numurs; dati netiek sūtīti.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Ierakstīšana',
  recLead: 'Iestatījumi, kas tiek lietoti katram jaunam ierakstam.',
  qualiteVideo: 'Video kvalitāte',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: ekrāna izšķirtspēja, līdz 1440p. 4K rada lielākus failus.',
  compteARebours: 'Atpakaļskaitīšana',
  compteAReboursAide: 'Trīs sekundes pirms sākuma',
  inverserCamera: 'Spoguļot kameru',
  inverserCameraAide: 'Spoguļattēls burbulī',
  sonOrdinateur: 'Datora skaņa',
  sonOrdinateurAide: 'Tiek ierakstīta kopā ar mikrofonu (video, mūzika, paziņojumi)',
  surlignerClics: 'Izcelt klikšķus',
  surlignerClicsAideMac: 'Režīmā Ekrāns vai Apgabals. macOS pieprasa atļauju „Ievades uzraudzība”.',
  surlignerClicsAide: 'Režīmā Ekrāns vai Apgabals: sarkans aplis pie katra klikšķa',
  zoomClics: 'Tuvināt klikšķu vietas',
  zoomClicsAide: 'Režīmā Ekrāns vai Apgabals: montāžā tiek ieteikti tuvinājumi',
  masquerIcones: 'Paslēpt darbvirsmas ikonas',
  masquerIconesAide: 'Ierakstīšanas laikā; pēc apturēšanas tās atgriežas',
  raccourcisTitre: 'Īsinājumtaustiņi',
  raccourciDemarrer: 'Sākt / apturēt',
  raccourciRepere: 'Pievienot atzīmi (ierakstīšanas laikā)',
  raccourciCapture: 'Ekrānuzņēmums',
  raccourciRechercher: 'Meklēt',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Subtitri',
  sousTitresLead: 'Transkripcija šajā datorā, nesūtot audio.',
  genererAuto: 'Ģenerēt automātiski',
  genererAutoAide: 'Tiklīdz ieraksts beidzas, ja modelis ir instalēts',
  langueParlee: 'Runātā valoda',
  detecter: 'Noteikt',
  langueFr: 'Franču',
  langueEn: 'Angļu',
  langueEs: 'Spāņu',
  langueDe: 'Vācu',
  langueIt: 'Itāļu',
  languePt: 'Portugāļu',
  langueNl: 'Holandiešu',
  langueAr: 'Arābu',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkripcijas modelis izdzēsts',
  modeleTitre: 'Transkripcijas modelis',
  modeleLead: 'Whisper, lejupielādēts vienreiz un pēc tam izmantots bezsaistē.',
  modeleTelechargement: 'Lejupielādē: {received} no {total}',
  modeleProgression: 'Modeļa lejupielāde',
  annulerTelechargement: 'Atcelt lejupielādi',
  modeleInstalle: 'Instalēts · {size}',
  supprimerModele: 'Dzēst modeli…',
  modeleNonInstalle: 'Nav instalēts · jālejupielādē {size}',
  telechargerModele: 'Lejupielādēt modeli',
  supprimerModeleTitre: 'Vai dzēst transkripcijas modeli?',
  supprimerModeleTexte:
    'Jau izveidotie subtitri tiek saglabāti. Lai transkribētu jaunus video, modelis ({size}) būs jālejupielādē vēlreiz.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Krātuve',
  stockageLead: 'Jūsu video paliek šajā datorā.',
  stockageUtilise: {
    zero: 'Izmantots: {size} · {count} video',
    one: 'Izmantots: {size} · {count} video',
    other: 'Izmantots: {size} · {count} video',
  },
  ouvrirDossier: 'Atvērt mapi',
  conservationTitre: 'Glabāšana',
  conservationLead:
    'Arhivētie video pēc šī perioda tiek pārvietoti uz atkritni un pēc 30 dienām izdzēsti.',
  conservationLabel: 'Arhivēto video glabāšana',
  conservation6Mois: '6 mēneši',
  conservation1An: '1 gads',
  conservation2Ans: '2 gadi',
  conservationJamais: 'Nekad',

  // screens/reglages/Reglages.tsx — About
  version: 'Versija {version}',
  licenceTexte: 'Brīva un bezmaksas lietotne, ko Sargo Digital publicējis ar Apache 2.0 licenci.',
  redemarrerInstaller: 'Restartēt un instalēt',
  ouvrirPageProjet: 'Atvērt projekta lapu',
  rechercherMaj: 'Meklēt atjauninājumus',
  licencesTitre: 'Licences un pirmkods',
  licencesLead:
    'Sargo Clip izmanto brīvo programmatūru, tostarp Electron, FFmpeg (GPL licence) un ONNX Runtime. Lietotnes un FFmpeg pirmkods ir pieejams.',
  voirLicences: 'Skatīt licences',
  codeSource: 'Pirmkods',
  confidentialiteTitre: 'Privātums',
  confidentialiteLead:
    'Nav konta, nav lietojuma statistikas. Jūsu video, transkripcijas un iestatījumi paliek šajā datorā. Internets tiek izmantots tikai transkripcijas modeļa lejupielādei (ja piekrītat) un atjauninājumu meklēšanai (var izslēgt).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Kopš startēšanas atjauninājumi nav meklēti.',
  majEtatRecherche: 'Meklē jaunu versiju…',
  majEtatAJour: 'Jums ir jaunākā versija.',
  majEtatDisponible: 'Pieejama versija {version}, notiek lejupielāde…',
  majEtatTelechargement: 'Lejupielādē versiju {version}: {percent}%',
  majEtatPrete: 'Versija {version} ir gatava. Restartējiet, lai to instalētu.',
  majEtatNonPrisEnCharge:
    'Automātiskie atjauninājumi ir pieejami instalētajā lietotnē. Jaunās versijas var lejupielādēt projekta lapā.',
} satisfies Catalog['reglages']
