import type { Catalog } from '../../types'

export default {
  infoBulleEnregistrement: 'Sargo Clip — grabando',
  menuNouvelEnregistrement: 'Nueva grabación',
  menuCapture: 'Captura de pantalla',
  menuBibliotheque: 'Biblioteca',
  menuQuitter: 'Salir de Sargo Clip',

  captureEcranImpossible: 'No se puede capturar la pantalla.',
  fenetreSansNom: 'Ventana',
  choisirZone: 'Elige la zona que quieres grabar.',
  aucunEcran: 'No hay ninguna pantalla para grabar.',
  choisirFenetre: 'Elige la ventana que quieres grabar.',
  expediteurInconnu: 'Remitente desconocido.',
  operationInconnue: 'Operación desconocida.',
  erreurInterne: 'Se ha producido un error. Vuelve a intentarlo en un momento.',
  formatInconnu: 'Formato desconocido.',

  choisirImageFond: 'Elegir una imagen de fondo',
  filtreImages: 'Imágenes',
  telechargerCapture: 'Descargar la captura',
  nomCaptureDefaut: 'Captura',
  filtreImagePng: 'Imagen PNG',
  importerVideo: 'Importar un vídeo',
  filtreVideos: 'Vídeos',
  exporterVideo: 'Exportar el vídeo',
  exporterGif: 'Exportar (imagen animada)',
  exporterAudio: 'Exportar (audio)',
  filtreVideo: 'Vídeo',
  filtreImageAnimee: 'Imagen animada',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Elegir una carpeta compartida',
  choisirDossierPartageMessage:
    'Elige una carpeta sincronizada (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Subtítulos',
  exporterSousTitres: 'Exportar los subtítulos',
  filtreSousTitres: 'Subtítulos SubRip',

  ecranIntegre: 'Pantalla integrada',
  ecranNumero: 'Pantalla {n}',
  sourcePleinEcran: 'Pantalla completa · {name}',
  sourceFenetre: 'Ventana · {name}',

  videoIntrouvable: 'No se encuentra el vídeo.',
  dossierIntrouvable: 'No se encuentra la carpeta.',
  titreVide: 'El título no puede estar vacío.',
  chapitresInvalides: 'Capítulos no válidos.',
  tagsInvalides: 'Etiquetas no válidas.',
  placerDansCorbeille: 'Primero mueve el vídeo a la papelera.',
  copieDe: 'Copia de {title}',
  nomDossierVide: 'Ponle un nombre a la carpeta.',
  nomDossierTropLong: 'Nombre demasiado largo (máximo {max} caracteres).',

  captureIntrouvable: 'Esta captura ya no existe.',
  identifiantInvalide: 'Identificador no válido.',
  texteInvalide: 'Texto no válido.',

  majServeurInjoignable:
    'No se puede conectar con el servidor de actualizaciones. Comprueba la conexión.',
  majEchec: 'No se han podido buscar actualizaciones.',

  transcriptionAnnulee: 'Transcripción cancelada.',
  modeleOccupe: 'Espera a que termine la transcripción en curso antes de eliminar el modelo.',
  modeleAbsent: 'Primero descarga el modelo de transcripción.',
  transcriptionEchouee: 'La transcripción ha fallado.',
  telechargementModeleImpossible:
    'No se puede descargar. Comprueba tu conexión a internet y vuelve a intentarlo.',

  modeleErreurHttp: 'No se puede descargar (error {status}).',
  modeleReponseVide: 'No se puede descargar (respuesta vacía).',
  modeleFichierInattendu: 'Archivo del modelo inesperado.',
  modeleInterrompu: 'Descarga interrumpida. Vuelve a intentarlo.',
  modeleAltere: 'El archivo {file} del modelo está dañado. Vuelve a intentarlo.',

  moteurArrete: 'El motor de transcripción se ha detenido.',
  transcriptionEchoueeDetail: 'La transcripción ha fallado: {detail}',

  ffmpegIndisponible: 'ffmpeg no está disponible para esta plataforma.',
  ffmpegEchec: 'ffmpeg ha fallado (código {code}): {detail}',
  miniatureImpossible: 'No se puede crear la miniatura: {detail}',
  pasDeSon: 'Este vídeo no tiene sonido.',
  extractionSonImpossible: 'No se puede extraer el sonido: {detail}',

  dimensionsIllisibles: 'No se pueden leer las dimensiones del vídeo.',
  pasDeSousTitres: 'Este vídeo aún no tiene subtítulos.',
  policeIntrouvable: 'No se encuentra la fuente de los subtítulos.',
  sousTitresInvalides: 'Subtítulos no válidos.',

  montageInvalide: 'Edición no válida.',
  garderUnClip: 'Conserva al menos un clip.',
  tropDeClips: 'Demasiados clips.',
  clipInvalide: 'Clip no válido.',
  choisirAutreVideo: 'Elige otro vídeo.',
  montageEnCours: 'Ya hay una edición en curso.',
  montageVide: 'La edición está vacía.',
  clipIntrouvable: 'No se encuentra un clip de la edición.',
  montageEchec: 'La edición ha fallado: {detail}',

  conversionEchouee: 'La conversión del vídeo ha fallado.',
  conversionEchoueeDetail: 'La conversión del vídeo ha fallado. {detail}',
  enregistrementInacheve: 'La grabación no ha terminado correctamente.',
} satisfies Catalog['principal']
