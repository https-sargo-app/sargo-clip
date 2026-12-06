import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} ekran görüntüsü', other: '{count} ekran görüntüsü' },
  nbAnnotations: { one: '{count} ek açıklama', other: '{count} ek açıklama' },
  captureSupprimee: 'Ekran görüntüsü çöp sepetine taşındı',
  aucuneCapture: 'Ekran görüntüsü yok',
  aucuneCaptureTexte:
    'Ekranın bir alanını yakalayın, ek açıklama ekleyin ve görüntüyü tek tıkla paylaşın.',
  prendreCapture: 'Ekran görüntüsü al',
  ouRaccourci: 'veya {keys}',
  supprimerCapture: 'Sil: “{title}”',
  supprimerCaptureTitre: 'Bu ekran görüntüsü silinsin mi?',
  supprimerCaptureTexte: 'Görüntü, ek açıklamalarıyla birlikte bilgisayarın çöp sepetine taşınır.',
  annuler: 'İptal',
  supprimer: 'Sil',

  // screens/capture/Zone.tsx
  choisirZone: 'Yakalanacak alanı seçin',
  glisserZone: 'Bir alan seçmek için sürükleyin',
  toutEcran: 'Tüm ekran',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Ekran görüntülerine dön',
  imageCopiee: 'Görüntü panoya kopyalandı',
  imageTelechargee: 'Görüntü indirildi',
  telechargementEchoue: 'İndirme başarısız oldu.',
  echapRevenir: 'Düzenleyiciye dönmek için Esc',
  quitter: 'Çık',
  retourBibliotheque: 'Kitaplığa dön',
  enregistrementEnCours: 'Kaydediliyor…',
  enregistree: 'Kaydedildi',
  afficherDossier: 'Klasörde göster',
  telechargerPng: '.png indir',
  copierImage: 'Görüntüyü kopyala',
  outilsAnnotation: 'Ek açıklama araçları',
  couleur: 'Renk: {name}',
  annotations: 'Ek açıklamalar',
  aucuneAnnotation:
    'Soldan bir araç seçin, ardından görüntünün üzerine çizin. Bulanıklaştırma hassas bilgileri gizler.',
  supprimerAnnotation: 'Ek açıklamayı sil: “{title}”',
  transformerVideo: 'Videoya dönüştür',
  transformerVideoTexte:
    'Bu ekran görüntüsünü yüksek sesle anlatın: Sargo Clip görüntüyü tam ekranda gösterir ve kaydediciyi açar.',
  commenterVideo: 'Videoyla açıkla',
  nouvelleCapture: 'Yeni ekran görüntüsü',
  texteAnnotation: 'Ek açıklama metni',
  votreTexte: 'Metniniz',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Okunamadı',
  canevasIndisponible: 'Tuval kullanılamıyor',
  exportImpossible: 'Dışa aktarılamadı',
  bandeauInvitation: 'Siz de ücretsiz indirin: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Kayıt başlatılamadı.',
  enregistrementInterrompu: 'Kayıt kesintiye uğradı.',
} satisfies Catalog['capture']
