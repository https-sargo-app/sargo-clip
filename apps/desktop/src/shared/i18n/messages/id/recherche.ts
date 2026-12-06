import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list)
  trouveTitre: 'judul',
  trouveTag: 'tag',
  trouveChapitre: 'bab',
  trouveTranscription: 'transkrip',

  // SearchDialog.tsx — dialog
  rechercher: 'Cari',
  placeholder: 'Cari video, folder, dan transkrip',
  effacer: 'Bersihkan',
  fermer: 'Tutup',
  filtreTout: 'Semua',
  filtreVideos: 'Video',
  filtreDossiers: 'Folder',
  resultats: 'Hasil',
  videos: 'Video',
  recentes: 'Terbaru',
  dossiers: 'Folder',
  dossierNbVideos: { other: 'Folder · {count} video' },
  aucunResultat: 'Tidak ada hasil untuk “{query}”',
  aucunResultatAide:
    'Pencarian mencakup judul, folder, bab, #tag, dan kata-kata yang diucapkan dalam video.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigasi',
  ouvrir: 'buka',
  lireAuMoment: 'putar di bagian yang ditemukan',
  fermerRaccourci: 'tutup',
} satisfies Catalog['recherche']
