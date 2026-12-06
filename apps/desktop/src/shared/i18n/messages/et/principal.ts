import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – lindistamine käib',
  menuNouvelEnregistrement: 'Uus lindistus',
  menuCapture: 'Kuvatõmmis',
  menuBibliotheque: 'Teek',
  menuQuitter: 'Välju rakendusest Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Ekraani ei saanud jäädvustada.',
  fenetreSansNom: 'Aken',
  choisirZone: 'Vali lindistatav ala.',
  aucunEcran: 'Pole ekraani, mida lindistada.',
  choisirFenetre: 'Vali lindistatav aken.',
  expediteurInconnu: 'Tundmatu saatja.',
  operationInconnue: 'Tundmatu toiming.',
  erreurInterne: 'Midagi läks valesti. Proovi hetke pärast uuesti.',
  formatInconnu: 'Tundmatu vorming.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Vali taustapilt',
  filtreImages: 'Pildid',
  telechargerCapture: 'Laadi kuvatõmmis alla',
  nomCaptureDefaut: 'Kuvatõmmis',
  filtreImagePng: 'PNG-pilt',
  importerVideo: 'Impordi video',
  filtreVideos: 'Videod',
  exporterVideo: 'Ekspordi video',
  exporterGif: 'Ekspordi (animeeritud pilt)',
  exporterAudio: 'Ekspordi (heli)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animeeritud pilt',
  filtreAudio: 'Heli',
  choisirDossierPartage: 'Vali jagamiskaust',
  choisirDossierPartageMessage:
    'Vali sünkroonitud kaust (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Subtiitrid',
  exporterSousTitres: 'Ekspordi subtiitrid',
  filtreSousTitres: 'SubRip-subtiitrid',

  // main/sources.ts
  ecranIntegre: 'Sisseehitatud ekraan',
  ecranNumero: 'Ekraan {n}',
  sourcePleinEcran: 'Täisekraan · {name}',
  sourceFenetre: 'Aken · {name}',

  // main/library.ts
  videoIntrouvable: 'Videot ei leitud.',
  dossierIntrouvable: 'Kausta ei leitud.',
  titreVide: 'Pealkiri ei saa olla tühi.',
  chapitresInvalides: 'Sobimatud peatükid.',
  tagsInvalides: 'Sobimatud sildid.',
  placerDansCorbeille: 'Teisalda video esmalt prügikasti.',
  copieDe: '{title} (koopia)',
  nomDossierVide: 'Anna kaustale nimi.',
  nomDossierTropLong: 'Nimi on liiga pikk (kuni {max} märki).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Seda kuvatõmmist enam pole.',
  identifiantInvalide: 'Sobimatu ID.',
  texteInvalide: 'Sobimatu tekst.',

  // main/updates.ts
  majServeurInjoignable: 'Värskendusserveriga ei saa ühendust. Kontrolli võrguühendust.',
  majEchec: 'Värskenduste otsimine nurjus.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkribeerimine tühistati.',
  modeleOccupe: 'Enne mudeli kustutamist oota, kuni käimasolev transkribeerimine lõpeb.',
  modeleAbsent: 'Laadi esmalt alla transkribeerimismudel.',
  transcriptionEchouee: 'Transkribeerimine nurjus.',
  telechargementModeleImpossible:
    'Allalaadimine nurjus. Kontrolli internetiühendust ja proovi uuesti.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Allalaadimine nurjus (viga {status}).',
  modeleReponseVide: 'Allalaadimine nurjus (tühi vastus).',
  modeleFichierInattendu: 'Ootamatu mudelifail.',
  modeleInterrompu: 'Allalaadimine katkes. Proovi uuesti.',
  modeleAltere: 'Mudeli fail {file} on rikutud. Proovi uuesti.',

  // main/whisper/engine.ts
  moteurArrete: 'Transkribeerimismootor peatus.',
  transcriptionEchoueeDetail: 'Transkribeerimine nurjus: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg pole selle platvormi jaoks saadaval.',
  ffmpegEchec: 'ffmpeg nurjus (kood {code}): {detail}',
  miniatureImpossible: 'Pisipilti ei saanud luua: {detail}',
  pasDeSon: 'Sellel videol pole heli.',
  extractionSonImpossible: 'Heli ei saanud eraldada: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Video mõõtmeid ei saanud lugeda.',
  pasDeSousTitres: 'Sellel videol pole veel subtiitreid.',
  policeIntrouvable: 'Subtiitrite fonti ei leitud.',
  sousTitresInvalides: 'Sobimatud subtiitrid.',

  // main/montage.ts
  montageInvalide: 'Sobimatu montaaž.',
  garderUnClip: 'Jäta alles vähemalt üks klipp.',
  tropDeClips: 'Liiga palju klippe.',
  clipInvalide: 'Sobimatu klipp.',
  choisirAutreVideo: 'Vali mõni muu video.',
  montageEnCours: 'Montaaž on juba pooleli.',
  montageVide: 'Montaaž on tühi.',
  clipIntrouvable: 'Üht montaaži klippi ei leitud.',
  montageEchec: 'Montaaž nurjus: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Video teisendamine nurjus.',
  conversionEchoueeDetail: 'Video teisendamine nurjus. {detail}',
  enregistrementInacheve: 'Lindistamine ei lõppenud korrektselt.',
} satisfies Catalog['principal']
