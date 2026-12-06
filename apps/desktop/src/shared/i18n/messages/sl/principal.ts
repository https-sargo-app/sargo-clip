import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — snemanje poteka',
  menuNouvelEnregistrement: 'Novo snemanje',
  menuCapture: 'Posnetek zaslona',
  menuBibliotheque: 'Knjižnica',
  menuQuitter: 'Končaj Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Zaslona ni mogoče zajeti.',
  fenetreSansNom: 'Okno',
  choisirZone: 'Izberite območje za snemanje.',
  aucunEcran: 'Ni zaslona za snemanje.',
  choisirFenetre: 'Izberite okno za snemanje.',
  expediteurInconnu: 'Neznan pošiljatelj.',
  operationInconnue: 'Neznana operacija.',
  erreurInterne: 'Prišlo je do napake. Poskusite znova čez trenutek.',
  formatInconnu: 'Neznana oblika.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Izberite sliko za ozadje',
  filtreImages: 'Slike',
  telechargerCapture: 'Prenesi posnetek zaslona',
  nomCaptureDefaut: 'Posnetek zaslona',
  filtreImagePng: 'Slika PNG',
  importerVideo: 'Uvozi video',
  filtreVideos: 'Videi',
  exporterVideo: 'Izvozi video',
  exporterGif: 'Izvozi (animirana slika)',
  exporterAudio: 'Izvozi (zvok)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animirana slika',
  filtreAudio: 'Zvok',
  choisirDossierPartage: 'Izberite mapo za skupno rabo',
  choisirDossierPartageMessage:
    'Izberite sinhronizirano mapo (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Podnapisi',
  exporterSousTitres: 'Izvozi podnapise',
  filtreSousTitres: 'Podnapisi SubRip',

  // main/sources.ts
  ecranIntegre: 'Vgrajeni zaslon',
  ecranNumero: 'Zaslon {n}',
  sourcePleinEcran: 'Cel zaslon · {name}',
  sourceFenetre: 'Okno · {name}',

  // main/library.ts
  videoIntrouvable: 'Videa ni mogoče najti.',
  dossierIntrouvable: 'Mape ni mogoče najti.',
  titreVide: 'Naslov ne sme biti prazen.',
  chapitresInvalides: 'Neveljavna poglavja.',
  tagsInvalides: 'Neveljavne oznake.',
  placerDansCorbeille: 'Najprej premaknite video v koš.',
  copieDe: '{title} – kopija',
  nomDossierVide: 'Poimenujte mapo.',
  nomDossierTropLong: 'Ime je predolgo (največ {max} znakov).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Ta posnetek zaslona ne obstaja več.',
  identifiantInvalide: 'Neveljaven identifikator.',
  texteInvalide: 'Neveljavno besedilo.',

  // main/updates.ts
  majServeurInjoignable: 'Strežnika za posodobitve ni mogoče doseči. Preverite povezavo.',
  majEchec: 'Iskanje posodobitev ni uspelo.',

  // main/transcription.ts
  transcriptionAnnulee: 'Prepis preklican.',
  modeleOccupe: 'Pred brisanjem modela počakajte, da se trenutni prepis konča.',
  modeleAbsent: 'Najprej prenesite model za prepis.',
  transcriptionEchouee: 'Prepis ni uspel.',
  telechargementModeleImpossible:
    'Prenos ni mogoč. Preverite internetno povezavo in poskusite znova.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Prenos ni mogoč (napaka {status}).',
  modeleReponseVide: 'Prenos ni mogoč (prazen odgovor).',
  modeleFichierInattendu: 'Nepričakovana datoteka modela.',
  modeleInterrompu: 'Prenos je bil prekinjen. Poskusite znova.',
  modeleAltere: 'Datoteka modela {file} je poškodovana. Poskusite znova.',

  // main/whisper/engine.ts
  moteurArrete: 'Mehanizem za prepis se je ustavil.',
  transcriptionEchoueeDetail: 'Prepis ni uspel: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg za to platformo ni na voljo.',
  ffmpegEchec: 'ffmpeg ni uspel (koda {code}): {detail}',
  miniatureImpossible: 'Sličice ni mogoče ustvariti: {detail}',
  pasDeSon: 'Ta video nima zvoka.',
  extractionSonImpossible: 'Zvoka ni mogoče izvleči: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Mer videa ni mogoče prebrati.',
  pasDeSousTitres: 'Ta video še nima podnapisov.',
  policeIntrouvable: 'Pisave podnapisov ni mogoče najti.',
  sousTitresInvalides: 'Neveljavni podnapisi.',

  // main/montage.ts
  montageInvalide: 'Neveljavna montaža.',
  garderUnClip: 'Obdržite vsaj en klip.',
  tropDeClips: 'Preveč klipov.',
  clipInvalide: 'Neveljaven klip.',
  choisirAutreVideo: 'Izberite drug video.',
  montageEnCours: 'Montaža že poteka.',
  montageVide: 'Montaža je prazna.',
  clipIntrouvable: 'Enega od klipov montaže ni mogoče najti.',
  montageEchec: 'Montaža ni uspela: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Pretvarjanje videa ni uspelo.',
  conversionEchoueeDetail: 'Pretvarjanje videa ni uspelo. {detail}',
  enregistrementInacheve: 'Snemanje se ni pravilno končalo.',
} satisfies Catalog['principal']
