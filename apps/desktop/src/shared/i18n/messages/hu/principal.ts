import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – felvétel folyamatban',
  menuNouvelEnregistrement: 'Új felvétel',
  menuCapture: 'Képernyőkép',
  menuBibliotheque: 'Könyvtár',
  menuQuitter: 'Kilépés a Sargo Clipből',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Nem sikerült képernyőképet készíteni.',
  fenetreSansNom: 'Ablak',
  choisirZone: 'Válassza ki a rögzítendő területet.',
  aucunEcran: 'Nincs rögzíthető képernyő.',
  choisirFenetre: 'Válassza ki a rögzítendő ablakot.',
  expediteurInconnu: 'Ismeretlen küldő.',
  operationInconnue: 'Ismeretlen művelet.',
  erreurInterne: 'Hiba történt. Próbálja újra egy kis idő múlva.',
  formatInconnu: 'Ismeretlen formátum.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Háttérkép kiválasztása',
  filtreImages: 'Képek',
  telechargerCapture: 'Képernyőkép letöltése',
  nomCaptureDefaut: 'Képernyőkép',
  filtreImagePng: 'PNG-kép',
  importerVideo: 'Videó importálása',
  filtreVideos: 'Videók',
  exporterVideo: 'Videó exportálása',
  exporterGif: 'Exportálás (animált kép)',
  exporterAudio: 'Exportálás (hang)',
  filtreVideo: 'Videó',
  filtreImageAnimee: 'Animált kép',
  filtreAudio: 'Hang',
  choisirDossierPartage: 'Megosztási mappa kiválasztása',
  choisirDossierPartageMessage:
    'Válasszon egy szinkronizált mappát (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Feliratok',
  exporterSousTitres: 'Feliratok exportálása',
  filtreSousTitres: 'SubRip-feliratok',

  // main/sources.ts
  ecranIntegre: 'Beépített kijelző',
  ecranNumero: '{n}. képernyő',
  sourcePleinEcran: 'Teljes képernyő · {name}',
  sourceFenetre: 'Ablak · {name}',

  // main/library.ts
  videoIntrouvable: 'A videó nem található.',
  dossierIntrouvable: 'A mappa nem található.',
  titreVide: 'A cím nem lehet üres.',
  chapitresInvalides: 'Érvénytelen fejezetek.',
  tagsInvalides: 'Érvénytelen címkék.',
  placerDansCorbeille: 'Előbb helyezze a videót a kukába.',
  copieDe: '{title} – másolat',
  nomDossierVide: 'Adjon nevet a mappának.',
  nomDossierTropLong: 'Túl hosszú név (legfeljebb {max} karakter).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Ez a képernyőkép már nem létezik.',
  identifiantInvalide: 'Érvénytelen azonosító.',
  texteInvalide: 'Érvénytelen szöveg.',

  // main/updates.ts
  majServeurInjoignable: 'A frissítési szerver nem érhető el. Ellenőrizze a kapcsolatot.',
  majEchec: 'A frissítések keresése sikertelen.',

  // main/transcription.ts
  transcriptionAnnulee: 'Átírás megszakítva.',
  modeleOccupe: 'A modell törlése előtt várja meg, amíg a folyamatban lévő átírás befejeződik.',
  modeleAbsent: 'Előbb töltse le az átírási modellt.',
  transcriptionEchouee: 'Az átírás sikertelen.',
  telechargementModeleImpossible:
    'A letöltés sikertelen. Ellenőrizze az internetkapcsolatot, majd próbálja újra.',

  // main/whisper/model.ts
  modeleErreurHttp: 'A letöltés sikertelen (hiba: {status}).',
  modeleReponseVide: 'A letöltés sikertelen (üres válasz).',
  modeleFichierInattendu: 'Váratlan modellfájl.',
  modeleInterrompu: 'A letöltés megszakadt. Próbálja újra.',
  modeleAltere: 'A modell egyik fájlja ({file}) sérült. Próbálja újra.',

  // main/whisper/engine.ts
  moteurArrete: 'Az átírómotor leállt.',
  transcriptionEchoueeDetail: 'Az átírás sikertelen: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'Az ffmpeg nem érhető el ezen a platformon.',
  ffmpegEchec: 'Az ffmpeg hibát jelzett (kód: {code}): {detail}',
  miniatureImpossible: 'Nem készíthető bélyegkép: {detail}',
  pasDeSon: 'Ennek a videónak nincs hangja.',
  extractionSonImpossible: 'A hang nem nyerhető ki: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'A videó méretei nem olvashatók.',
  pasDeSousTitres: 'Ennek a videónak még nincsenek feliratai.',
  policeIntrouvable: 'A feliratok betűtípusa nem található.',
  sousTitresInvalides: 'Érvénytelen feliratok.',

  // main/montage.ts
  montageInvalide: 'Érvénytelen szerkesztés.',
  garderUnClip: 'Tartson meg legalább egy klipet.',
  tropDeClips: 'Túl sok klip.',
  clipInvalide: 'Érvénytelen klip.',
  choisirAutreVideo: 'Válasszon másik videót.',
  montageEnCours: 'A szerkesztés már folyamatban van.',
  montageVide: 'A szerkesztés üres.',
  clipIntrouvable: 'A szerkesztés egyik klipje nem található.',
  montageEchec: 'A szerkesztés sikertelen: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'A videó konvertálása sikertelen.',
  conversionEchoueeDetail: 'A videó konvertálása sikertelen. {detail}',
  enregistrementInacheve: 'A felvétel nem fejeződött be megfelelően.',
} satisfies Catalog['principal']
