import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Hoje',
  hier: 'Ontem',
  ajouteesRecemment: 'Adicionados recentemente',
  enregistree: 'Gravado {quand}',
  ajoutee: 'Adicionado {quand}',
  vueEnEntier: 'Visto até ao fim',
  arreteeA: 'Parado em {position} de {duree}',
  pasEncoreVue: 'Ainda não visto',
  reprendre: 'Retomar',
  revoir: 'Rever',
  lire: 'Reproduzir',
  retirer: 'Remover «{title}»',
  maBibliotheque: 'A minha biblioteca',
  historique: 'Histórico',
  aRegarderPlusTard: 'Ver mais tarde',
  effacerHistorique: 'Limpar histórico',
  videHistoriqueTitre: 'Nenhum vídeo visto recentemente',
  videHistoriqueTexte: 'Os vídeos que abre aparecem aqui, com o ponto onde parou.',
  videPlusTardTitre: 'Nada para ver por enquanto',
  videPlusTardTexte: 'Adicione um vídeo pelo menu «…» para encontrá-lo aqui depois.',
} satisfies Catalog['historique']
