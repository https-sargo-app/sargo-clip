import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – opname bezig',
  menuNouvelEnregistrement: 'Nieuwe opname',
  menuCapture: 'Schermafbeelding',
  menuBibliotheque: 'Bibliotheek',
  menuQuitter: 'Sargo Clip afsluiten',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Kan het scherm niet vastleggen.',
  fenetreSansNom: 'Venster',
  choisirZone: 'Kies het op te nemen gebied.',
  aucunEcran: 'Geen scherm om op te nemen.',
  choisirFenetre: 'Kies het op te nemen venster.',
  expediteurInconnu: 'Onbekende afzender.',
  operationInconnue: 'Onbekende actie.',
  erreurInterne: 'Er is iets misgegaan. Probeer het zo opnieuw.',
  formatInconnu: 'Onbekende indeling.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Kies een achtergrondafbeelding',
  filtreImages: 'Afbeeldingen',
  telechargerCapture: 'Schermafbeelding downloaden',
  nomCaptureDefaut: 'Schermafbeelding',
  filtreImagePng: 'PNG-afbeelding',
  importerVideo: 'Video importeren',
  filtreVideos: 'Video’s',
  exporterVideo: 'Video exporteren',
  exporterGif: 'Exporteren (bewegende afbeelding)',
  exporterAudio: 'Exporteren (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Bewegende afbeelding',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Kies een deelmap',
  choisirDossierPartageMessage:
    'Kies een gesynchroniseerde map (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Ondertitels',
  exporterSousTitres: 'Ondertitels exporteren',
  filtreSousTitres: 'SubRip-ondertitels',

  // main/sources.ts
  ecranIntegre: 'Ingebouwd scherm',
  ecranNumero: 'Scherm {n}',
  sourcePleinEcran: 'Volledig scherm · {name}',
  sourceFenetre: 'Venster · {name}',

  // main/library.ts
  videoIntrouvable: 'Video niet gevonden.',
  dossierIntrouvable: 'Map niet gevonden.',
  titreVide: 'De titel mag niet leeg zijn.',
  chapitresInvalides: 'Ongeldige hoofdstukken.',
  tagsInvalides: 'Ongeldige tags.',
  placerDansCorbeille: 'Verplaats de video eerst naar de prullenmand.',
  copieDe: 'Kopie van {title}',
  nomDossierVide: 'Geef de map een naam.',
  nomDossierTropLong: 'Naam te lang (maximaal {max} tekens).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Deze schermafbeelding bestaat niet meer.',
  identifiantInvalide: 'Ongeldige ID.',
  texteInvalide: 'Ongeldige tekst.',

  // main/updates.ts
  majServeurInjoignable: 'Kan de updateserver niet bereiken. Controleer de verbinding.',
  majEchec: 'Zoeken naar updates is mislukt.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transcriptie geannuleerd.',
  modeleOccupe: 'Wacht tot de huidige transcriptie klaar is voordat je het model verwijdert.',
  modeleAbsent: 'Download eerst het transcriptiemodel.',
  transcriptionEchouee: 'De transcriptie is mislukt.',
  telechargementModeleImpossible:
    'Downloaden mislukt. Controleer je internetverbinding en probeer het opnieuw.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Downloaden mislukt (fout {status}).',
  modeleReponseVide: 'Downloaden mislukt (leeg antwoord).',
  modeleFichierInattendu: 'Onverwacht modelbestand.',
  modeleInterrompu: 'Downloaden onderbroken. Probeer het opnieuw.',
  modeleAltere: 'Het modelbestand {file} is beschadigd. Probeer het opnieuw.',

  // main/whisper/engine.ts
  moteurArrete: 'De transcriptie-engine is gestopt.',
  transcriptionEchoueeDetail: 'De transcriptie is mislukt: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg is niet beschikbaar voor dit platform.',
  ffmpegEchec: 'ffmpeg is mislukt (code {code}): {detail}',
  miniatureImpossible: 'Kan geen miniatuur maken: {detail}',
  pasDeSon: 'Deze video heeft geen geluid.',
  extractionSonImpossible: 'Kan het geluid niet extraheren: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Kan de afmetingen van de video niet lezen.',
  pasDeSousTitres: 'Deze video heeft nog geen ondertitels.',
  policeIntrouvable: 'Lettertype voor ondertitels niet gevonden.',
  sousTitresInvalides: 'Ongeldige ondertitels.',

  // main/montage.ts
  montageInvalide: 'Ongeldige bewerking.',
  garderUnClip: 'Behoud minstens één clip.',
  tropDeClips: 'Te veel clips.',
  clipInvalide: 'Ongeldige clip.',
  choisirAutreVideo: 'Kies een andere video.',
  montageEnCours: 'Er is al een bewerking bezig.',
  montageVide: 'De bewerking is leeg.',
  clipIntrouvable: 'Een clip uit de bewerking is niet gevonden.',
  montageEchec: 'De bewerking is mislukt: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Het omzetten van de video is mislukt.',
  conversionEchoueeDetail: 'Het omzetten van de video is mislukt. {detail}',
  enregistrementInacheve: 'De opname is niet goed afgerond.',
} satisfies Catalog['principal']
