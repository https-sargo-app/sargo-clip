import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Ayarlar',
  ongletGeneral: 'Genel',
  ongletEnregistrement: 'Kayıt',
  ongletSousTitres: 'Altyazılar',
  ongletDonnees: 'Veriler',
  ongletAPropos: 'Hakkında',
  enregistrer: 'Kaydet',
  annuler: 'İptal',
  supprimer: 'Sil',
  modificationsEnregistrees: 'Değişiklikler kaydedildi',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Dil',
  langueOrdinateur: 'Bilgisayarın dili',
  langueRedemarrage: 'Yeni dil, Sargo Clip yeniden başlatıldığında uygulanır.',
  redemarrerMaintenant: 'Şimdi yeniden başlat',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Paylaşım klasörü',
  partageLead:
    '“Paylaşım klasörüme gönder” komutunun videolarınızı kopyaladığı eşitlenen klasör (OneDrive, Google Drive, Dropbox, iCloud…).',
  aucunDossier: 'Klasör seçilmedi.',
  changerDossier: 'Klasörü değiştir…',
  choisirDossier: 'Klasör seç…',
  retirer: 'Kaldır',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Güncellemeler',
  majLead: 'Yeni sürümler projenin GitHub sayfasında yayımlanır.',
  majAuDemarrage: 'Başlangıçta denetle',
  majAuDemarrageAide: 'Yalnızca son sürüm numarası istenir; hiçbir veri gönderilmez.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Kayıt',
  recLead: 'Her yeni kayda uygulanan ayarlar.',
  qualiteVideo: 'Video kalitesi',
  qualiteAuto: 'Otomatik',
  qualiteAide: 'Otomatik: ekran çözünürlüğü, en fazla 1440p. 4K daha büyük dosyalar oluşturur.',
  compteARebours: 'Geri sayım',
  compteAReboursAide: 'Başlamadan önce üç saniye',
  inverserCamera: 'Kamerayı yansıt',
  inverserCameraAide: 'Balonda ayna efekti',
  sonOrdinateur: 'Bilgisayar sesi',
  sonOrdinateurAide: 'Mikrofonla birlikte kaydedilir (videolar, müzik, bildirimler)',
  surlignerClics: 'Tıklamaları vurgula',
  surlignerClicsAideMac: 'Ekran veya Alan modunda. macOS “Girdi İzleme” izni ister.',
  surlignerClicsAide: 'Ekran veya Alan modunda: her tıklamada kırmızı bir daire',
  zoomClics: 'Tıklamalarda yakınlaştır',
  zoomClicsAide: 'Ekran veya Alan modunda: montajda size yakınlaştırmalar önerilir',
  masquerIcones: 'Masaüstü simgelerini gizle',
  masquerIconesAide: 'Kayıt sırasında; kayıt durunca geri gelir',
  raccourcisTitre: 'Klavye kısayolları',
  raccourciDemarrer: 'Başlat / durdur',
  raccourciRepere: 'İşaret ekle (kayıt sırasında)',
  raccourciCapture: 'Ekran görüntüsü',
  raccourciRechercher: 'Ara',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Altyazılar',
  sousTitresLead: 'Sesi göndermeden, bu bilgisayarda transkripsiyon.',
  genererAuto: 'Otomatik oluştur',
  genererAutoAide: 'Model yüklüyse kayıt biter bitmez',
  langueParlee: 'Konuşulan dil',
  detecter: 'Algıla',
  langueFr: 'Fransızca',
  langueEn: 'İngilizce',
  langueEs: 'İspanyolca',
  langueDe: 'Almanca',
  langueIt: 'İtalyanca',
  languePt: 'Portekizce',
  langueNl: 'Felemenkçe',
  langueAr: 'Arapça',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkripsiyon modeli silindi',
  modeleTitre: 'Transkripsiyon modeli',
  modeleLead: 'Whisper: bir kez indirilir, ardından çevrimdışı kullanılır.',
  modeleTelechargement: 'İndiriliyor: {received} / {total}',
  modeleProgression: 'Model indiriliyor',
  annulerTelechargement: 'İndirmeyi iptal et',
  modeleInstalle: 'Yüklü · {size}',
  supprimerModele: 'Modeli sil…',
  modeleNonInstalle: 'Yüklü değil · indirilecek: {size}',
  telechargerModele: 'Modeli indir',
  supprimerModeleTitre: 'Transkripsiyon modeli silinsin mi?',
  supprimerModeleTexte:
    'Önceden oluşturulan altyazılar korunur. Yeni videoları metne dökmek için modeli ({size}) yeniden indirmeniz gerekir.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Depolama',
  stockageLead: 'Videolarınız bu bilgisayarda kalır.',
  stockageUtilise: {
    one: '{size} kullanılıyor · {count} video',
    other: '{size} kullanılıyor · {count} video',
  },
  ouvrirDossier: 'Klasörü aç',
  conservationTitre: 'Saklama',
  conservationLead:
    'Arşivlenen videolar bu sürenin sonunda çöp sepetine taşınır ve 30 gün sonra silinir.',
  conservationLabel: 'Arşivlenen videoların saklanma süresi',
  conservation6Mois: '6 ay',
  conservation1An: '1 yıl',
  conservation2Ans: '2 yıl',
  conservationJamais: 'Hiçbir zaman',

  // screens/reglages/Reglages.tsx — About
  version: 'Sürüm {version}',
  licenceTexte:
    'Sargo Digital tarafından Apache 2.0 lisansıyla yayımlanan özgür ve ücretsiz uygulama.',
  redemarrerInstaller: 'Yeniden başlat ve yükle',
  ouvrirPageProjet: 'Proje sayfasını aç',
  rechercherMaj: 'Güncellemeleri denetle',
  licencesTitre: 'Lisanslar ve kaynak kodu',
  licencesLead:
    'Sargo Clip; Electron, FFmpeg (GPL lisansı) ve ONNX Runtime gibi özgür yazılımlara dayanır. Uygulamanın ve FFmpeg’in kaynak kodu kullanılabilir.',
  voirLicences: 'Lisansları görüntüle',
  codeSource: 'Kaynak kodu',
  confidentialiteTitre: 'Gizlilik',
  confidentialiteLead:
    'Hesap yok, kullanım istatistiği yok. Videolarınız, transkriptleriniz ve ayarlarınız bu bilgisayarda kalır. İnternet yalnızca transkripsiyon modelini indirmek (kabul ederseniz) ve güncellemeleri denetlemek (kapatılabilir) için kullanılır.',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Başlangıçtan bu yana güncelleme denetlenmedi.',
  majEtatRecherche: 'Yeni sürüm aranıyor…',
  majEtatAJour: 'En son sürümü kullanıyorsunuz.',
  majEtatDisponible: 'Sürüm {version} kullanılabilir, indiriliyor…',
  majEtatTelechargement: 'Sürüm {version} indiriliyor: %{percent}',
  majEtatPrete: 'Sürüm {version} hazır. Yüklemek için yeniden başlatın.',
  majEtatNonPrisEnCharge:
    'Otomatik güncellemeler yüklü uygulamada kullanılabilir. Yeni sürümler proje sayfasından indirilir.',
} satisfies Catalog['reglages']
