import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Settings',
  ongletGeneral: 'General',
  ongletEnregistrement: 'Recording',
  ongletSousTitres: 'Captions',
  ongletDonnees: 'Data',
  ongletAPropos: 'About',
  enregistrer: 'Save',
  annuler: 'Cancel',
  supprimer: 'Delete',
  modificationsEnregistrees: 'Changes saved',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Language',
  langueOrdinateur: 'Computer language',
  langueRedemarrage: 'The new language applies when Sargo Clip restarts.',
  redemarrerMaintenant: 'Restart now',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Sharing folder',
  partageLead:
    'A synced folder (OneDrive, Google Drive, Dropbox, iCloud…) where “Send to my sharing folder” copies your videos.',
  aucunDossier: 'No folder selected.',
  changerDossier: 'Change folder…',
  choisirDossier: 'Choose a folder…',
  retirer: 'Remove',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Updates',
  majLead: 'New versions are published on the project’s GitHub page.',
  majAuDemarrage: 'Check at startup',
  majAuDemarrageAide: 'Only the latest version number is requested; no data is sent.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Recording',
  recLead: 'Applied to every new recording.',
  qualiteVideo: 'Video quality',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: your screen’s resolution, up to 1440p. 4K produces larger files.',
  compteARebours: 'Countdown',
  compteAReboursAide: 'Three seconds before recording starts',
  inverserCamera: 'Flip camera',
  inverserCameraAide: 'Mirror the camera bubble',
  sonOrdinateur: 'Computer audio',
  sonOrdinateurAide: 'Recorded along with the mic (videos, music, notifications)',
  surlignerClics: 'Highlight clicks',
  surlignerClicsAideMac: 'In Screen or Area mode. macOS asks for “Input Monitoring” permission.',
  surlignerClicsAide: 'In Screen or Area mode: a red circle on every click',
  zoomClics: 'Zoom on clicks',
  zoomClicsAide: 'In Screen or Area mode: zooms are suggested when editing',
  masquerIcones: 'Hide desktop icons',
  masquerIconesAide: 'While recording; they come back when you stop',
  raccourcisTitre: 'Keyboard shortcuts',
  raccourciDemarrer: 'Start / stop',
  raccourciRepere: 'Add a marker (while recording)',
  raccourciCapture: 'Screenshot',
  raccourciRechercher: 'Search',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Captions',
  sousTitresLead: 'Transcribed on this computer, without sending the audio.',
  genererAuto: 'Generate automatically',
  genererAutoAide: 'As soon as a recording ends, once the model is installed',
  langueParlee: 'Spoken language',
  detecter: 'Detect',
  langueFr: 'French',
  langueEn: 'English',
  langueEs: 'Spanish',
  langueDe: 'German',
  langueIt: 'Italian',
  languePt: 'Portuguese',
  langueNl: 'Dutch',
  langueAr: 'Arabic',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transcription model deleted',
  modeleTitre: 'Transcription model',
  modeleLead: 'Whisper, downloaded once and then used offline.',
  modeleTelechargement: 'Downloading: {received} of {total}',
  modeleProgression: 'Model download',
  annulerTelechargement: 'Cancel download',
  modeleInstalle: 'Installed · {size}',
  supprimerModele: 'Delete model…',
  modeleNonInstalle: 'Not installed · {size} to download',
  telechargerModele: 'Download model',
  supprimerModeleTitre: 'Delete the transcription model?',
  supprimerModeleTexte:
    'Existing captions are kept. You’ll need to download the model again ({size}) to transcribe new videos.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Storage',
  stockageLead: 'Your videos stay on this computer.',
  stockageUtilise: {
    one: '{size} used · {count} video',
    other: '{size} used · {count} videos',
  },
  ouvrirDossier: 'Open folder',
  conservationTitre: 'Retention',
  conservationLead:
    'Archived videos move to the trash after this period, then are deleted 30 days later.',
  conservationLabel: 'Archived video retention',
  conservation6Mois: '6 months',
  conservation1An: '1 year',
  conservation2Ans: '2 years',
  conservationJamais: 'Never',

  // screens/reglages/Reglages.tsx — About
  version: 'Version {version}',
  licenceTexte: 'Free and open-source app, published by Sargo Digital under the Apache 2.0 license.',
  creePar: 'Made by Sargo Digital',
  telechargezLeVotre: 'Get yours for free',
  redemarrerInstaller: 'Restart and install',
  ouvrirPageProjet: 'Open project page',
  rechercherMaj: 'Check for updates',
  licencesTitre: 'Licenses and source code',
  licencesLead:
    'Sargo Clip is built on open-source software, including Electron, FFmpeg (GPL license), and ONNX Runtime. The source code of the app and of FFmpeg is available.',
  voirLicences: 'View licenses',
  codeSource: 'Source code',
  confidentialiteTitre: 'Privacy',
  confidentialiteLead:
    'No account, no usage statistics. Your videos, transcripts, and settings stay on this computer. The internet is only used to download the transcription model (if you agree) and to check for updates (can be turned off).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'No update check since startup.',
  majEtatRecherche: 'Checking for a new version…',
  majEtatAJour: 'You have the latest version.',
  majEtatDisponible: 'Version {version} available, downloading…',
  majEtatTelechargement: 'Downloading version {version}: {percent}%',
  majEtatPrete: 'Version {version} is ready. Restart to install it.',
  majEtatNonPrisEnCharge:
    'Automatic updates are available in the installed app. New versions can be downloaded from the project page.',
} satisfies Catalog['reglages']
