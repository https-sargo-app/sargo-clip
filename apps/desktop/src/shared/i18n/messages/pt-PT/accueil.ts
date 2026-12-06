import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: 'Grave o seu primeiro vídeo',
  premiereVideoTexte: 'Mostre o seu ecrã e explique em voz alta. Tudo fica no seu computador.',
  enregistrerVideo: 'Gravar um vídeo',
  importerVideo: 'Importar um vídeo',
  videosImportees: {
    one: 'Vídeo importado',
    many: '{count} vídeos importados',
    other: '{count} vídeos importados',
  },
  formatNonPrisEnCharge: 'Formato incompatível: {fichiers}',
  dernieresVideos: 'Os seus vídeos recentes',
  lireVideo: 'Reproduzir «{title}»',
  bienDemarrer: 'Primeiros passos',
  etapesFaites: '{fait} / {total}',
  progression: 'Progresso',
  etapeFaite: '(concluído)',
  etapeAFaire: '(pendente)',
  etapeInstaller: 'Instalar o Sargo Clip',
  etapeInstallerAide: 'Pronto, boas-vindas!',
  etapeEnregistrer: 'Gravar um vídeo',
  etapeEnregistrerAide: 'Um minuto basta para começar',
  etapeRanger: 'Mover um vídeo para uma pasta',
  etapeRangerAide: 'Para encontrar os seus vídeos com facilidade',
  etapeRevoir: 'Rever um vídeo',
  etapeRevoirAide: 'O histórico lembra onde parou',
} satisfies Catalog['accueil']
