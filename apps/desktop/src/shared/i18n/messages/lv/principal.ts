import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – notiek ierakstīšana',
  menuNouvelEnregistrement: 'Jauns ieraksts',
  menuCapture: 'Ekrānuzņēmums',
  menuBibliotheque: 'Bibliotēka',
  menuQuitter: 'Iziet no Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Neizdevās uzņemt ekrānu.',
  fenetreSansNom: 'Logs',
  choisirZone: 'Izvēlieties ierakstāmo apgabalu.',
  aucunEcran: 'Nav ekrāna, ko ierakstīt.',
  choisirFenetre: 'Izvēlieties ierakstāmo logu.',
  expediteurInconnu: 'Nezināms sūtītājs.',
  operationInconnue: 'Nezināma darbība.',
  erreurInterne: 'Radās kļūda. Pēc brīža mēģiniet vēlreiz.',
  formatInconnu: 'Nezināms formāts.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Izvēlieties fona attēlu',
  filtreImages: 'Attēli',
  telechargerCapture: 'Lejupielādēt ekrānuzņēmumu',
  nomCaptureDefaut: 'Ekrānuzņēmums',
  filtreImagePng: 'PNG attēls',
  importerVideo: 'Importēt video',
  filtreVideos: 'Video',
  exporterVideo: 'Eksportēt video',
  exporterGif: 'Eksportēt (animēts attēls)',
  exporterAudio: 'Eksportēt (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animēts attēls',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Izvēlieties kopīgošanas mapi',
  choisirDossierPartageMessage:
    'Izvēlieties sinhronizētu mapi (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Subtitri',
  exporterSousTitres: 'Eksportēt subtitrus',
  filtreSousTitres: 'SubRip subtitri',

  // main/sources.ts
  ecranIntegre: 'Iebūvētais ekrāns',
  ecranNumero: 'Ekrāns {n}',
  sourcePleinEcran: 'Pilnekrāns · {name}',
  sourceFenetre: 'Logs · {name}',

  // main/library.ts
  videoIntrouvable: 'Video nav atrasts.',
  dossierIntrouvable: 'Mape nav atrasta.',
  titreVide: 'Nosaukums nevar būt tukšs.',
  chapitresInvalides: 'Nederīgas nodaļas.',
  tagsInvalides: 'Nederīgas birkas.',
  placerDansCorbeille: 'Vispirms pārvietojiet video uz atkritni.',
  copieDe: '{title} (kopija)',
  nomDossierVide: 'Piešķiriet mapei nosaukumu.',
  nomDossierTropLong: 'Nosaukums ir pārāk garš (ne vairāk kā {max} rakstzīmes).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Šis ekrānuzņēmums vairs nepastāv.',
  identifiantInvalide: 'Nederīgs ID.',
  texteInvalide: 'Nederīgs teksts.',

  // main/updates.ts
  majServeurInjoignable: 'Nevar sazināties ar atjauninājumu serveri. Pārbaudiet savienojumu.',
  majEchec: 'Atjauninājumu meklēšana neizdevās.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripcija atcelta.',
  modeleOccupe: 'Pirms modeļa dzēšanas pagaidiet, līdz pašreizējā transkripcija beigsies.',
  modeleAbsent: 'Vispirms lejupielādējiet transkripcijas modeli.',
  transcriptionEchouee: 'Transkripcija neizdevās.',
  telechargementModeleImpossible:
    'Lejupielāde neizdevās. Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Lejupielāde neizdevās (kļūda {status}).',
  modeleReponseVide: 'Lejupielāde neizdevās (tukša atbilde).',
  modeleFichierInattendu: 'Negaidīts modeļa fails.',
  modeleInterrompu: 'Lejupielāde pārtraukta. Mēģiniet vēlreiz.',
  modeleAltere: 'Modeļa fails {file} ir bojāts. Mēģiniet vēlreiz.',

  // main/whisper/engine.ts
  moteurArrete: 'Transkripcijas dzinējs apstājās.',
  transcriptionEchoueeDetail: 'Transkripcija neizdevās: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg šai platformai nav pieejams.',
  ffmpegEchec: 'ffmpeg kļūda (kods {code}): {detail}',
  miniatureImpossible: 'Neizdevās izveidot sīktēlu: {detail}',
  pasDeSon: 'Šim video nav skaņas.',
  extractionSonImpossible: 'Neizdevās izgūt skaņu: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Neizdevās nolasīt video izmērus.',
  pasDeSousTitres: 'Šim video vēl nav subtitru.',
  policeIntrouvable: 'Subtitru fonts nav atrasts.',
  sousTitresInvalides: 'Nederīgi subtitri.',

  // main/montage.ts
  montageInvalide: 'Nederīga montāža.',
  garderUnClip: 'Paturiet vismaz vienu klipu.',
  tropDeClips: 'Pārāk daudz klipu.',
  clipInvalide: 'Nederīgs klips.',
  choisirAutreVideo: 'Izvēlieties citu video.',
  montageEnCours: 'Montāža jau notiek.',
  montageVide: 'Montāža ir tukša.',
  clipIntrouvable: 'Viens no montāžas klipiem nav atrasts.',
  montageEchec: 'Montāža neizdevās: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Video konvertēšana neizdevās.',
  conversionEchoueeDetail: 'Video konvertēšana neizdevās. {detail}',
  enregistrementInacheve: 'Ieraksts netika pareizi pabeigts.',
} satisfies Catalog['principal']
