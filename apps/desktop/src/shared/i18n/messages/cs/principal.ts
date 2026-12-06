import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — probíhá nahrávání',
  menuNouvelEnregistrement: 'Nová nahrávka',
  menuCapture: 'Snímek obrazovky',
  menuBibliotheque: 'Knihovna',
  menuQuitter: 'Ukončit Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Obrazovku nelze zachytit.',
  fenetreSansNom: 'Okno',
  choisirZone: 'Vyberte oblast k nahrání.',
  aucunEcran: 'Žádná obrazovka k nahrání.',
  choisirFenetre: 'Vyberte okno k nahrání.',
  expediteurInconnu: 'Neznámý odesílatel.',
  operationInconnue: 'Neznámá operace.',
  erreurInterne: 'Došlo k chybě. Zkuste to za chvíli znovu.',
  formatInconnu: 'Neznámý formát.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Vyberte obrázek na pozadí',
  filtreImages: 'Obrázky',
  telechargerCapture: 'Stáhnout snímek obrazovky',
  nomCaptureDefaut: 'Snímek obrazovky',
  filtreImagePng: 'Obrázek PNG',
  importerVideo: 'Importovat video',
  filtreVideos: 'Videa',
  exporterVideo: 'Exportovat video',
  exporterGif: 'Exportovat (animovaný obrázek)',
  exporterAudio: 'Exportovat (zvuk)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animovaný obrázek',
  filtreAudio: 'Zvuk',
  choisirDossierPartage: 'Vyberte složku pro sdílení',
  choisirDossierPartageMessage:
    'Vyberte synchronizovanou složku (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Titulky',
  exporterSousTitres: 'Exportovat titulky',
  filtreSousTitres: 'Titulky SubRip',

  // main/sources.ts
  ecranIntegre: 'Vestavěný displej',
  ecranNumero: 'Displej {n}',
  sourcePleinEcran: 'Celá obrazovka · {name}',
  sourceFenetre: 'Okno · {name}',

  // main/library.ts
  videoIntrouvable: 'Video nebylo nalezeno.',
  dossierIntrouvable: 'Složka nebyla nalezena.',
  titreVide: 'Název nesmí být prázdný.',
  chapitresInvalides: 'Neplatné kapitoly.',
  tagsInvalides: 'Neplatné štítky.',
  placerDansCorbeille: 'Nejdřív přesuňte video do koše.',
  copieDe: '{title} – kopie',
  nomDossierVide: 'Zadejte název složky.',
  nomDossierTropLong: 'Název je příliš dlouhý (nejvýše {max} znaků).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Tento snímek už neexistuje.',
  identifiantInvalide: 'Neplatný identifikátor.',
  texteInvalide: 'Neplatný text.',

  // main/updates.ts
  majServeurInjoignable: 'Server aktualizací je nedostupný. Zkontrolujte připojení.',
  majEchec: 'Hledání aktualizací se nezdařilo.',

  // main/transcription.ts
  transcriptionAnnulee: 'Přepis zrušen.',
  modeleOccupe: 'Před smazáním modelu počkejte na dokončení probíhajícího přepisu.',
  modeleAbsent: 'Nejdřív stáhněte model pro přepis.',
  transcriptionEchouee: 'Přepis se nezdařil.',
  telechargementModeleImpossible:
    'Stahování se nezdařilo. Zkontrolujte připojení k internetu a zkuste to znovu.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Stahování se nezdařilo (chyba {status}).',
  modeleReponseVide: 'Stahování se nezdařilo (prázdná odpověď).',
  modeleFichierInattendu: 'Neočekávaný soubor modelu.',
  modeleInterrompu: 'Stahování bylo přerušeno. Zkuste to znovu.',
  modeleAltere: 'Soubor modelu {file} je poškozený. Zkuste to znovu.',

  // main/whisper/engine.ts
  moteurArrete: 'Modul přepisu se zastavil.',
  transcriptionEchoueeDetail: 'Přepis se nezdařil: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg není pro tuto platformu k dispozici.',
  ffmpegEchec: 'ffmpeg selhal (kód {code}): {detail}',
  miniatureImpossible: 'Miniaturu nelze vytvořit: {detail}',
  pasDeSon: 'Toto video nemá zvuk.',
  extractionSonImpossible: 'Zvuk nelze extrahovat: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Rozměry videa nelze načíst.',
  pasDeSousTitres: 'Toto video zatím nemá titulky.',
  policeIntrouvable: 'Písmo titulků nebylo nalezeno.',
  sousTitresInvalides: 'Neplatné titulky.',

  // main/montage.ts
  montageInvalide: 'Neplatný střih.',
  garderUnClip: 'Ponechte aspoň jeden klip.',
  tropDeClips: 'Příliš mnoho klipů.',
  clipInvalide: 'Neplatný klip.',
  choisirAutreVideo: 'Vyberte jiné video.',
  montageEnCours: 'Střih už probíhá.',
  montageVide: 'Střih je prázdný.',
  clipIntrouvable: 'Jeden z klipů střihu nebyl nalezen.',
  montageEchec: 'Střih se nezdařil: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Převod videa se nezdařil.',
  conversionEchoueeDetail: 'Převod videa se nezdařil. {detail}',
  enregistrementInacheve: 'Nahrávání nebylo správně dokončeno.',
} satisfies Catalog['principal']
