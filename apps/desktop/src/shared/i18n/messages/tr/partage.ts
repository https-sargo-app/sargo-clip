import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Dikey 9:16',
  formatCarree: 'Kare',
  formatGif: 'GIF',
  formatAudio: 'Ses',
  cadrageCentre: 'Orta',
  cadrageGauche: 'Sol',
  cadrageDroite: 'Sağ',
  cadrageImageEntiere: 'Tüm görüntü',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Dosya hazırlanamadı. {message}',
  partageEchoue: 'Paylaşım başarısız oldu.',
  copieDansDossier:
    'Şu klasöre kopyalandı: “{folder}”. Bağlantıyı depolama hizmetinizden kopyalayın.',
  videoCopiee: 'Video kopyalandı: bir e-postaya veya sohbete yapıştırın.',
  gifCopie: 'GIF kopyalandı: bir e-postaya veya sohbete yapıştırın.',
  audioCopie: 'Ses dosyası kopyalandı: bir e-postaya veya sohbete yapıştırın.',
  videoExportee: 'Video şuraya aktarıldı: “{folder}”',
  gifExporte: 'GIF şuraya aktarıldı: “{folder}”',
  audioExporte: 'Ses dosyası şuraya aktarıldı: “{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Videoyu paylaş',
  fermer: 'Kapat',
  glisserVers: 'Bir e-postaya veya sohbete sürükleyin',
  glisserMiniature: 'Küçük resmi bir e-postaya veya sohbete sürükleyin.',
  format: 'Biçim',
  qualite: 'Kalite',
  qualiteOriginale: 'Orijinal',
  qualiteOriginaleTaille: 'Orijinal · {size}',
  qualiteOptimisee: 'Optimize · 720p',
  qualiteOptimiseeTaille: 'Optimize · 720p · {size}',
  aideOptimisee: '“Optimize”: e-posta ve mesajlaşma uygulamaları için daha hafif 720p sürüm.',
  cadrage: 'Kadraj',
  aideVerticaleEntiere:
    'Hikâyeler ve kısa videolar için: tüm görüntü, bulanık bir arka plan üzerinde.',
  aideVerticaleRecadree:
    'Hikâyeler ve kısa videolar için: görüntü yeniden kadrajlanır, korunacak kısmı seçin.',
  aideCarreeEntiere: 'Akışlar için: tüm görüntü, bulanık bir arka plan üzerinde.',
  aideCarreeRecadree: 'Akışlar için: görüntü yeniden kadrajlanır, korunacak kısmı seçin.',
  aideGif:
    'Sessiz kesit: {seconds} sn, başlangıç {position} (oynatma konumu). E-postaya veya destek kaydına eklemek için.',
  pasDeSon: 'Bu videoda ses yok.',
  sonSeul: 'Yalnızca ses, M4A (AAC) biçiminde.',
  sousTitresIncrustes: 'Gömülü altyazılar',
  sousTitresIncrustesAide: 'Altyazılar ekranındaki stille, her zaman görünür.',
  mention: 'Paylaşılan dosyaya şu ibare eklenir: “{credit}”.',
  preparationVideo: 'Video hazırlanıyor',
  preparationGif: 'GIF hazırlanıyor',
  preparationAudio: 'Ses hazırlanıyor',
  preparationVideoPourcentage: 'Video hazırlanıyor… %{percent}',
  preparationGifPourcentage: 'GIF hazırlanıyor… %{percent}',
  preparationAudioPourcentage: 'Ses hazırlanıyor… %{percent}',
  tropLourde:
    'Çoğu e-posta için çok büyük (sınır yaklaşık 25 MB). “Optimize” seçeneğini belirleyin veya paylaşım klasörünüzü kullanın.',
  depasseLimite: 'Dosya 25 MB’ı aşıyor: bağlantı almak için paylaşım klasörünüzü tercih edin.',

  // ShareDialog.tsx — actions
  copierVideo: 'Videoyu kopyala',
  copierGif: 'GIF’i kopyala',
  copierAudio: 'Sesi kopyala',
  copierVideoAide: 'Ardından bir e-postaya veya mesaja yapıştırın',
  copierGifAide: 'Ardından bir e-postaya veya mesaja yapıştırın',
  copierAudioAide: 'Ardından bir e-postaya veya mesaja yapıştırın',
  partager: 'Paylaş…',
  partagerAide: 'AirDrop, Mail, Mesajlar ve diğer uygulamalarınız',
  afficherDansDossier: 'Klasörde göster',
  afficherDansDossierAide: 'Dosya gezgininden eklemek veya sürüklemek için',
  exporter: 'Dışa aktar…',
  exporterAide: 'İstediğiniz yere bir kopya kaydedin',
  envoyerDossierPartage: 'Paylaşım klasörüme gönder',
  envoyerDossierPartageAide: '{folder} · ardından bağlantıyı hizmetinizden kopyalayın',
  choisirDossierPartage: 'Paylaşım klasörü seç…',
  choisirDossierPartageAide:
    'Bağlantı almak için eşitlenen bir klasör (OneDrive, Google Drive, Dropbox, iCloud)',
  changerDossier: 'Klasörü değiştir',
} satisfies Catalog['partage']
