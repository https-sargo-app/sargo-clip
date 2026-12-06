import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: 'Graba tu primer vídeo',
  premiereVideoTexte: 'Muestra tu pantalla y explica en voz alta. Todo se queda en tu ordenador.',
  enregistrerVideo: 'Grabar un vídeo',
  importerVideo: 'Importar un vídeo',
  videosImportees: {
    one: 'Vídeo importado',
    many: '{count} vídeos importados',
    other: '{count} vídeos importados',
  },
  formatNonPrisEnCharge: 'Formato no compatible: {fichiers}',
  dernieresVideos: 'Tus últimos vídeos',
  lireVideo: 'Reproducir «{title}»',
  bienDemarrer: 'Primeros pasos',
  etapesFaites: '{fait} / {total}',
  progression: 'Progreso',
  etapeFaite: '(hecho)',
  etapeAFaire: '(pendiente)',
  etapeInstaller: 'Instalar Sargo Clip',
  etapeInstallerAide: '¡Listo, te damos la bienvenida!',
  etapeEnregistrer: 'Grabar un vídeo',
  etapeEnregistrerAide: 'Basta un minuto para empezar',
  etapeRanger: 'Mover un vídeo a una carpeta',
  etapeRangerAide: 'Para encontrar tus vídeos fácilmente',
  etapeRevoir: 'Volver a ver un vídeo',
  etapeRevoirAide: 'El historial recuerda dónde lo dejaste',
} satisfies Catalog['accueil']
