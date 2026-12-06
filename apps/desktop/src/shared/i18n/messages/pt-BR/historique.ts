import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Hoje',
  hier: 'Ontem',
  ajouteesRecemment: 'Adicionados recentemente',
  enregistree: 'Gravado {quand}',
  ajoutee: 'Adicionado {quand}',
  vueEnEntier: 'Assistido até o fim',
  arreteeA: 'Parado em {position} de {duree}',
  pasEncoreVue: 'Ainda não assistido',
  reprendre: 'Retomar',
  revoir: 'Rever',
  lire: 'Reproduzir',
  retirer: 'Remover “{title}”',
  maBibliotheque: 'Minha biblioteca',
  historique: 'Histórico',
  aRegarderPlusTard: 'Assistir depois',
  effacerHistorique: 'Limpar histórico',
  videHistoriqueTitre: 'Nenhum vídeo assistido recentemente',
  videHistoriqueTexte: 'Os vídeos que você abre aparecem aqui, com o ponto onde você parou.',
  videPlusTardTitre: 'Nada para assistir por enquanto',
  videPlusTardTexte: 'Adicione um vídeo pelo menu “…” para encontrá-lo aqui depois.',
} satisfies Catalog['historique']
