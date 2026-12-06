import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Batal',
  termine: 'Selesai',
  fermer: 'Tutup',
  camera: 'Kamera',
  apercuCamera: 'Pratonton kamera',
  niveauMicro: 'Aras mikrofon',
  notesOrateur: 'Nota penceramah',
  couleurLibre: 'Warna tersuai',
  aucuneCamera: 'Tiada kamera ditemui',
  pourcentage: '{value}%',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Kawasan untuk dikaburkan',
  flouChoisirZones: 'Pilih kawasan untuk dikaburkan',
  zoneFloutee: 'Kawasan dikaburkan',
  retirerZoneFloutee: 'Alih keluar kawasan kabur {number}',
  flouMaximum: { other: 'Maksimum {count} kawasan' },
  flouConsigne: 'Seret untuk memilih kawasan yang hendak dikaburkan',
  toutEffacer: 'Kosongkan semua',

  // Bubble.tsx
  bulleTitre: 'Gelembung kamera',
  afficherCamera: 'Tunjukkan kamera',
  tailleEtFormeBulle: 'Saiz dan bentuk gelembung',
  tailleBulle: 'Saiz gelembung',
  reglagesCamera: 'Tetapan kamera',
  fermerPanneauCamera: 'Tutup tetapan kamera',
  forme: 'Bentuk',
  filtre: 'Penapis',
  arrierePlan: 'Latar belakang',
  aucunArrierePlan: 'Tiada latar belakang',
  flouLeger: 'Kabur ringan',
  flouFort: 'Kabur kuat',
  fondGrisClair: 'Latar kelabu cerah',
  fondGris: 'Latar kelabu',
  fondNoir: 'Latar hitam',
  imageArrierePlan: 'Imej latar belakang…',
  preparationDetourage: 'Menyediakan pembuangan latar…',
  arrierePlansIndisponibles:
    'Latar belakang tidak tersedia pada komputer ini (pecutan grafik diperlukan).',
  effetMiroir: 'Kesan cermin',

  // CameraStage.tsx
  cameraSeule: 'Kamera sahaja',
  imageCamera: 'Imej kamera',
  quitterPleinEcran: 'Keluar skrin penuh',
  pleinEcran: 'Skrin penuh',

  // Controls.tsx
  controlesEnregistrement: 'Kawalan rakaman',
  arreterEtTerminer: 'Henti dan selesai',
  reprendre: 'Sambung',
  pause: 'Jeda',
  revenirEtRogner: 'Undur dan pangkas',
  dureeEnregistree: 'Tempoh dirakam',
  microMuetDetail: 'Tiada bunyi dikesan: pastikan mikrofon tidak diredam atau dicabut.',
  microMuet: 'Mikrofon diredam?',
  ajouterRepere: 'Tambah penanda',
  ajouterRepereRaccourci: 'Tambah penanda ({keys})',
  repereAjoute: 'Penanda {number} ditambah',
  dessinerEcran: 'Lukis pada skrin',
  recommencer: 'Mula semula',
  annulerEtSupprimer: 'Batal dan padam',

  // Draw.tsx
  dessinEcran: 'Lukisan pada skrin',
  outilsDessin: 'Alat lukisan',

  // Notes.tsx
  notes: 'Nota',
  terminer: 'Selesai',
  modifier: 'Edit',
  fermerNotes: 'Tutup nota',
  texteNotes: 'Teks nota',
  notesExemple:
    '# Pengenalan\nTulis nota anda di sini. Baris yang bermula dengan # menjadi tajuk.',
  aucuneNote: 'Tiada nota. Pilih “Edit” untuk menulisnya.',
  pauseDefilement: 'Jeda tatal',
  lancerDefilement: 'Mula tatal',
  vitesse: 'Kelajuan',
  vitesseDefilement: 'Kelajuan tatal',

  // Ready.tsx
  videoPrete: 'Video anda sudah sedia',
  enregistreeLocalement: 'Disimpan pada komputer ini dalam format MP4.',
  afficherDansDossier: 'Tunjukkan dalam folder',
  ouvrirVideo: 'Buka video',
  partager: 'Kongsi',
  refaireEnregistrement: 'Rakam semula',
  finalisation: 'Memuktamadkan video…',
  conversionLocale: 'Menukar kepada MP4 pada komputer ini.',
  conversionVideo: 'Penukaran video',

  // RecordZone.tsx
  choisirZone: 'Pilih kawasan untuk dirakam',
  zoneConsigne: 'Seret untuk memilih kawasan yang hendak dirakam',

  // Studio.tsx
  fondStudio: 'Latar studio',
  choisirFenetre: 'Pilih tetingkap untuk dirakam',
  choisirFenetreNommee: 'Pilih “{name}”',
  enregistrerFenetreNommee: 'Rakam tetingkap “{name}”',
  fenetresOuvertes: 'Tetingkap terbuka',
  rechercheFenetres: 'Mencari tetingkap…',
  fenetreConsigne: 'Halakan penuding pada tetingkap, kemudian klik untuk merakamnya',
  fenetreChoisie: 'Tetingkap dipilih',

  // Trim.tsx
  secondesRognees: '{seconds} s dipangkas',
  retablir: 'Pulihkan',
  reprendreEnregistrement: 'Sambung rakaman',
  rognerFin: 'Pangkas penghujung rakaman',
  dureeARogner: 'Tempoh untuk dipangkas',
  quitter: 'Tutup',
  rognerResume: 'akan dipangkas · boleh dipulihkan sehingga rakaman tamat',
  rogner: 'Pangkas',
} satisfies Catalog['enregistreur']
