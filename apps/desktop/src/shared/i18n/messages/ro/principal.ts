import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — înregistrare în curs',
  menuNouvelEnregistrement: 'Înregistrare nouă',
  menuCapture: 'Captură de ecran',
  menuBibliotheque: 'Bibliotecă',
  menuQuitter: 'Ieși din Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Captura ecranului a eșuat.',
  fenetreSansNom: 'Fereastră',
  choisirZone: 'Alegeți zona de înregistrat.',
  aucunEcran: 'Niciun ecran de înregistrat.',
  choisirFenetre: 'Alegeți fereastra de înregistrat.',
  expediteurInconnu: 'Expeditor necunoscut.',
  operationInconnue: 'Operație necunoscută.',
  erreurInterne: 'A apărut o eroare. Încercați din nou în câteva momente.',
  formatInconnu: 'Format necunoscut.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Alegeți o imagine de fundal',
  filtreImages: 'Imagini',
  telechargerCapture: 'Descarcă captura',
  nomCaptureDefaut: 'Captură',
  filtreImagePng: 'Imagine PNG',
  importerVideo: 'Importă un videoclip',
  filtreVideos: 'Videoclipuri',
  exporterVideo: 'Exportă videoclipul',
  exporterGif: 'Exportă (imagine animată)',
  exporterAudio: 'Exportă (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Imagine animată',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Alegeți un dosar de partajare',
  choisirDossierPartageMessage:
    'Alegeți un dosar sincronizat (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Subtitrări',
  exporterSousTitres: 'Exportă subtitrările',
  filtreSousTitres: 'Subtitrări SubRip',

  // main/sources.ts
  ecranIntegre: 'Ecran integrat',
  ecranNumero: 'Ecranul {n}',
  sourcePleinEcran: 'Ecran complet · {name}',
  sourceFenetre: 'Fereastră · {name}',

  // main/library.ts
  videoIntrouvable: 'Videoclipul nu a fost găsit.',
  dossierIntrouvable: 'Dosarul nu a fost găsit.',
  titreVide: 'Titlul nu poate fi gol.',
  chapitresInvalides: 'Capitole nevalide.',
  tagsInvalides: 'Etichete nevalide.',
  placerDansCorbeille: 'Mutați mai întâi videoclipul în coș.',
  copieDe: '{title} (copie)',
  nomDossierVide: 'Dați un nume dosarului.',
  nomDossierTropLong: 'Nume prea lung (număr maxim de caractere: {max}).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Această captură nu mai există.',
  identifiantInvalide: 'Identificator nevalid.',
  texteInvalide: 'Text nevalid.',

  // main/updates.ts
  majServeurInjoignable: 'Serverul de actualizări nu poate fi contactat. Verificați conexiunea.',
  majEchec: 'Căutarea actualizărilor a eșuat.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transcriere anulată.',
  modeleOccupe: 'Așteptați finalizarea transcrierii în curs înainte de a șterge modelul.',
  modeleAbsent: 'Descărcați mai întâi modelul de transcriere.',
  transcriptionEchouee: 'Transcrierea a eșuat.',
  telechargementModeleImpossible:
    'Descărcarea a eșuat. Verificați conexiunea la internet și încercați din nou.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Descărcarea a eșuat (eroare {status}).',
  modeleReponseVide: 'Descărcarea a eșuat (răspuns gol).',
  modeleFichierInattendu: 'Fișier de model neașteptat.',
  modeleInterrompu: 'Descărcare întreruptă. Încercați din nou.',
  modeleAltere: 'Fișierul {file} al modelului este corupt. Încercați din nou.',

  // main/whisper/engine.ts
  moteurArrete: 'Motorul de transcriere s-a oprit.',
  transcriptionEchoueeDetail: 'Transcrierea a eșuat: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg nu este disponibil pentru această platformă.',
  ffmpegEchec: 'ffmpeg a eșuat (cod {code}): {detail}',
  miniatureImpossible: 'Miniatura nu a putut fi creată: {detail}',
  pasDeSon: 'Acest videoclip nu are sunet.',
  extractionSonImpossible: 'Extragerea sunetului a eșuat: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Dimensiunile videoclipului nu pot fi citite.',
  pasDeSousTitres: 'Acest videoclip nu are încă subtitrări.',
  policeIntrouvable: 'Fontul subtitrărilor nu a fost găsit.',
  sousTitresInvalides: 'Subtitrări nevalide.',

  // main/montage.ts
  montageInvalide: 'Montaj nevalid.',
  garderUnClip: 'Păstrați cel puțin un clip.',
  tropDeClips: 'Prea multe clipuri.',
  clipInvalide: 'Clip nevalid.',
  choisirAutreVideo: 'Alegeți alt videoclip.',
  montageEnCours: 'Un montaj este deja în curs.',
  montageVide: 'Montajul este gol.',
  clipIntrouvable: 'Un clip din montaj nu a fost găsit.',
  montageEchec: 'Montajul a eșuat: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Conversia videoclipului a eșuat.',
  conversionEchoueeDetail: 'Conversia videoclipului a eșuat. {detail}',
  enregistrementInacheve: 'Înregistrarea nu s-a încheiat corect.',
} satisfies Catalog['principal']
