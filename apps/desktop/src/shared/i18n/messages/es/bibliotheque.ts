import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mi biblioteca',
  nouveauDossier: 'Nueva carpeta',
  nouvelleVideo: 'Nuevo vídeo',
  contenus: 'Contenido',
  videos: 'Vídeos',
  archives: 'Archivados',
  capturesEcran: 'Capturas de pantalla',
  corbeille: 'Papelera',
  nbVideos: { one: '{count} vídeo', many: '{count} vídeos', other: '{count} vídeos' },
  videosImportees: {
    one: 'Vídeo importado',
    many: '{count} vídeos importados',
    other: '{count} vídeos importados',
  },
  formatNonPrisEnCharge: 'Formato no compatible: {fichiers}',
  dossiers: 'Carpetas',
  filtrerParTag: 'Filtrar por etiqueta',
  toutesMesVideos: 'Todos mis vídeos',
  videArchivesTitre: 'No hay vídeos archivados',
  videArchivesTexte:
    'Los vídeos archivados siguen accesibles por su enlace, sin llenar la biblioteca.',
  videFiltreTitre: 'No se han encontrado vídeos',
  videFiltreTexte: 'Prueba con otro filtro u otra búsqueda.',
  videTitre: 'Aún no hay vídeos',
  videTexte:
    'Tus grabaciones aparecen aquí en cuanto terminan. También puedes arrastrar un archivo de vídeo a esta página.',
  actionsGroupees: 'Acciones en lote',
  selectionnees: {
    one: '{count} seleccionado',
    many: '{count} seleccionados',
    other: '{count} seleccionados',
  },
  deplacer: 'Mover',
  archiver: 'Archivar',
  supprimer: 'Eliminar',
  annulerSelection: 'Anular selección',
} satisfies Catalog['bibliotheque']
