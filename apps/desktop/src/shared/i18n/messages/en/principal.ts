import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — recording',
  menuNouvelEnregistrement: 'New recording',
  menuCapture: 'Screenshot',
  menuBibliotheque: 'Library',
  menuQuitter: 'Quit Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Couldn’t capture the screen.',
  fenetreSansNom: 'Window',
  choisirZone: 'Choose the area to record.',
  aucunEcran: 'No screen to record.',
  choisirFenetre: 'Choose the window to record.',
  expediteurInconnu: 'Unknown sender.',
  operationInconnue: 'Unknown operation.',
  erreurInterne: 'Something went wrong. Try again in a moment.',
  formatInconnu: 'Unknown format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Choose a background image',
  filtreImages: 'Images',
  telechargerCapture: 'Download screenshot',
  nomCaptureDefaut: 'Screenshot',
  filtreImagePng: 'PNG image',
  importerVideo: 'Import a video',
  filtreVideos: 'Videos',
  exporterVideo: 'Export video',
  exporterGif: 'Export (animated image)',
  exporterAudio: 'Export (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animated image',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Choose a sharing folder',
  choisirDossierPartageMessage:
    'Choose a synced folder (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Captions',
  exporterSousTitres: 'Export captions',
  filtreSousTitres: 'SubRip captions',

  // main/sources.ts
  ecranIntegre: 'Built-in display',
  ecranNumero: 'Display {n}',
  sourcePleinEcran: 'Full screen · {name}',
  sourceFenetre: 'Window · {name}',

  // main/library.ts
  videoIntrouvable: 'Video not found.',
  dossierIntrouvable: 'Folder not found.',
  titreVide: 'The title can’t be empty.',
  chapitresInvalides: 'Invalid chapters.',
  tagsInvalides: 'Invalid tags.',
  placerDansCorbeille: 'Move the video to the trash first.',
  copieDe: 'Copy of {title}',
  nomDossierVide: 'Give the folder a name.',
  nomDossierTropLong: 'Name too long ({max} characters max).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'This screenshot no longer exists.',
  identifiantInvalide: 'Invalid ID.',
  texteInvalide: 'Invalid text.',

  // main/updates.ts
  majServeurInjoignable: 'Can’t reach the update server. Check your connection.',
  majEchec: 'Checking for updates failed.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transcription canceled.',
  modeleOccupe: 'Wait for the current transcription to finish before removing the model.',
  modeleAbsent: 'Download the transcription model first.',
  transcriptionEchouee: 'Transcription failed.',
  telechargementModeleImpossible:
    'Download failed. Check your internet connection and try again.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Download failed (error {status}).',
  modeleReponseVide: 'Download failed (empty response).',
  modeleFichierInattendu: 'Unexpected model file.',
  modeleInterrompu: 'Download interrupted. Try again.',
  modeleAltere: 'The model file {file} is corrupted. Try again.',

  // main/whisper/engine.ts
  moteurArrete: 'The transcription engine stopped.',
  transcriptionEchoueeDetail: 'Transcription failed: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg isn’t available for this platform.',
  ffmpegEchec: 'ffmpeg failed (code {code}): {detail}',
  miniatureImpossible: 'Couldn’t create the thumbnail: {detail}',
  pasDeSon: 'This video has no sound.',
  extractionSonImpossible: 'Couldn’t extract the sound: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Couldn’t read the video dimensions.',
  pasDeSousTitres: 'This video doesn’t have captions yet.',
  policeIntrouvable: 'Caption font not found.',
  sousTitresInvalides: 'Invalid captions.',

  // main/montage.ts
  montageInvalide: 'Invalid edit.',
  garderUnClip: 'Keep at least one clip.',
  tropDeClips: 'Too many clips.',
  clipInvalide: 'Invalid clip.',
  choisirAutreVideo: 'Choose another video.',
  montageEnCours: 'An edit is already in progress.',
  montageVide: 'The edit is empty.',
  clipIntrouvable: 'A clip in the edit can’t be found.',
  montageEchec: 'Editing failed: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Video conversion failed.',
  conversionEchoueeDetail: 'Video conversion failed. {detail}',
  enregistrementInacheve: 'The recording didn’t finish properly.',
} satisfies Catalog['principal']
