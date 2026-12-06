import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — prebieha nahrávanie',
  menuNouvelEnregistrement: 'Nová nahrávka',
  menuCapture: 'Snímka obrazovky',
  menuBibliotheque: 'Knižnica',
  menuQuitter: 'Ukončiť Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Obrazovku sa nepodarilo zachytiť.',
  fenetreSansNom: 'Okno',
  choisirZone: 'Vyberte oblasť na nahrávanie.',
  aucunEcran: 'Žiadna obrazovka na nahrávanie.',
  choisirFenetre: 'Vyberte okno na nahrávanie.',
  expediteurInconnu: 'Neznámy odosielateľ.',
  operationInconnue: 'Neznáma operácia.',
  erreurInterne: 'Vyskytla sa chyba. Skúste to znova o chvíľu.',
  formatInconnu: 'Neznámy formát.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Vyberte obrázok na pozadie',
  filtreImages: 'Obrázky',
  telechargerCapture: 'Stiahnuť snímku obrazovky',
  nomCaptureDefaut: 'Snímka obrazovky',
  filtreImagePng: 'Obrázok PNG',
  importerVideo: 'Importovať video',
  filtreVideos: 'Videá',
  exporterVideo: 'Exportovať video',
  exporterGif: 'Exportovať (animovaný obrázok)',
  exporterAudio: 'Exportovať (zvuk)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animovaný obrázok',
  filtreAudio: 'Zvuk',
  choisirDossierPartage: 'Vyberte priečinok na zdieľanie',
  choisirDossierPartageMessage:
    'Vyberte synchronizovaný priečinok (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Titulky',
  exporterSousTitres: 'Exportovať titulky',
  filtreSousTitres: 'Titulky SubRip',

  // main/sources.ts
  ecranIntegre: 'Vstavaný displej',
  ecranNumero: 'Displej {n}',
  sourcePleinEcran: 'Celá obrazovka · {name}',
  sourceFenetre: 'Okno · {name}',

  // main/library.ts
  videoIntrouvable: 'Video sa nenašlo.',
  dossierIntrouvable: 'Priečinok sa nenašiel.',
  titreVide: 'Názov nemôže byť prázdny.',
  chapitresInvalides: 'Neplatné kapitoly.',
  tagsInvalides: 'Neplatné štítky.',
  placerDansCorbeille: 'Najprv presuňte video do koša.',
  copieDe: '{title} – kópia',
  nomDossierVide: 'Zadajte názov priečinka.',
  nomDossierTropLong: 'Názov je príliš dlhý (najviac {max} znakov).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Táto snímka už neexistuje.',
  identifiantInvalide: 'Neplatný identifikátor.',
  texteInvalide: 'Neplatný text.',

  // main/updates.ts
  majServeurInjoignable: 'Server aktualizácií je nedostupný. Skontrolujte pripojenie.',
  majEchec: 'Hľadanie aktualizácií zlyhalo.',

  // main/transcription.ts
  transcriptionAnnulee: 'Prepis zrušený.',
  modeleOccupe: 'Pred odstránením modelu počkajte na dokončenie prebiehajúceho prepisu.',
  modeleAbsent: 'Najprv stiahnite model na prepis.',
  transcriptionEchouee: 'Prepis zlyhal.',
  telechargementModeleImpossible:
    'Sťahovanie zlyhalo. Skontrolujte pripojenie k internetu a skúste to znova.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Sťahovanie zlyhalo (chyba {status}).',
  modeleReponseVide: 'Sťahovanie zlyhalo (prázdna odpoveď).',
  modeleFichierInattendu: 'Neočakávaný súbor modelu.',
  modeleInterrompu: 'Sťahovanie sa prerušilo. Skúste to znova.',
  modeleAltere: 'Súbor modelu {file} je poškodený. Skúste to znova.',

  // main/whisper/engine.ts
  moteurArrete: 'Modul prepisu sa zastavil.',
  transcriptionEchoueeDetail: 'Prepis zlyhal: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg nie je pre túto platformu k dispozícii.',
  ffmpegEchec: 'ffmpeg zlyhal (kód {code}): {detail}',
  miniatureImpossible: 'Miniatúru sa nepodarilo vytvoriť: {detail}',
  pasDeSon: 'Toto video nemá zvuk.',
  extractionSonImpossible: 'Zvuk sa nepodarilo extrahovať: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Rozmery videa sa nedajú načítať.',
  pasDeSousTitres: 'Toto video zatiaľ nemá titulky.',
  policeIntrouvable: 'Písmo titulkov sa nenašlo.',
  sousTitresInvalides: 'Neplatné titulky.',

  // main/montage.ts
  montageInvalide: 'Neplatný strih.',
  garderUnClip: 'Ponechajte aspoň jeden klip.',
  tropDeClips: 'Príliš veľa klipov.',
  clipInvalide: 'Neplatný klip.',
  choisirAutreVideo: 'Vyberte iné video.',
  montageEnCours: 'Strih už prebieha.',
  montageVide: 'Strih je prázdny.',
  clipIntrouvable: 'Jeden z klipov strihu sa nenašiel.',
  montageEchec: 'Strih zlyhal: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Konverzia videa zlyhala.',
  conversionEchoueeDetail: 'Konverzia videa zlyhala. {detail}',
  enregistrementInacheve: 'Nahrávanie sa neskončilo správne.',
} satisfies Catalog['principal']
