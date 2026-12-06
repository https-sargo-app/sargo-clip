import type { Catalog } from '../../types'

export default {
  infoBulleEnregistrement: 'Sargo Clip — registrazione in corso',
  menuNouvelEnregistrement: 'Nuova registrazione',
  menuCapture: 'Istantanea schermo',
  menuBibliotheque: 'Libreria',
  menuQuitter: 'Esci da Sargo Clip',

  captureEcranImpossible: 'Impossibile catturare lo schermo.',
  fenetreSansNom: 'Finestra',
  choisirZone: 'Scegli l’area da registrare.',
  aucunEcran: 'Nessuno schermo da registrare.',
  choisirFenetre: 'Scegli la finestra da registrare.',
  expediteurInconnu: 'Mittente sconosciuto.',
  operationInconnue: 'Operazione sconosciuta.',
  erreurInterne: 'Si è verificato un errore. Riprova tra poco.',
  formatInconnu: 'Formato sconosciuto.',

  choisirImageFond: 'Scegli un’immagine di sfondo',
  filtreImages: 'Immagini',
  telechargerCapture: 'Scarica l’istantanea',
  nomCaptureDefaut: 'Istantanea',
  filtreImagePng: 'Immagine PNG',
  importerVideo: 'Importa un video',
  filtreVideos: 'Video',
  exporterVideo: 'Esporta il video',
  exporterGif: 'Esporta (immagine animata)',
  exporterAudio: 'Esporta (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Immagine animata',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Scegli una cartella condivisa',
  choisirDossierPartageMessage:
    'Scegli una cartella sincronizzata (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Sottotitoli',
  exporterSousTitres: 'Esporta i sottotitoli',
  filtreSousTitres: 'Sottotitoli SubRip',

  ecranIntegre: 'Schermo integrato',
  ecranNumero: 'Schermo {n}',
  sourcePleinEcran: 'Tutto schermo · {name}',
  sourceFenetre: 'Finestra · {name}',

  videoIntrouvable: 'Video non trovato.',
  dossierIntrouvable: 'Cartella non trovata.',
  titreVide: 'Il titolo non può essere vuoto.',
  chapitresInvalides: 'Capitoli non validi.',
  tagsInvalides: 'Tag non validi.',
  placerDansCorbeille: 'Sposta prima il video nel cestino.',
  copieDe: 'Copia di {title}',
  nomDossierVide: 'Dai un nome alla cartella.',
  nomDossierTropLong: 'Nome troppo lungo (massimo {max} caratteri).',

  captureIntrouvable: 'Questa istantanea non esiste più.',
  identifiantInvalide: 'Identificativo non valido.',
  texteInvalide: 'Testo non valido.',

  majServeurInjoignable:
    'Impossibile raggiungere il server degli aggiornamenti. Controlla la connessione.',
  majEchec: 'La ricerca di aggiornamenti non è riuscita.',

  transcriptionAnnulee: 'Trascrizione annullata.',
  modeleOccupe: 'Attendi la fine della trascrizione in corso prima di eliminare il modello.',
  modeleAbsent: 'Scarica prima il modello di trascrizione.',
  transcriptionEchouee: 'La trascrizione non è riuscita.',
  telechargementModeleImpossible:
    'Impossibile scaricare. Controlla la connessione a Internet e riprova.',

  modeleErreurHttp: 'Impossibile scaricare (errore {status}).',
  modeleReponseVide: 'Impossibile scaricare (risposta vuota).',
  modeleFichierInattendu: 'File del modello inatteso.',
  modeleInterrompu: 'Download interrotto. Riprova.',
  modeleAltere: 'Il file {file} del modello è danneggiato. Riprova.',

  moteurArrete: 'Il motore di trascrizione si è arrestato.',
  transcriptionEchoueeDetail: 'La trascrizione non è riuscita: {detail}',

  ffmpegIndisponible: 'ffmpeg non è disponibile per questa piattaforma.',
  ffmpegEchec: 'ffmpeg non è riuscito (codice {code}): {detail}',
  miniatureImpossible: 'Impossibile creare la miniatura: {detail}',
  pasDeSon: 'Questo video non ha audio.',
  extractionSonImpossible: 'Impossibile estrarre l’audio: {detail}',

  dimensionsIllisibles: 'Impossibile leggere le dimensioni del video.',
  pasDeSousTitres: 'Questo video non ha ancora sottotitoli.',
  policeIntrouvable: 'Font dei sottotitoli non trovato.',
  sousTitresInvalides: 'Sottotitoli non validi.',

  montageInvalide: 'Montaggio non valido.',
  garderUnClip: 'Mantieni almeno una clip.',
  tropDeClips: 'Troppe clip.',
  clipInvalide: 'Clip non valida.',
  choisirAutreVideo: 'Scegli un altro video.',
  montageEnCours: 'Montaggio già in corso.',
  montageVide: 'Il montaggio è vuoto.',
  clipIntrouvable: 'Una clip del montaggio non è stata trovata.',
  montageEchec: 'Il montaggio non è riuscito: {detail}',

  conversionEchouee: 'La conversione del video non è riuscita.',
  conversionEchoueeDetail: 'La conversione del video non è riuscita. {detail}',
  enregistrementInacheve: 'La registrazione non è terminata correttamente.',
} satisfies Catalog['principal']
