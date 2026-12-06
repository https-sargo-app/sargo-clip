import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'A minha biblioteca',
  nouveauDossier: 'Nova pasta',
  nouvelleVideo: 'Novo vídeo',
  contenus: 'Conteúdo',
  videos: 'Vídeos',
  archives: 'Arquivados',
  capturesEcran: 'Capturas de ecrã',
  corbeille: 'Lixo',
  nbVideos: { one: '{count} vídeo', many: '{count} vídeos', other: '{count} vídeos' },
  videosImportees: {
    one: 'Vídeo importado',
    many: '{count} vídeos importados',
    other: '{count} vídeos importados',
  },
  formatNonPrisEnCharge: 'Formato incompatível: {fichiers}',
  dossiers: 'Pastas',
  filtrerParTag: 'Filtrar por etiqueta',
  toutesMesVideos: 'Todos os meus vídeos',
  videArchivesTitre: 'Nenhum vídeo arquivado',
  videArchivesTexte:
    'Os vídeos arquivados continuam acessíveis pela ligação, sem sobrecarregar a biblioteca.',
  videFiltreTitre: 'Nenhum vídeo encontrado',
  videFiltreTexte: 'Tente outro filtro ou outra pesquisa.',
  videTitre: 'Nenhum vídeo por enquanto',
  videTexte:
    'As suas gravações aparecem aqui assim que terminam. Também pode arrastar um ficheiro de vídeo para esta página.',
  actionsGroupees: 'Ações em lote',
  selectionnees: {
    one: '{count} selecionado',
    many: '{count} selecionados',
    other: '{count} selecionados',
  },
  deplacer: 'Mover',
  archiver: 'Arquivar',
  supprimer: 'Eliminar',
  annulerSelection: 'Limpar seleção',
} satisfies Catalog['bibliotheque']
