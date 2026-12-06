import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Vertikal 9:16',
  formatCarree: 'Persegi',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Tengah',
  cadrageGauche: 'Kiri',
  cadrageDroite: 'Kanan',
  cadrageImageEntiere: 'Bingkai penuh',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Berkas tidak dapat disiapkan. {message}',
  partageEchoue: 'Gagal membagikan.',
  copieDansDossier: 'Disalin ke “{folder}”: salin tautannya dari layanan penyimpanan Anda.',
  videoCopiee: 'Video disalin: tempelkan ke email atau percakapan.',
  gifCopie: 'GIF disalin: tempelkan ke email atau percakapan.',
  audioCopie: 'Berkas audio disalin: tempelkan ke email atau percakapan.',
  videoExportee: 'Video diekspor ke “{folder}”',
  gifExporte: 'GIF diekspor ke “{folder}”',
  audioExporte: 'Berkas audio diekspor ke “{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Bagikan video',
  fermer: 'Tutup',
  glisserVers: 'Seret ke email atau percakapan',
  glisserMiniature: 'Seret gambar mini ke email atau percakapan.',
  format: 'Format',
  qualite: 'Kualitas',
  qualiteOriginale: 'Asli',
  qualiteOriginaleTaille: 'Asli · {size}',
  qualiteOptimisee: 'Dioptimalkan · 720p',
  qualiteOptimiseeTaille: 'Dioptimalkan · 720p · {size}',
  aideOptimisee:
    '“Dioptimalkan”: versi 720p yang lebih ringan, dibuat untuk email dan aplikasi pesan.',
  cadrage: 'Pembingkaian',
  aideVerticaleEntiere: 'Untuk story dan video pendek: seluruh bingkai, di atas latar buram.',
  aideVerticaleRecadree:
    'Untuk story dan video pendek: bingkai dipotong, pilih bagian yang dipertahankan.',
  aideCarreeEntiere: 'Untuk feed: seluruh bingkai, di atas latar buram.',
  aideCarreeRecadree: 'Untuk feed: bingkai dipotong, pilih bagian yang dipertahankan.',
  aideGif:
    'Cuplikan {seconds} detik mulai dari {position} (posisi pemutaran), tanpa suara. Untuk disisipkan ke email atau tiket.',
  pasDeSon: 'Video ini tidak memiliki suara.',
  sonSeul: 'Suara saja, dalam format M4A (AAC).',
  sousTitresIncrustes: 'Subtitel tertanam',
  sousTitresIncrustesAide: 'Dengan gaya dari layar Subtitel, selalu terlihat.',
  mention: 'Keterangan “{credit}” ditambahkan ke berkas yang dibagikan.',
  preparationVideo: 'Menyiapkan video',
  preparationGif: 'Menyiapkan GIF',
  preparationAudio: 'Menyiapkan audio',
  preparationVideoPourcentage: 'Menyiapkan video… {percent}%',
  preparationGifPourcentage: 'Menyiapkan GIF… {percent}%',
  preparationAudioPourcentage: 'Menyiapkan audio… {percent}%',
  tropLourde:
    'Terlalu besar untuk sebagian besar email (batas sekitar 25 MB). Pilih “Dioptimalkan” atau gunakan folder berbagi Anda.',
  depasseLimite:
    'Berkas melebihi 25 MB: sebaiknya gunakan folder berbagi Anda untuk mendapatkan tautan.',

  // ShareDialog.tsx — actions
  copierVideo: 'Salin video',
  copierGif: 'Salin GIF',
  copierAudio: 'Salin audio',
  copierVideoAide: 'Lalu tempelkan ke email atau aplikasi pesan',
  copierGifAide: 'Lalu tempelkan ke email atau aplikasi pesan',
  copierAudioAide: 'Lalu tempelkan ke email atau aplikasi pesan',
  partager: 'Bagikan…',
  partagerAide: 'AirDrop, Mail, Pesan, dan aplikasi Anda lainnya',
  afficherDansDossier: 'Tampilkan di folder',
  afficherDansDossierAide: 'Untuk melampirkan atau menyeretnya dari pengelola berkas',
  exporter: 'Ekspor…',
  exporterAide: 'Simpan salinan di mana saja',
  envoyerDossierPartage: 'Kirim ke folder berbagi saya',
  envoyerDossierPartageAide: '{folder} · lalu salin tautannya dari layanan Anda',
  choisirDossierPartage: 'Pilih folder berbagi…',
  choisirDossierPartageAide:
    'Folder tersinkron (OneDrive, Google Drive, Dropbox, iCloud) untuk mendapatkan tautan',
  changerDossier: 'Ganti folder',
} satisfies Catalog['partage']
