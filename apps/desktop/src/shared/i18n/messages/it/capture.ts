import type { Catalog } from '../../types'

export default {
  nbCaptures: {
    one: '{count} istantanea',
    many: '{count} istantanee',
    other: '{count} istantanee',
  },
  nbAnnotations: {
    one: '{count} annotazione',
    many: '{count} annotazioni',
    other: '{count} annotazioni',
  },
  captureSupprimee: 'Istantanea spostata nel cestino',
  aucuneCapture: 'Nessuna istantanea dello schermo',
  aucuneCaptureTexte: 'Cattura un’area dello schermo, annotala e condividi l’immagine con un clic.',
  prendreCapture: 'Scatta un’istantanea',
  ouRaccourci: 'o {keys}',
  supprimerCapture: 'Elimina «{title}»',
  supprimerCaptureTitre: 'Eliminare questa istantanea?',
  supprimerCaptureTexte:
    'L’immagine viene spostata nel cestino del computer, insieme alle annotazioni.',
  annuler: 'Annulla',
  supprimer: 'Elimina',

  choisirZone: 'Scegli l’area da catturare',
  glisserZone: 'Trascina per scegliere un’area',
  toutEcran: 'Tutto lo schermo',

  retourCaptures: 'Torna alle istantanee',
  imageCopiee: 'Immagine copiata negli appunti',
  imageTelechargee: 'Immagine scaricata',
  telechargementEchoue: 'Impossibile scaricare.',
  echapRevenir: 'Esc per tornare all’editor',
  quitter: 'Esci',
  retourBibliotheque: 'Torna alla libreria',
  enregistrementEnCours: 'Salvataggio…',
  enregistree: 'Salvata',
  afficherDossier: 'Mostra nella cartella',
  telechargerPng: 'Scarica .png',
  copierImage: 'Copia immagine',
  outilsAnnotation: 'Strumenti di annotazione',
  couleur: 'Colore {name}',
  annotations: 'Annotazioni',
  aucuneAnnotation:
    'Scegli uno strumento a sinistra, poi disegna sull’immagine. La sfocatura nasconde le informazioni sensibili.',
  supprimerAnnotation: 'Elimina l’annotazione «{title}»',
  transformerVideo: 'Trasforma in video',
  transformerVideoTexte:
    'Spiega questa istantanea a voce: Sargo Clip mostra l’immagine a tutto schermo e apre il registratore.',
  commenterVideo: 'Commenta in video',
  nouvelleCapture: 'Nuova istantanea',
  texteAnnotation: 'Testo dell’annotazione',
  votreTexte: 'Il tuo testo',

  lectureImpossible: 'Impossibile leggere l’immagine',
  canevasIndisponible: 'Area di disegno non disponibile',
  exportImpossible: 'Impossibile esportare',
  bandeauInvitation: 'Scarica il tuo gratis: {url}',

  enregistrementNonDemarre: 'Impossibile avviare la registrazione.',
  enregistrementInterrompu: 'La registrazione è stata interrotta.',
} satisfies Catalog['capture']
