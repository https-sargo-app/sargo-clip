import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – inspelning pågår',
  menuNouvelEnregistrement: 'Ny inspelning',
  menuCapture: 'Skärmbild',
  menuBibliotheque: 'Bibliotek',
  menuQuitter: 'Avsluta Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Det gick inte att fånga skärmen.',
  fenetreSansNom: 'Fönster',
  choisirZone: 'Välj området att spela in.',
  aucunEcran: 'Ingen skärm att spela in.',
  choisirFenetre: 'Välj fönstret att spela in.',
  expediteurInconnu: 'Okänd avsändare.',
  operationInconnue: 'Okänd åtgärd.',
  erreurInterne: 'Något gick fel. Försök igen om en stund.',
  formatInconnu: 'Okänt format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Välj en bakgrundsbild',
  filtreImages: 'Bilder',
  telechargerCapture: 'Hämta skärmbild',
  nomCaptureDefaut: 'Skärmbild',
  filtreImagePng: 'PNG-bild',
  importerVideo: 'Importera video',
  filtreVideos: 'Videor',
  exporterVideo: 'Exportera video',
  exporterGif: 'Exportera (animerad bild)',
  exporterAudio: 'Exportera (ljud)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animerad bild',
  filtreAudio: 'Ljud',
  choisirDossierPartage: 'Välj en delningsmapp',
  choisirDossierPartageMessage:
    'Välj en synkroniserad mapp (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Undertexter',
  exporterSousTitres: 'Exportera undertexter',
  filtreSousTitres: 'SubRip-undertexter',

  // main/sources.ts
  ecranIntegre: 'Inbyggd skärm',
  ecranNumero: 'Skärm {n}',
  sourcePleinEcran: 'Helskärm · {name}',
  sourceFenetre: 'Fönster · {name}',

  // main/library.ts
  videoIntrouvable: 'Videon hittades inte.',
  dossierIntrouvable: 'Mappen hittades inte.',
  titreVide: 'Titeln får inte vara tom.',
  chapitresInvalides: 'Ogiltiga kapitel.',
  tagsInvalides: 'Ogiltiga taggar.',
  placerDansCorbeille: 'Flytta först videon till papperskorgen.',
  copieDe: 'Kopia av {title}',
  nomDossierVide: 'Ge mappen ett namn.',
  nomDossierTropLong: 'Namnet är för långt (högst {max} tecken).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Den här skärmbilden finns inte längre.',
  identifiantInvalide: 'Ogiltigt ID.',
  texteInvalide: 'Ogiltig text.',

  // main/updates.ts
  majServeurInjoignable: 'Det går inte att nå uppdateringsservern. Kontrollera anslutningen.',
  majEchec: 'Sökningen efter uppdateringar misslyckades.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkriberingen avbröts.',
  modeleOccupe: 'Vänta tills den pågående transkriberingen är klar innan du raderar modellen.',
  modeleAbsent: 'Hämta först transkriberingsmodellen.',
  transcriptionEchouee: 'Transkriberingen misslyckades.',
  telechargementModeleImpossible:
    'Hämtningen misslyckades. Kontrollera din internetanslutning och försök igen.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Hämtningen misslyckades (fel {status}).',
  modeleReponseVide: 'Hämtningen misslyckades (tomt svar).',
  modeleFichierInattendu: 'Oväntad modellfil.',
  modeleInterrompu: 'Hämtningen avbröts. Försök igen.',
  modeleAltere: 'Modellfilen {file} är skadad. Försök igen.',

  // main/whisper/engine.ts
  moteurArrete: 'Transkriberingsmotorn har stoppats.',
  transcriptionEchoueeDetail: 'Transkriberingen misslyckades: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg är inte tillgängligt för den här plattformen.',
  ffmpegEchec: 'ffmpeg misslyckades (kod {code}): {detail}',
  miniatureImpossible: 'Det gick inte att skapa miniatyren: {detail}',
  pasDeSon: 'Den här videon har inget ljud.',
  extractionSonImpossible: 'Det gick inte att extrahera ljudet: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Det gick inte att läsa videons dimensioner.',
  pasDeSousTitres: 'Den här videon har inga undertexter än.',
  policeIntrouvable: 'Typsnittet för undertexter hittades inte.',
  sousTitresInvalides: 'Ogiltiga undertexter.',

  // main/montage.ts
  montageInvalide: 'Ogiltig redigering.',
  garderUnClip: 'Behåll minst ett klipp.',
  tropDeClips: 'För många klipp.',
  clipInvalide: 'Ogiltigt klipp.',
  choisirAutreVideo: 'Välj en annan video.',
  montageEnCours: 'En redigering pågår redan.',
  montageVide: 'Redigeringen är tom.',
  clipIntrouvable: 'Ett klipp i redigeringen hittades inte.',
  montageEchec: 'Redigeringen misslyckades: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Konverteringen av videon misslyckades.',
  conversionEchoueeDetail: 'Konverteringen av videon misslyckades. {detail}',
  enregistrementInacheve: 'Inspelningen avslutades inte korrekt.',
} satisfies Catalog['principal']
