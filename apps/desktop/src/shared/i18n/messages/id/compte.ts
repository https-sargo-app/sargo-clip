import type { Catalog } from '../../types'

export default {
  titre: 'Buat akun gratis Anda',
  description:
    'Anda telah merekam beberapa video pertama Anda. Untuk terus merekam, buat akun Anda: gratis dan hanya butuh satu menit.',
  email: 'Alamat email',
  nom: 'Nama',
  profil: 'Anda menggunakan Sargo Clip',
  profilEntreprise: 'Untuk perusahaan',
  profilPersonnel: 'Untuk keperluan pribadi',
  entreprise: 'Perusahaan',
  consentement: 'Terima kabar terbaru dari Sargo Digital melalui email',
  confidentialite:
    'Video Anda tetap di komputer Anda. Hanya informasi ini yang dikirim ke Sargo Digital.',
  recevoirCode: 'Dapatkan kode saya',
  codeTitre: 'Masukkan kode Anda',
  codeDescription: 'Kami telah mengirim kode 6 digit ke {email}. Kode berlaku selama 10 menit.',
  code: 'Kode',
  activer: 'Aktifkan akun saya',
  renvoyer: 'Kirim ulang kode',
  modifier: 'Ubah alamat email',
  active: 'Akun diaktifkan',
  codeEnvoye: 'Kode terkirim',
  erreurEmail: 'Alamat email tidak valid.',
  erreurNom: 'Masukkan nama Anda.',
  erreurEntreprise: 'Masukkan nama perusahaan Anda.',
  erreurPatientez: 'Kode baru saja dikirim. Tunggu satu menit sebelum meminta kode lagi.',
  erreurTropDeDemandes: 'Terlalu banyak permintaan. Coba lagi nanti.',
  erreurCodeFaux: 'Kode salah.',
  erreurCodeExpire: 'Kode ini sudah tidak berlaku. Minta kode baru.',
  erreurTropEssais: 'Terlalu banyak percobaan. Minta kode baru.',
  erreurReseau: 'Tidak dapat terhubung. Periksa koneksi internet Anda, lalu coba lagi.',
  erreurService: 'Layanan untuk sementara tidak tersedia. Coba lagi nanti.',
  confidentialiteReglages:
    'Tanpa statistik penggunaan. Video, transkrip, dan pengaturan Anda tetap di komputer ini. Internet hanya digunakan untuk membuat akun Anda (email, nama, perusahaan), mengunduh model transkripsi (jika Anda setuju), dan memeriksa pembaruan (dapat dinonaktifkan).',
} satisfies Catalog['compte']
