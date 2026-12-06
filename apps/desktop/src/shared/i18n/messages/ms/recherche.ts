import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list)
  trouveTitre: 'tajuk',
  trouveTag: 'tag',
  trouveChapitre: 'bab',
  trouveTranscription: 'transkrip',

  // SearchDialog.tsx — dialog
  rechercher: 'Cari',
  placeholder: 'Cari video, folder dan transkrip',
  effacer: 'Kosongkan',
  fermer: 'Tutup',
  filtreTout: 'Semua',
  filtreVideos: 'Video',
  filtreDossiers: 'Folder',
  resultats: 'Hasil',
  videos: 'Video',
  recentes: 'Terkini',
  dossiers: 'Folder',
  dossierNbVideos: { other: 'Folder · {count} video' },
  aucunResultat: 'Tiada hasil untuk “{query}”',
  aucunResultatAide:
    'Carian merangkumi tajuk, folder, bab, #tag dan perkataan yang dituturkan dalam video.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigasi',
  ouvrir: 'buka',
  lireAuMoment: 'main pada saat ditemui',
  fermerRaccourci: 'tutup',
} satisfies Catalog['recherche']
