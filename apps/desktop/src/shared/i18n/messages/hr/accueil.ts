import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: 'Snimite svoj prvi videozapis',
  premiereVideoTexte: 'Pokažite zaslon i objasnite naglas. Sve ostaje na vašem računalu.',
  enregistrerVideo: 'Snimi videozapis',
  importerVideo: 'Uvezi videozapis',
  videosImportees: {
    one: '{count} videozapis uvezen',
    few: '{count} videozapisa uvezena',
    other: '{count} videozapisa uvezeno',
  },
  formatNonPrisEnCharge: 'Format nije podržan: {fichiers}',
  dernieresVideos: 'Vaši najnoviji videozapisi',
  lireVideo: 'Reproduciraj „{title}“',
  bienDemarrer: 'Prvi koraci',
  etapesFaites: '{fait} / {total}',
  progression: 'Napredak',
  etapeFaite: '(obavljeno)',
  etapeAFaire: '(nije obavljeno)',
  etapeInstaller: 'Instalirajte Sargo Clip',
  etapeInstallerAide: 'Gotovo, dobro došli!',
  etapeEnregistrer: 'Snimite videozapis',
  etapeEnregistrerAide: 'Za početak je dovoljna jedna minuta',
  etapeRanger: 'Premjestite videozapis u mapu',
  etapeRangerAide: 'Da biste lakše pronašli svoje videozapise',
  etapeRevoir: 'Ponovno pogledajte videozapis',
  etapeRevoirAide: 'Povijest pamti gdje ste stali',
} satisfies Catalog['accueil']
