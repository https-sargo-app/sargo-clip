import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Tetapan',
  ongletGeneral: 'Umum',
  ongletEnregistrement: 'Rakaman',
  ongletSousTitres: 'Sari kata',
  ongletDonnees: 'Data',
  ongletAPropos: 'Perihal',
  enregistrer: 'Simpan',
  annuler: 'Batal',
  supprimer: 'Padam',
  modificationsEnregistrees: 'Perubahan disimpan',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Bahasa',
  langueOrdinateur: 'Bahasa komputer',
  langueRedemarrage: 'Bahasa baharu digunakan apabila Sargo Clip dimulakan semula.',
  redemarrerMaintenant: 'Mulakan semula sekarang',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Folder perkongsian',
  partageLead:
    'Folder yang disegerakkan (OneDrive, Google Drive, Dropbox, iCloud…) tempat “Hantar ke folder perkongsian saya” menyalin video anda.',
  aucunDossier: 'Tiada folder dipilih.',
  changerDossier: 'Tukar folder…',
  choisirDossier: 'Pilih folder…',
  retirer: 'Alih keluar',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Kemas kini',
  majLead: 'Versi baharu diterbitkan di halaman GitHub projek.',
  majAuDemarrage: 'Semak semasa permulaan',
  majAuDemarrageAide: 'Hanya nombor versi terkini diminta; tiada data dihantar.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Rakaman',
  recLead: 'Tetapan yang digunakan pada setiap rakaman baharu.',
  qualiteVideo: 'Kualiti video',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: resolusi skrin, sehingga 1440p. 4K menghasilkan fail yang lebih besar.',
  compteARebours: 'Kira detik',
  compteAReboursAide: 'Tiga saat sebelum bermula',
  inverserCamera: 'Balikkan kamera',
  inverserCameraAide: 'Kesan cermin pada gelembung',
  sonOrdinateur: 'Audio komputer',
  sonOrdinateurAide: 'Dirakam bersama mikrofon (video, muzik, pemberitahuan)',
  surlignerClics: 'Serlahkan klik',
  surlignerClicsAideMac:
    'Dalam mod Skrin atau Kawasan. macOS meminta kebenaran “Pemantauan Input”.',
  surlignerClicsAide: 'Dalam mod Skrin atau Kawasan: bulatan merah pada setiap klik',
  zoomClics: 'Zum pada klik',
  zoomClicsAide: 'Dalam mod Skrin atau Kawasan: zum dicadangkan semasa menyunting',
  masquerIcones: 'Sembunyikan ikon desktop',
  masquerIconesAide: 'Semasa merakam; ikon kembali apabila dihentikan',
  raccourcisTitre: 'Pintasan papan kekunci',
  raccourciDemarrer: 'Mula / henti',
  raccourciRepere: 'Tambah penanda (semasa merakam)',
  raccourciCapture: 'Tangkapan skrin',
  raccourciRechercher: 'Cari',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Sari kata',
  sousTitresLead: 'Transkripsi pada komputer ini, tanpa menghantar audio.',
  genererAuto: 'Jana secara automatik',
  genererAutoAide: 'Sebaik sahaja rakaman tamat, setelah model dipasang',
  langueParlee: 'Bahasa pertuturan',
  detecter: 'Kesan',
  langueFr: 'Perancis',
  langueEn: 'Inggeris',
  langueEs: 'Sepanyol',
  langueDe: 'Jerman',
  langueIt: 'Itali',
  languePt: 'Portugis',
  langueNl: 'Belanda',
  langueAr: 'Arab',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Model transkripsi dipadam',
  modeleTitre: 'Model transkripsi',
  modeleLead: 'Whisper, dimuat turun sekali sahaja kemudian digunakan di luar talian.',
  modeleTelechargement: 'Memuat turun: {received} daripada {total}',
  modeleProgression: 'Muat turun model',
  annulerTelechargement: 'Batalkan muat turun',
  modeleInstalle: 'Dipasang · {size}',
  supprimerModele: 'Padam model…',
  modeleNonInstalle: 'Tidak dipasang · {size} untuk dimuat turun',
  telechargerModele: 'Muat turun model',
  supprimerModeleTitre: 'Padam model transkripsi?',
  supprimerModeleTexte:
    'Sari kata yang telah dicipta dikekalkan. Anda perlu memuat turun semula model ({size}) untuk mentranskripsi video baharu.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Storan',
  stockageLead: 'Video anda kekal pada komputer ini.',
  stockageUtilise: { other: '{size} digunakan · {count} video' },
  ouvrirDossier: 'Buka folder',
  conservationTitre: 'Pengekalan',
  conservationLead:
    'Video yang diarkibkan dialihkan ke Tong Sampah selepas tempoh ini, kemudian dipadam 30 hari kemudian.',
  conservationLabel: 'Pengekalan video yang diarkibkan',
  conservation6Mois: '6 bulan',
  conservation1An: '1 tahun',
  conservation2Ans: '2 tahun',
  conservationJamais: 'Tidak pernah',

  // screens/reglages/Reglages.tsx — About
  version: 'Versi {version}',
  licenceTexte:
    'Apl percuma dan sumber terbuka, diterbitkan oleh Sargo Digital di bawah lesen Apache 2.0.',
  redemarrerInstaller: 'Mulakan semula dan pasang',
  ouvrirPageProjet: 'Buka halaman projek',
  rechercherMaj: 'Semak kemas kini',
  licencesTitre: 'Lesen dan kod sumber',
  licencesLead:
    'Sargo Clip dibina menggunakan perisian sumber terbuka, termasuk Electron, FFmpeg (lesen GPL) dan ONNX Runtime. Kod sumber apl dan FFmpeg tersedia.',
  voirLicences: 'Lihat lesen',
  codeSource: 'Kod sumber',
  confidentialiteTitre: 'Privasi',
  confidentialiteLead:
    'Tiada akaun, tiada statistik penggunaan. Video, transkrip dan tetapan anda kekal pada komputer ini. Internet hanya digunakan untuk memuat turun model transkripsi (jika anda bersetuju) dan untuk menyemak kemas kini (boleh dimatikan).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Tiada semakan kemas kini sejak dimulakan.',
  majEtatRecherche: 'Mencari versi baharu…',
  majEtatAJour: 'Anda menggunakan versi terkini.',
  majEtatDisponible: 'Versi {version} tersedia, memuat turun…',
  majEtatTelechargement: 'Memuat turun versi {version}: {percent}%',
  majEtatPrete: 'Versi {version} sudah sedia. Mulakan semula untuk memasangnya.',
  majEtatNonPrisEnCharge:
    'Kemas kini automatik tersedia dalam apl yang dipasang. Versi baharu boleh dimuat turun dari halaman projek.',
} satisfies Catalog['reglages']
