import type { Catalog } from '../../types'

export default {
  formatVideo: 'Vídeo',
  formatVerticale: 'Vertical 9:16',
  formatCarree: 'Cuadrado',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Centro',
  cadrageGauche: 'Izquierda',
  cadrageDroite: 'Derecha',
  cadrageImageEntiere: 'Imagen completa',

  preparationEchouee: 'No se ha podido preparar el archivo. {message}',
  partageEchoue: 'No se ha podido compartir.',
  copieDansDossier: 'Copiado en «{folder}»: copia el enlace desde tu servicio de almacenamiento.',
  videoCopiee: 'Vídeo copiado: pégalo en un correo o una conversación.',
  gifCopie: 'GIF copiado: pégalo en un correo o una conversación.',
  audioCopie: 'Archivo de audio copiado: pégalo en un correo o una conversación.',
  videoExportee: 'Vídeo exportado a «{folder}»',
  gifExporte: 'GIF exportado a «{folder}»',
  audioExporte: 'Archivo de audio exportado a «{folder}»',

  titre: 'Compartir el vídeo',
  fermer: 'Cerrar',
  glisserVers: 'Arrastra a un correo o una conversación',
  glisserMiniature: 'Arrastra la miniatura a un correo o una conversación.',
  format: 'Formato',
  qualite: 'Calidad',
  qualiteOriginale: 'Original',
  qualiteOriginaleTaille: 'Original · {size}',
  qualiteOptimisee: 'Optimizada · 720p',
  qualiteOptimiseeTaille: 'Optimizada · 720p · {size}',
  aideOptimisee:
    '«Optimizada»: versión 720p más ligera, pensada para el correo y las apps de mensajería.',
  cadrage: 'Encuadre',
  aideVerticaleEntiere:
    'Para historias y vídeos cortos: toda la imagen, sobre un fondo desenfocado.',
  aideVerticaleRecadree:
    'Para historias y vídeos cortos: la imagen se recorta; elige la parte que se conserva.',
  aideCarreeEntiere:
    'Para publicaciones en redes sociales: toda la imagen, sobre un fondo desenfocado.',
  aideCarreeRecadree:
    'Para publicaciones en redes sociales: la imagen se recorta; elige la parte que se conserva.',
  aideGif:
    'Fragmento de {seconds} s a partir de {position} (posición de reproducción), sin sonido. Para insertarlo en un correo o una incidencia.',
  pasDeSon: 'Este vídeo no tiene sonido.',
  sonSeul: 'Solo el sonido, en formato M4A (AAC).',
  sousTitresIncrustes: 'Subtítulos incrustados',
  sousTitresIncrustesAide: 'Con el estilo de la pantalla Subtítulos, siempre visibles.',
  mention: 'Se añade la mención «{credit}» al archivo compartido.',
  preparationVideo: 'Preparando el vídeo',
  preparationGif: 'Preparando el GIF',
  preparationAudio: 'Preparando el audio',
  preparationVideoPourcentage: 'Preparando el vídeo… {percent} %',
  preparationGifPourcentage: 'Preparando el GIF… {percent} %',
  preparationAudioPourcentage: 'Preparando el audio… {percent} %',
  tropLourde:
    'Demasiado pesado para la mayoría de los correos (límite de unos 25 MB). Elige «Optimizada» o usa tu carpeta compartida.',
  depasseLimite:
    'El archivo supera los 25 MB: mejor usa tu carpeta compartida para obtener un enlace.',

  copierVideo: 'Copiar el vídeo',
  copierGif: 'Copiar el GIF',
  copierAudio: 'Copiar el audio',
  copierVideoAide: 'Y pégalo en un correo o una app de mensajería',
  copierGifAide: 'Y pégalo en un correo o una app de mensajería',
  copierAudioAide: 'Y pégalo en un correo o una app de mensajería',
  partager: 'Compartir…',
  partagerAide: 'AirDrop, Mail, Mensajes y tus otras apps',
  afficherDansDossier: 'Mostrar en la carpeta',
  afficherDansDossierAide: 'Para adjuntarlo o arrastrarlo desde el explorador de archivos',
  exporter: 'Exportar…',
  exporterAide: 'Guardar una copia donde quieras',
  envoyerDossierPartage: 'Enviar a mi carpeta compartida',
  envoyerDossierPartageAide: '{folder} · luego copia el enlace desde tu servicio',
  choisirDossierPartage: 'Elegir una carpeta compartida…',
  choisirDossierPartageAide:
    'Una carpeta sincronizada (OneDrive, Google Drive, Dropbox, iCloud) para obtener un enlace',
  changerDossier: 'Cambiar de carpeta',
} satisfies Catalog['partage']
