import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — kayıt sürüyor',
  menuNouvelEnregistrement: 'Yeni kayıt',
  menuCapture: 'Ekran görüntüsü',
  menuBibliotheque: 'Kitaplık',
  menuQuitter: 'Sargo Clip’ten çık',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Ekran görüntüsü alınamadı.',
  fenetreSansNom: 'Pencere',
  choisirZone: 'Kaydedilecek alanı seçin.',
  aucunEcran: 'Kaydedilecek ekran yok.',
  choisirFenetre: 'Kaydedilecek pencereyi seçin.',
  expediteurInconnu: 'Bilinmeyen gönderen.',
  operationInconnue: 'Bilinmeyen işlem.',
  erreurInterne: 'Bir hata oluştu. Biraz sonra yeniden deneyin.',
  formatInconnu: 'Bilinmeyen biçim.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Arka plan görüntüsü seç',
  filtreImages: 'Görüntüler',
  telechargerCapture: 'Ekran görüntüsünü indir',
  nomCaptureDefaut: 'Ekran görüntüsü',
  filtreImagePng: 'PNG görüntüsü',
  importerVideo: 'Video içe aktar',
  filtreVideos: 'Videolar',
  exporterVideo: 'Videoyu dışa aktar',
  exporterGif: 'Dışa aktar (hareketli görüntü)',
  exporterAudio: 'Dışa aktar (ses)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Hareketli görüntü',
  filtreAudio: 'Ses',
  choisirDossierPartage: 'Paylaşım klasörü seç',
  choisirDossierPartageMessage:
    'Eşitlenen bir klasör seçin (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Altyazılar',
  exporterSousTitres: 'Altyazıları dışa aktar',
  filtreSousTitres: 'SubRip altyazıları',

  // main/sources.ts
  ecranIntegre: 'Yerleşik ekran',
  ecranNumero: 'Ekran {n}',
  sourcePleinEcran: 'Tam ekran · {name}',
  sourceFenetre: 'Pencere · {name}',

  // main/library.ts
  videoIntrouvable: 'Video bulunamadı.',
  dossierIntrouvable: 'Klasör bulunamadı.',
  titreVide: 'Başlık boş olamaz.',
  chapitresInvalides: 'Geçersiz bölümler.',
  tagsInvalides: 'Geçersiz etiketler.',
  placerDansCorbeille: 'Önce videoyu çöp sepetine taşıyın.',
  copieDe: '{title} (kopya)',
  nomDossierVide: 'Klasöre bir ad verin.',
  nomDossierTropLong: 'Ad çok uzun (en fazla {max} karakter).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Bu ekran görüntüsü artık yok.',
  identifiantInvalide: 'Geçersiz kimlik.',
  texteInvalide: 'Geçersiz metin.',

  // main/updates.ts
  majServeurInjoignable: 'Güncelleme sunucusuna ulaşılamıyor. Bağlantınızı denetleyin.',
  majEchec: 'Güncelleme denetimi başarısız oldu.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripsiyon iptal edildi.',
  modeleOccupe: 'Modeli silmeden önce devam eden transkripsiyonun bitmesini bekleyin.',
  modeleAbsent: 'Önce transkripsiyon modelini indirin.',
  transcriptionEchouee: 'Transkripsiyon başarısız oldu.',
  telechargementModeleImpossible: 'İndirilemedi. İnternet bağlantınızı denetleyip yeniden deneyin.',

  // main/whisper/model.ts
  modeleErreurHttp: 'İndirilemedi (hata {status}).',
  modeleReponseVide: 'İndirilemedi (boş yanıt).',
  modeleFichierInattendu: 'Beklenmeyen model dosyası.',
  modeleInterrompu: 'İndirme yarıda kesildi. Yeniden deneyin.',
  modeleAltere: 'Model dosyası bozuk: {file}. Yeniden deneyin.',

  // main/whisper/engine.ts
  moteurArrete: 'Transkripsiyon motoru durdu.',
  transcriptionEchoueeDetail: 'Transkripsiyon başarısız oldu: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg bu platformda kullanılamıyor.',
  ffmpegEchec: 'ffmpeg başarısız oldu (kod {code}): {detail}',
  miniatureImpossible: 'Küçük resim oluşturulamadı: {detail}',
  pasDeSon: 'Bu videoda ses yok.',
  extractionSonImpossible: 'Ses çıkarılamadı: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Video boyutları okunamadı.',
  pasDeSousTitres: 'Bu videonun henüz altyazısı yok.',
  policeIntrouvable: 'Altyazı yazı tipi bulunamadı.',
  sousTitresInvalides: 'Geçersiz altyazılar.',

  // main/montage.ts
  montageInvalide: 'Geçersiz montaj.',
  garderUnClip: 'En az bir klip bırakın.',
  tropDeClips: 'Çok fazla klip.',
  clipInvalide: 'Geçersiz klip.',
  choisirAutreVideo: 'Başka bir video seçin.',
  montageEnCours: 'Zaten bir montaj işlemi sürüyor.',
  montageVide: 'Montaj boş.',
  clipIntrouvable: 'Montajdaki bir klip bulunamadı.',
  montageEchec: 'Montaj başarısız oldu: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Video dönüştürülemedi.',
  conversionEchoueeDetail: 'Video dönüştürülemedi. {detail}',
  enregistrementInacheve: 'Kayıt düzgün tamamlanmadı.',
} satisfies Catalog['principal']
