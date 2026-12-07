import type { Catalog } from '../../types'

export default {
  titre: 'Cipta akaun percuma anda',
  description:
    'Anda telah merakam beberapa video pertama anda. Untuk terus merakam, cipta akaun anda: percuma dan hanya mengambil masa seminit.',
  email: 'Alamat e-mel',
  nom: 'Nama',
  profil: 'Anda menggunakan Sargo Clip',
  profilEntreprise: 'Untuk syarikat',
  profilPersonnel: 'Untuk kegunaan peribadi',
  entreprise: 'Syarikat',
  consentement: 'Terima berita daripada Sargo Digital melalui e-mel',
  confidentialite:
    'Video anda kekal pada komputer anda. Hanya maklumat ini dihantar kepada Sargo Digital.',
  recevoirCode: 'Dapatkan kod saya',
  codeTitre: 'Masukkan kod anda',
  codeDescription: 'Kami telah menghantar kod 6 digit ke {email}. Kod ini sah selama 10 minit.',
  code: 'Kod',
  activer: 'Aktifkan akaun saya',
  renvoyer: 'Hantar semula kod',
  modifier: 'Tukar alamat e-mel',
  active: 'Akaun diaktifkan',
  codeEnvoye: 'Kod dihantar',
  erreurEmail: 'Alamat e-mel tidak sah.',
  erreurNom: 'Masukkan nama anda.',
  erreurEntreprise: 'Masukkan nama syarikat anda.',
  erreurPatientez: 'Kod baru sahaja dihantar. Tunggu seminit sebelum meminta kod lain.',
  erreurTropDeDemandes: 'Terlalu banyak permintaan. Cuba lagi kemudian.',
  erreurCodeFaux: 'Kod tidak betul.',
  erreurCodeExpire: 'Kod ini tidak lagi sah. Minta kod baharu.',
  erreurTropEssais: 'Terlalu banyak percubaan. Minta kod baharu.',
  erreurReseau: 'Tidak dapat menyambung. Semak sambungan Internet anda dan cuba lagi.',
  erreurService: 'Perkhidmatan tidak tersedia buat sementara waktu. Cuba lagi kemudian.',
  confidentialiteReglages:
    'Tiada statistik penggunaan. Video, transkrip dan tetapan anda kekal pada komputer ini. Internet hanya digunakan untuk mencipta akaun anda (e-mel, nama, syarikat), memuat turun model transkripsi (jika anda bersetuju) dan menyemak kemas kini (boleh dimatikan).',
} satisfies Catalog['compte']
