import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Hari ini',
  hier: 'Kemarin',
  ajouteesRecemment: 'Baru ditambahkan',
  enregistree: 'Direkam {quand}',
  ajoutee: 'Ditambahkan {quand}',
  vueEnEntier: 'Ditonton sampai habis',
  arreteeA: 'Berhenti di {position} dari {duree}',
  pasEncoreVue: 'Belum ditonton',
  reprendre: 'Lanjutkan',
  revoir: 'Tonton ulang',
  lire: 'Putar',
  retirer: 'Hapus “{title}”',
  maBibliotheque: 'Pustaka Saya',
  historique: 'Riwayat',
  aRegarderPlusTard: 'Tonton nanti',
  effacerHistorique: 'Hapus riwayat',
  videHistoriqueTitre: 'Tidak ada video yang baru ditonton',
  videHistoriqueTexte:
    'Video yang Anda buka muncul di sini, beserta posisi terakhir tempat Anda berhenti.',
  videPlusTardTitre: 'Belum ada yang perlu ditonton',
  videPlusTardTexte: 'Tambahkan video dari menu “…” agar dapat ditemukan di sini nanti.',
} satisfies Catalog['historique']
