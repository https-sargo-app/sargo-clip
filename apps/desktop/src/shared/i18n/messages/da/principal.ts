import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – optager',
  menuNouvelEnregistrement: 'Ny optagelse',
  menuCapture: 'Skærmbillede',
  menuBibliotheque: 'Bibliotek',
  menuQuitter: 'Afslut Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Kunne ikke tage et billede af skærmen.',
  fenetreSansNom: 'Vindue',
  choisirZone: 'Vælg det område, der skal optages.',
  aucunEcran: 'Ingen skærm at optage.',
  choisirFenetre: 'Vælg det vindue, der skal optages.',
  expediteurInconnu: 'Ukendt afsender.',
  operationInconnue: 'Ukendt handling.',
  erreurInterne: 'Der opstod en fejl. Prøv igen om lidt.',
  formatInconnu: 'Ukendt format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Vælg et baggrundsbillede',
  filtreImages: 'Billeder',
  telechargerCapture: 'Hent skærmbillede',
  nomCaptureDefaut: 'Skærmbillede',
  filtreImagePng: 'PNG-billede',
  importerVideo: 'Importér video',
  filtreVideos: 'Videoer',
  exporterVideo: 'Eksportér video',
  exporterGif: 'Eksportér (animeret billede)',
  exporterAudio: 'Eksportér (lyd)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animeret billede',
  filtreAudio: 'Lyd',
  choisirDossierPartage: 'Vælg en delingsmappe',
  choisirDossierPartageMessage:
    'Vælg en synkroniseret mappe (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Undertekster',
  exporterSousTitres: 'Eksportér undertekster',
  filtreSousTitres: 'SubRip-undertekster',

  // main/sources.ts
  ecranIntegre: 'Indbygget skærm',
  ecranNumero: 'Skærm {n}',
  sourcePleinEcran: 'Fuld skærm · {name}',
  sourceFenetre: 'Vindue · {name}',

  // main/library.ts
  videoIntrouvable: 'Videoen blev ikke fundet.',
  dossierIntrouvable: 'Mappen blev ikke fundet.',
  titreVide: 'Titlen må ikke være tom.',
  chapitresInvalides: 'Ugyldige kapitler.',
  tagsInvalides: 'Ugyldige tags.',
  placerDansCorbeille: 'Flyt først videoen til papirkurven.',
  copieDe: 'Kopi af {title}',
  nomDossierVide: 'Giv mappen et navn.',
  nomDossierTropLong: 'Navnet er for langt (højst {max} tegn).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Dette skærmbillede findes ikke længere.',
  identifiantInvalide: 'Ugyldigt id.',
  texteInvalide: 'Ugyldig tekst.',

  // main/updates.ts
  majServeurInjoignable: 'Kan ikke få forbindelse til opdateringsserveren. Tjek forbindelsen.',
  majEchec: 'Søgningen efter opdateringer mislykkedes.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transskriptionen er annulleret.',
  modeleOccupe: 'Vent, til den igangværende transskription er færdig, før du sletter modellen.',
  modeleAbsent: 'Hent først transskriptionsmodellen.',
  transcriptionEchouee: 'Transskriptionen mislykkedes.',
  telechargementModeleImpossible:
    'Download mislykkedes. Tjek din internetforbindelse, og prøv igen.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Download mislykkedes (fejl {status}).',
  modeleReponseVide: 'Download mislykkedes (tomt svar).',
  modeleFichierInattendu: 'Uventet modelfil.',
  modeleInterrompu: 'Download afbrudt. Prøv igen.',
  modeleAltere: 'Modelfilen {file} er beskadiget. Prøv igen.',

  // main/whisper/engine.ts
  moteurArrete: 'Transskriptionsmotoren er stoppet.',
  transcriptionEchoueeDetail: 'Transskriptionen mislykkedes: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg er ikke tilgængelig til denne platform.',
  ffmpegEchec: 'ffmpeg mislykkedes (kode {code}): {detail}',
  miniatureImpossible: 'Kunne ikke oprette miniaturen: {detail}',
  pasDeSon: 'Denne video har ingen lyd.',
  extractionSonImpossible: 'Kunne ikke udtrække lyden: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Videoens dimensioner kunne ikke læses.',
  pasDeSousTitres: 'Denne video har endnu ingen undertekster.',
  policeIntrouvable: 'Skrifttypen til undertekster blev ikke fundet.',
  sousTitresInvalides: 'Ugyldige undertekster.',

  // main/montage.ts
  montageInvalide: 'Ugyldig redigering.',
  garderUnClip: 'Behold mindst ét klip.',
  tropDeClips: 'For mange klip.',
  clipInvalide: 'Ugyldigt klip.',
  choisirAutreVideo: 'Vælg en anden video.',
  montageEnCours: 'En redigering er allerede i gang.',
  montageVide: 'Redigeringen er tom.',
  clipIntrouvable: 'Et klip i redigeringen blev ikke fundet.',
  montageEchec: 'Redigeringen mislykkedes: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Konverteringen af videoen mislykkedes.',
  conversionEchoueeDetail: 'Konverteringen af videoen mislykkedes. {detail}',
  enregistrementInacheve: 'Optagelsen blev ikke afsluttet korrekt.',
} satisfies Catalog['principal']
