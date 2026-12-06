import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – Aufnahme läuft',
  menuNouvelEnregistrement: 'Neue Aufnahme',
  menuCapture: 'Screenshot',
  menuBibliotheque: 'Bibliothek',
  menuQuitter: 'Sargo Clip beenden',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Der Bildschirm konnte nicht erfasst werden.',
  fenetreSansNom: 'Fenster',
  choisirZone: 'Wählen Sie den Aufnahmebereich.',
  aucunEcran: 'Kein Bildschirm zum Aufnehmen.',
  choisirFenetre: 'Wählen Sie das Fenster für die Aufnahme.',
  expediteurInconnu: 'Unbekannter Absender.',
  operationInconnue: 'Unbekannter Vorgang.',
  erreurInterne: 'Ein Fehler ist aufgetreten. Versuchen Sie es gleich noch einmal.',
  formatInconnu: 'Unbekanntes Format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Hintergrundbild wählen',
  filtreImages: 'Bilder',
  telechargerCapture: 'Screenshot herunterladen',
  nomCaptureDefaut: 'Screenshot',
  filtreImagePng: 'PNG-Bild',
  importerVideo: 'Video importieren',
  filtreVideos: 'Videos',
  exporterVideo: 'Video exportieren',
  exporterGif: 'Exportieren (animiertes Bild)',
  exporterAudio: 'Exportieren (Audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animiertes Bild',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Freigabeordner wählen',
  choisirDossierPartageMessage:
    'Wählen Sie einen synchronisierten Ordner (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Untertitel',
  exporterSousTitres: 'Untertitel exportieren',
  filtreSousTitres: 'SubRip-Untertitel',

  // main/sources.ts
  ecranIntegre: 'Integrierter Bildschirm',
  ecranNumero: 'Bildschirm {n}',
  sourcePleinEcran: 'Vollbild · {name}',
  sourceFenetre: 'Fenster · {name}',

  // main/library.ts
  videoIntrouvable: 'Video nicht gefunden.',
  dossierIntrouvable: 'Ordner nicht gefunden.',
  titreVide: 'Der Titel darf nicht leer sein.',
  chapitresInvalides: 'Ungültige Kapitel.',
  tagsInvalides: 'Ungültige Tags.',
  placerDansCorbeille: 'Legen Sie das Video zuerst in den Papierkorb.',
  copieDe: 'Kopie von {title}',
  nomDossierVide: 'Geben Sie dem Ordner einen Namen.',
  nomDossierTropLong: 'Name zu lang (höchstens {max} Zeichen).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Dieser Screenshot existiert nicht mehr.',
  identifiantInvalide: 'Ungültige ID.',
  texteInvalide: 'Ungültiger Text.',

  // main/updates.ts
  majServeurInjoignable: 'Der Update-Server ist nicht erreichbar. Prüfen Sie die Verbindung.',
  majEchec: 'Die Suche nach Updates ist fehlgeschlagen.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkription abgebrochen.',
  modeleOccupe:
    'Warten Sie, bis die laufende Transkription abgeschlossen ist, bevor Sie das Modell löschen.',
  modeleAbsent: 'Laden Sie zuerst das Transkriptionsmodell herunter.',
  transcriptionEchouee: 'Die Transkription ist fehlgeschlagen.',
  telechargementModeleImpossible:
    'Download nicht möglich. Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Download nicht möglich (Fehler {status}).',
  modeleReponseVide: 'Download nicht möglich (leere Antwort).',
  modeleFichierInattendu: 'Unerwartete Modelldatei.',
  modeleInterrompu: 'Download unterbrochen. Versuchen Sie es erneut.',
  modeleAltere: 'Die Modelldatei {file} ist beschädigt. Versuchen Sie es erneut.',

  // main/whisper/engine.ts
  moteurArrete: 'Die Transkriptions-Engine wurde beendet.',
  transcriptionEchoueeDetail: 'Die Transkription ist fehlgeschlagen: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg ist für diese Plattform nicht verfügbar.',
  ffmpegEchec: 'ffmpeg ist fehlgeschlagen (Code {code}): {detail}',
  miniatureImpossible: 'Miniatur nicht möglich: {detail}',
  pasDeSon: 'Dieses Video hat keinen Ton.',
  extractionSonImpossible: 'Tonextraktion nicht möglich: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Videoabmessungen nicht lesbar.',
  pasDeSousTitres: 'Dieses Video hat noch keine Untertitel.',
  policeIntrouvable: 'Untertitelschrift nicht gefunden.',
  sousTitresInvalides: 'Ungültige Untertitel.',

  // main/montage.ts
  montageInvalide: 'Ungültiger Schnitt.',
  garderUnClip: 'Behalten Sie mindestens einen Clip.',
  tropDeClips: 'Zu viele Clips.',
  clipInvalide: 'Ungültiger Clip.',
  choisirAutreVideo: 'Wählen Sie ein anderes Video.',
  montageEnCours: 'Es läuft bereits ein Schnitt.',
  montageVide: 'Der Schnitt ist leer.',
  clipIntrouvable: 'Ein Clip des Schnitts wurde nicht gefunden.',
  montageEchec: 'Der Schnitt ist fehlgeschlagen: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Die Umwandlung des Videos ist fehlgeschlagen.',
  conversionEchoueeDetail: 'Die Umwandlung des Videos ist fehlgeschlagen. {detail}',
  enregistrementInacheve: 'Die Aufnahme wurde nicht korrekt abgeschlossen.',
} satisfies Catalog['principal']
