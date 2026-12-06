import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — trwa nagrywanie',
  menuNouvelEnregistrement: 'Nowe nagranie',
  menuCapture: 'Zrzut ekranu',
  menuBibliotheque: 'Biblioteka',
  menuQuitter: 'Zakończ Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Nie można przechwycić ekranu.',
  fenetreSansNom: 'Okno',
  choisirZone: 'Wybierz obszar do nagrania.',
  aucunEcran: 'Brak ekranu do nagrania.',
  choisirFenetre: 'Wybierz okno do nagrania.',
  expediteurInconnu: 'Nieznany nadawca.',
  operationInconnue: 'Nieznana operacja.',
  erreurInterne: 'Wystąpił błąd. Spróbuj ponownie za chwilę.',
  formatInconnu: 'Nieznany format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Wybierz obraz tła',
  filtreImages: 'Obrazy',
  telechargerCapture: 'Pobierz zrzut ekranu',
  nomCaptureDefaut: 'Zrzut ekranu',
  filtreImagePng: 'Obraz PNG',
  importerVideo: 'Importuj film',
  filtreVideos: 'Filmy',
  exporterVideo: 'Eksportuj film',
  exporterGif: 'Eksportuj (animowany obraz)',
  exporterAudio: 'Eksportuj (audio)',
  filtreVideo: 'Wideo',
  filtreImageAnimee: 'Animowany obraz',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Wybierz folder udostępniania',
  choisirDossierPartageMessage:
    'Wybierz synchronizowany folder (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Napisy',
  exporterSousTitres: 'Eksportuj napisy',
  filtreSousTitres: 'Napisy SubRip',

  // main/sources.ts
  ecranIntegre: 'Wbudowany ekran',
  ecranNumero: 'Ekran {n}',
  sourcePleinEcran: 'Pełny ekran · {name}',
  sourceFenetre: 'Okno · {name}',

  // main/library.ts
  videoIntrouvable: 'Nie znaleziono filmu.',
  dossierIntrouvable: 'Nie znaleziono folderu.',
  titreVide: 'Tytuł nie może być pusty.',
  chapitresInvalides: 'Nieprawidłowe rozdziały.',
  tagsInvalides: 'Nieprawidłowe tagi.',
  placerDansCorbeille: 'Najpierw przenieś film do kosza.',
  copieDe: '{title} — kopia',
  nomDossierVide: 'Nadaj folderowi nazwę.',
  nomDossierTropLong: 'Nazwa jest za długa (maks. {max} znaków).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Ten zrzut ekranu już nie istnieje.',
  identifiantInvalide: 'Nieprawidłowy identyfikator.',
  texteInvalide: 'Nieprawidłowy tekst.',

  // main/updates.ts
  majServeurInjoignable: 'Nie można połączyć się z serwerem aktualizacji. Sprawdź połączenie.',
  majEchec: 'Wyszukiwanie aktualizacji nie powiodło się.',

  // main/transcription.ts
  transcriptionAnnulee: 'Anulowano transkrypcję.',
  modeleOccupe: 'Zaczekaj na zakończenie bieżącej transkrypcji, zanim usuniesz model.',
  modeleAbsent: 'Najpierw pobierz model transkrypcji.',
  transcriptionEchouee: 'Transkrypcja nie powiodła się.',
  telechargementModeleImpossible:
    'Nie można pobrać. Sprawdź połączenie z internetem i spróbuj ponownie.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Nie można pobrać (błąd {status}).',
  modeleReponseVide: 'Nie można pobrać (pusta odpowiedź).',
  modeleFichierInattendu: 'Nieoczekiwany plik modelu.',
  modeleInterrompu: 'Pobieranie przerwane. Spróbuj ponownie.',
  modeleAltere: 'Plik modelu {file} jest uszkodzony. Spróbuj ponownie.',

  // main/whisper/engine.ts
  moteurArrete: 'Mechanizm transkrypcji przestał działać.',
  transcriptionEchoueeDetail: 'Transkrypcja nie powiodła się: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg nie jest dostępny na tej platformie.',
  ffmpegEchec: 'Błąd ffmpeg (kod {code}): {detail}',
  miniatureImpossible: 'Nie można utworzyć miniatury: {detail}',
  pasDeSon: 'Ten film nie ma dźwięku.',
  extractionSonImpossible: 'Nie można wyodrębnić dźwięku: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Nie można odczytać wymiarów filmu.',
  pasDeSousTitres: 'Ten film nie ma jeszcze napisów.',
  policeIntrouvable: 'Nie znaleziono czcionki napisów.',
  sousTitresInvalides: 'Nieprawidłowe napisy.',

  // main/montage.ts
  montageInvalide: 'Nieprawidłowy montaż.',
  garderUnClip: 'Zachowaj co najmniej jeden klip.',
  tropDeClips: 'Za dużo klipów.',
  clipInvalide: 'Nieprawidłowy klip.',
  choisirAutreVideo: 'Wybierz inny film.',
  montageEnCours: 'Montaż już trwa.',
  montageVide: 'Montaż jest pusty.',
  clipIntrouvable: 'Nie znaleziono jednego z klipów montażu.',
  montageEchec: 'Montaż nie powiódł się: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Konwersja filmu nie powiodła się.',
  conversionEchoueeDetail: 'Konwersja filmu nie powiodła się. {detail}',
  enregistrementInacheve: 'Nagrywanie nie zakończyło się prawidłowo.',
} satisfies Catalog['principal']
