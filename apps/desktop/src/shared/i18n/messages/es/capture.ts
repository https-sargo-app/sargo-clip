import type { Catalog } from '../../types'

export default {
  nbCaptures: { one: '{count} captura', many: '{count} capturas', other: '{count} capturas' },
  nbAnnotations: {
    one: '{count} anotación',
    many: '{count} anotaciones',
    other: '{count} anotaciones',
  },
  captureSupprimee: 'Captura enviada a la papelera',
  aucuneCapture: 'No hay capturas de pantalla',
  aucuneCaptureTexte: 'Captura una zona de la pantalla, anótala y comparte la imagen con un clic.',
  prendreCapture: 'Hacer una captura',
  ouRaccourci: 'o {keys}',
  supprimerCapture: 'Eliminar «{title}»',
  supprimerCaptureTitre: '¿Eliminar esta captura?',
  supprimerCaptureTexte: 'La imagen se envía a la papelera del ordenador, con sus anotaciones.',
  annuler: 'Cancelar',
  supprimer: 'Eliminar',

  choisirZone: 'Elegir la zona de captura',
  glisserZone: 'Arrastra para elegir una zona',
  toutEcran: 'Toda la pantalla',

  retourCaptures: 'Volver a las capturas',
  imageCopiee: 'Imagen copiada al portapapeles',
  imageTelechargee: 'Imagen descargada',
  telechargementEchoue: 'No se ha podido descargar.',
  echapRevenir: 'Esc para volver al editor',
  quitter: 'Salir',
  retourBibliotheque: 'Volver a la biblioteca',
  enregistrementEnCours: 'Guardando…',
  enregistree: 'Guardada',
  afficherDossier: 'Mostrar en la carpeta',
  telechargerPng: 'Descargar .png',
  copierImage: 'Copiar imagen',
  outilsAnnotation: 'Herramientas de anotación',
  couleur: 'Color {name}',
  annotations: 'Anotaciones',
  aucuneAnnotation:
    'Elige una herramienta a la izquierda y dibuja sobre la imagen. El desenfoque oculta la información confidencial.',
  supprimerAnnotation: 'Eliminar la anotación «{title}»',
  transformerVideo: 'Convertir en vídeo',
  transformerVideoTexte:
    'Explica esta captura en voz alta: Sargo Clip muestra la imagen a pantalla completa y abre la grabadora.',
  commenterVideo: 'Comentar en vídeo',
  nouvelleCapture: 'Nueva captura',
  texteAnnotation: 'Texto de la anotación',
  votreTexte: 'Tu texto',

  lectureImpossible: 'No se puede leer la imagen',
  canevasIndisponible: 'Lienzo no disponible',
  exportImpossible: 'No se puede exportar',
  bandeauInvitation: 'Consigue el tuyo gratis: {url}',

  enregistrementNonDemarre: 'No se ha podido iniciar la grabación.',
  enregistrementInterrompu: 'La grabación se ha interrumpido.',
} satisfies Catalog['capture']
