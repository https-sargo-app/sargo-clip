import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Navegação principal',
  accueil: 'Início',
  maBibliotheque: 'Minha biblioteca',
  aRegarderPlusTard: 'Assistir depois',
  historique: 'Histórico',
  reglages: 'Ajustes',
  miseAJourPrete: 'Atualização pronta',
  version: 'Versão {version}',
  redemarrer: 'Reiniciar',
  enregistrerVideo: 'Gravar um vídeo',
  rechercher: 'Pesquisar vídeos, pastas e transcrições',
  aLInstant: 'agora mesmo',
  erreurAutorisations:
    'O Sargo Clip não tem acesso à tela, à câmera ou ao microfone. Verifique as permissões.',
  erreurIntrouvable: 'A câmera ou o microfone escolhido não foi encontrado. Escolha outro.',
  erreurOccupe: 'A câmera ou o microfone já está sendo usado por outro aplicativo.',
  erreurDemarrage: 'Não foi possível iniciar a gravação.',
  erreurInconnue: 'Ocorreu um erro. Tente novamente em instantes.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
