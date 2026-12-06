import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — vyksta įrašymas',
  menuNouvelEnregistrement: 'Naujas įrašas',
  menuCapture: 'Ekrano kopija',
  menuBibliotheque: 'Biblioteka',
  menuQuitter: 'Išeiti iš Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Nepavyko užfiksuoti ekrano.',
  fenetreSansNom: 'Langas',
  choisirZone: 'Pasirinkite įrašomą sritį.',
  aucunEcran: 'Nėra ekrano, kurį būtų galima įrašyti.',
  choisirFenetre: 'Pasirinkite įrašomą langą.',
  expediteurInconnu: 'Nežinomas siuntėjas.',
  operationInconnue: 'Nežinoma operacija.',
  erreurInterne: 'Įvyko klaida. Netrukus bandykite dar kartą.',
  formatInconnu: 'Nežinomas formatas.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Pasirinkite fono vaizdą',
  filtreImages: 'Vaizdai',
  telechargerCapture: 'Atsisiųsti ekrano kopiją',
  nomCaptureDefaut: 'Ekrano kopija',
  filtreImagePng: 'PNG vaizdas',
  importerVideo: 'Importuoti vaizdo įrašą',
  filtreVideos: 'Vaizdo įrašai',
  exporterVideo: 'Eksportuoti vaizdo įrašą',
  exporterGif: 'Eksportuoti (animuotas vaizdas)',
  exporterAudio: 'Eksportuoti (garsas)',
  filtreVideo: 'Vaizdo įrašas',
  filtreImageAnimee: 'Animuotas vaizdas',
  filtreAudio: 'Garsas',
  choisirDossierPartage: 'Pasirinkite bendrinimo aplanką',
  choisirDossierPartageMessage:
    'Pasirinkite sinchronizuojamą aplanką (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Subtitrai',
  exporterSousTitres: 'Eksportuoti subtitrus',
  filtreSousTitres: 'SubRip subtitrai',

  // main/sources.ts
  ecranIntegre: 'Integruotas ekranas',
  ecranNumero: 'Ekranas {n}',
  sourcePleinEcran: 'Visas ekranas · {name}',
  sourceFenetre: 'Langas · {name}',

  // main/library.ts
  videoIntrouvable: 'Vaizdo įrašas nerastas.',
  dossierIntrouvable: 'Aplankas nerastas.',
  titreVide: 'Pavadinimas negali būti tuščias.',
  chapitresInvalides: 'Netinkami skyriai.',
  tagsInvalides: 'Netinkamos žymos.',
  placerDansCorbeille: 'Pirmiausia perkelkite vaizdo įrašą į šiukšlinę.',
  copieDe: '{title} – kopija',
  nomDossierVide: 'Įveskite aplanko pavadinimą.',
  nomDossierTropLong: 'Per ilgas pavadinimas (daugiausia {max} simbolių).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Šios ekrano kopijos nebėra.',
  identifiantInvalide: 'Netinkamas identifikatorius.',
  texteInvalide: 'Netinkamas tekstas.',

  // main/updates.ts
  majServeurInjoignable: 'Nepavyksta pasiekti naujinimų serverio. Patikrinkite ryšį.',
  majEchec: 'Nepavyko ieškoti naujinimų.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripcija atšaukta.',
  modeleOccupe: 'Prieš šalindami modelį palaukite, kol baigsis vykdoma transkripcija.',
  modeleAbsent: 'Pirmiausia atsisiųskite transkripcijos modelį.',
  transcriptionEchouee: 'Transkripcija nepavyko.',
  telechargementModeleImpossible:
    'Atsisiųsti nepavyko. Patikrinkite interneto ryšį ir bandykite dar kartą.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Atsisiųsti nepavyko (klaida {status}).',
  modeleReponseVide: 'Atsisiųsti nepavyko (tuščias atsakymas).',
  modeleFichierInattendu: 'Netikėtas modelio failas.',
  modeleInterrompu: 'Atsisiuntimas nutrauktas. Bandykite dar kartą.',
  modeleAltere: 'Modelio failas {file} sugadintas. Bandykite dar kartą.',

  // main/whisper/engine.ts
  moteurArrete: 'Transkripcijos variklis sustojo.',
  transcriptionEchoueeDetail: 'Transkripcija nepavyko: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg šiai platformai nepasiekiamas.',
  ffmpegEchec: 'ffmpeg klaida (kodas {code}): {detail}',
  miniatureImpossible: 'Nepavyko sukurti miniatiūros: {detail}',
  pasDeSon: 'Šis vaizdo įrašas neturi garso.',
  extractionSonImpossible: 'Nepavyko išgauti garso: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Nepavyko nuskaityti vaizdo įrašo matmenų.',
  pasDeSousTitres: 'Šis vaizdo įrašas dar neturi subtitrų.',
  policeIntrouvable: 'Subtitrų šriftas nerastas.',
  sousTitresInvalides: 'Netinkami subtitrai.',

  // main/montage.ts
  montageInvalide: 'Netinkamas montažas.',
  garderUnClip: 'Palikite bent vieną klipą.',
  tropDeClips: 'Per daug klipų.',
  clipInvalide: 'Netinkamas klipas.',
  choisirAutreVideo: 'Pasirinkite kitą vaizdo įrašą.',
  montageEnCours: 'Montažas jau vyksta.',
  montageVide: 'Montažas tuščias.',
  clipIntrouvable: 'Montažo klipas nerastas.',
  montageEchec: 'Montažas nepavyko: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Vaizdo įrašo konvertuoti nepavyko.',
  conversionEchoueeDetail: 'Vaizdo įrašo konvertuoti nepavyko. {detail}',
  enregistrementInacheve: 'Įrašymas nebuvo tinkamai baigtas.',
} satisfies Catalog['principal']
