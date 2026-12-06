import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Menegak 9:16',
  formatCarree: 'Segi empat sama',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Tengah',
  cadrageGauche: 'Kiri',
  cadrageDroite: 'Kanan',
  cadrageImageEntiere: 'Bingkai penuh',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Fail tidak dapat disediakan. {message}',
  partageEchoue: 'Perkongsian gagal.',
  copieDansDossier: 'Disalin ke “{folder}”: salin pautan daripada perkhidmatan storan anda.',
  videoCopiee: 'Video disalin: tampalkannya dalam e-mel atau perbualan.',
  gifCopie: 'GIF disalin: tampalkannya dalam e-mel atau perbualan.',
  audioCopie: 'Fail audio disalin: tampalkannya dalam e-mel atau perbualan.',
  videoExportee: 'Video dieksport ke “{folder}”',
  gifExporte: 'GIF dieksport ke “{folder}”',
  audioExporte: 'Fail audio dieksport ke “{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Kongsi video',
  fermer: 'Tutup',
  glisserVers: 'Seret ke dalam e-mel atau perbualan',
  glisserMiniature: 'Seret lakaran kecil ke dalam e-mel atau perbualan.',
  format: 'Format',
  qualite: 'Kualiti',
  qualiteOriginale: 'Asal',
  qualiteOriginaleTaille: 'Asal · {size}',
  qualiteOptimisee: 'Dioptimumkan · 720p',
  qualiteOptimiseeTaille: 'Dioptimumkan · 720p · {size}',
  aideOptimisee:
    '“Dioptimumkan”: versi 720p yang lebih ringan, sesuai untuk e-mel dan apl pemesejan.',
  cadrage: 'Pembingkaian',
  aideVerticaleEntiere: 'Untuk cerita dan video pendek: seluruh bingkai, pada latar kabur.',
  aideVerticaleRecadree:
    'Untuk cerita dan video pendek: bingkai dipangkas, pilih bahagian yang dikekalkan.',
  aideCarreeEntiere: 'Untuk suapan: seluruh bingkai, pada latar kabur.',
  aideCarreeRecadree: 'Untuk suapan: bingkai dipangkas, pilih bahagian yang dikekalkan.',
  aideGif:
    'Klip {seconds} saat bermula pada {position} (kedudukan main balik), tanpa bunyi. Untuk dimasukkan dalam e-mel atau tiket.',
  pasDeSon: 'Video ini tiada bunyi.',
  sonSeul: 'Bunyi sahaja, dalam format M4A (AAC).',
  sousTitresIncrustes: 'Sari kata terbenam',
  sousTitresIncrustesAide: 'Dengan gaya daripada skrin Sari kata, sentiasa kelihatan.',
  mention: 'Kredit “{credit}” ditambah pada fail yang dikongsi.',
  preparationVideo: 'Menyediakan video',
  preparationGif: 'Menyediakan GIF',
  preparationAudio: 'Menyediakan audio',
  preparationVideoPourcentage: 'Menyediakan video… {percent}%',
  preparationGifPourcentage: 'Menyediakan GIF… {percent}%',
  preparationAudioPourcentage: 'Menyediakan audio… {percent}%',
  tropLourde:
    'Terlalu besar untuk kebanyakan e-mel (had kira-kira 25 MB). Pilih “Dioptimumkan” atau gunakan folder perkongsian anda.',
  depasseLimite:
    'Fail melebihi 25 MB: sebaiknya gunakan folder perkongsian anda untuk mendapatkan pautan.',

  // ShareDialog.tsx — actions
  copierVideo: 'Salin video',
  copierGif: 'Salin GIF',
  copierAudio: 'Salin audio',
  copierVideoAide: 'Kemudian tampalkannya dalam e-mel atau apl pemesejan',
  copierGifAide: 'Kemudian tampalkannya dalam e-mel atau apl pemesejan',
  copierAudioAide: 'Kemudian tampalkannya dalam e-mel atau apl pemesejan',
  partager: 'Kongsi…',
  partagerAide: 'AirDrop, Mail, Mesej dan apl anda yang lain',
  afficherDansDossier: 'Tunjukkan dalam folder',
  afficherDansDossierAide: 'Untuk melampirkannya atau menyeretnya dari pengurus fail',
  exporter: 'Eksport…',
  exporterAide: 'Simpan salinan di mana-mana sahaja',
  envoyerDossierPartage: 'Hantar ke folder perkongsian saya',
  envoyerDossierPartageAide: '{folder} · kemudian salin pautan daripada perkhidmatan anda',
  choisirDossierPartage: 'Pilih folder perkongsian…',
  choisirDossierPartageAide:
    'Folder yang disegerakkan (OneDrive, Google Drive, Dropbox, iCloud) untuk mendapatkan pautan',
  changerDossier: 'Tukar folder',
} satisfies Catalog['partage']
