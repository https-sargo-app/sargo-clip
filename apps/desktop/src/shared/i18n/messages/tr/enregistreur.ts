import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'İptal',
  termine: 'Bitti',
  fermer: 'Kapat',
  camera: 'Kamera',
  apercuCamera: 'Kamera önizlemesi',
  niveauMicro: 'Mikrofon düzeyi',
  notesOrateur: 'Konuşmacı notları',
  couleurLibre: 'Özel renk',
  aucuneCamera: 'Kamera algılanmadı',
  pourcentage: '%{value}',
  secondes: '{seconds} sn',

  // Blur.tsx
  flouTitre: 'Bulanıklaştırılacak alanlar',
  flouChoisirZones: 'Bulanıklaştırılacak alanları seçin',
  zoneFloutee: 'Bulanık alan',
  retirerZoneFloutee: 'Bulanık alanı kaldır: {number}',
  flouMaximum: { one: 'En fazla {count} alan', other: 'En fazla {count} alan' },
  flouConsigne: 'Bulanıklaştırılacak alanları seçmek için sürükleyin',
  toutEffacer: 'Tümünü temizle',

  // Bubble.tsx
  bulleTitre: 'Kamera balonu',
  afficherCamera: 'Kamerayı göster',
  tailleEtFormeBulle: 'Balon boyutu ve şekli',
  tailleBulle: 'Balon boyutu',
  reglagesCamera: 'Kamera ayarları',
  fermerPanneauCamera: 'Kamera panelini kapat',
  forme: 'Şekil',
  filtre: 'Filtre',
  arrierePlan: 'Arka plan',
  aucunArrierePlan: 'Arka plan yok',
  flouLeger: 'Hafif bulanıklık',
  flouFort: 'Güçlü bulanıklık',
  fondGrisClair: 'Açık gri arka plan',
  fondGris: 'Gri arka plan',
  fondNoir: 'Siyah arka plan',
  imageArrierePlan: 'Arka plan görüntüsü…',
  preparationDetourage: 'Arka plan ayırma hazırlanıyor…',
  arrierePlansIndisponibles:
    'Arka planlar bu bilgisayarda kullanılamıyor (grafik hızlandırma gerekli).',
  effetMiroir: 'Ayna efekti',

  // CameraStage.tsx
  cameraSeule: 'Yalnızca kamera',
  imageCamera: 'Kamera görüntüsü',
  quitterPleinEcran: 'Tam ekrandan çık',
  pleinEcran: 'Tam ekran',

  // Controls.tsx
  controlesEnregistrement: 'Kayıt denetimleri',
  arreterEtTerminer: 'Durdur ve bitir',
  reprendre: 'Sürdür',
  pause: 'Duraklat',
  revenirEtRogner: 'Geri git ve kırp',
  dureeEnregistree: 'Kaydedilen süre',
  microMuetDetail:
    'Ses algılanmıyor: mikrofonun sessize alınmadığını veya bağlantısının kesilmediğini denetleyin.',
  microMuet: 'Mikrofon sessiz mi?',
  ajouterRepere: 'İşaret ekle',
  ajouterRepereRaccourci: 'İşaret ekle ({keys})',
  repereAjoute: 'İşaret {number} eklendi',
  dessinerEcran: 'Ekrana çiz',
  recommencer: 'Baştan başla',
  annulerEtSupprimer: 'İptal et ve sil',

  // Draw.tsx
  dessinEcran: 'Ekranda çizim',
  outilsDessin: 'Çizim araçları',

  // Notes.tsx
  notes: 'Notlar',
  terminer: 'Bitti',
  modifier: 'Düzenle',
  fermerNotes: 'Notları kapat',
  texteNotes: 'Not metni',
  notesExemple: '# Giriş\nNotlarınızı buraya yazın. # ile başlayan satır başlık olur.',
  aucuneNote: 'Not yok. Not yazmak için “Düzenle” düğmesini seçin.',
  pauseDefilement: 'Kaydırmayı duraklat',
  lancerDefilement: 'Kaydırmayı başlat',
  vitesse: 'Hız',
  vitesseDefilement: 'Kaydırma hızı',

  // Ready.tsx
  videoPrete: 'Videonuz hazır',
  enregistreeLocalement: 'Bu bilgisayara MP4 biçiminde kaydedildi.',
  afficherDansDossier: 'Klasörde göster',
  ouvrirVideo: 'Videoyu aç',
  partager: 'Paylaş',
  refaireEnregistrement: 'Yeniden kaydet',
  finalisation: 'Video tamamlanıyor…',
  conversionLocale: 'Bu bilgisayarda MP4 biçimine dönüştürülüyor.',
  conversionVideo: 'Video dönüştürülüyor',

  // RecordZone.tsx
  choisirZone: 'Kaydedilecek alanı seçin',
  zoneConsigne: 'Kaydedilecek alanı seçmek için sürükleyin',

  // Studio.tsx
  fondStudio: 'Stüdyo arka planı',
  choisirFenetre: 'Kaydedilecek pencereyi seçin',
  choisirFenetreNommee: 'Seç: “{name}”',
  enregistrerFenetreNommee: 'Pencereyi kaydet: “{name}”',
  fenetresOuvertes: 'Açık pencereler',
  rechercheFenetres: 'Pencereler aranıyor…',
  fenetreConsigne: 'Bir pencerenin üzerine gelin, ardından kaydetmek için tıklayın',
  fenetreChoisie: 'Seçilen pencere',

  // Trim.tsx
  secondesRognees: '{seconds} sn kırpıldı',
  retablir: 'Geri yükle',
  reprendreEnregistrement: 'Kayda devam et',
  rognerFin: 'Kaydın sonunu kırp',
  dureeARogner: 'Kırpılacak süre',
  quitter: 'Çık',
  rognerResume: 'kırpılacak · kayıt bitene kadar geri alınabilir',
  rogner: 'Kırp',
} satisfies Catalog['enregistreur']
