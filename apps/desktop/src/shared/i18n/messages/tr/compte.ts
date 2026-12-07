import type { Catalog } from '../../types'

export default {
  titre: 'Ücretsiz hesabınızı oluşturun',
  description:
    'İlk videolarınızı kaydettiniz. Kayda devam etmek için hesabınızı oluşturun: ücretsizdir ve yalnızca bir dakika sürer.',
  email: 'E-posta adresi',
  nom: 'Ad',
  profil: 'Sargo Clip’i ne için kullanıyorsunuz?',
  profilEntreprise: 'Bir şirket için',
  profilPersonnel: 'Kişisel kullanım için',
  entreprise: 'Şirket',
  consentement: 'Sargo Digital haberlerini e-postayla almak istiyorum',
  confidentialite:
    'Videolarınız bilgisayarınızda kalır. Sargo Digital’e yalnızca bu bilgiler gönderilir.',
  recevoirCode: 'Kodumu gönder',
  codeTitre: 'Kodunuzu girin',
  codeDescription: '{email} adresine 6 haneli bir kod gönderdik. Kod 10 dakika geçerlidir.',
  code: 'Kod',
  activer: 'Hesabımı etkinleştir',
  renvoyer: 'Kodu yeniden gönder',
  modifier: 'Adresi değiştir',
  active: 'Hesap etkinleştirildi',
  codeEnvoye: 'Kod gönderildi',
  erreurEmail: 'Geçersiz e-posta adresi.',
  erreurNom: 'Adınızı girin.',
  erreurEntreprise: 'Şirketinizin adını girin.',
  erreurPatientez: 'Az önce bir kod gönderildi. Yeni bir kod istemeden önce bir dakika bekleyin.',
  erreurTropDeDemandes: 'Çok fazla istek gönderildi. Daha sonra yeniden deneyin.',
  erreurCodeFaux: 'Kod hatalı.',
  erreurCodeExpire: 'Bu kod artık geçerli değil. Yeni bir kod isteyin.',
  erreurTropEssais: 'Çok fazla deneme yapıldı. Yeni bir kod isteyin.',
  erreurReseau: 'Bağlantı kurulamadı. İnternet bağlantınızı denetleyip yeniden deneyin.',
  erreurService: 'Hizmet geçici olarak kullanılamıyor. Daha sonra yeniden deneyin.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Kullanım istatistiği yok. Videolarınız, transkriptleriniz ve ayarlarınız bu bilgisayarda kalır. İnternet yalnızca hesabınızı oluşturmak (e-posta, ad, şirket), transkripsiyon modelini indirmek (kabul ederseniz) ve güncellemeleri denetlemek (kapatılabilir) için kullanılır.',
} satisfies Catalog['compte']
