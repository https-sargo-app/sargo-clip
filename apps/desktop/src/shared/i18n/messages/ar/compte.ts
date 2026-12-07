import type { Catalog } from '../../types'

export default {
  titre: 'أنشئ حسابك المجاني',
  description:
    'لقد سجّلت أول فيديوهاتك. لمتابعة التسجيل، أنشئ حسابك: إنه مجاني ولا يستغرق سوى دقيقة.',
  email: 'عنوان البريد الإلكتروني',
  nom: 'الاسم',
  profil: 'تستخدم Sargo Clip',
  profilEntreprise: 'لصالح شركة',
  profilPersonnel: 'لأغراض شخصية',
  entreprise: 'الشركة',
  consentement: 'تلقّي أخبار Sargo Digital عبر البريد الإلكتروني',
  confidentialite: 'تبقى فيديوهاتك على كمبيوترك. لا تُرسَل إلى Sargo Digital سوى هذه المعلومات.',
  recevoirCode: 'استلام الرمز',
  codeTitre: 'أدخل الرمز',
  codeDescription: 'أرسلنا إلى {email} رمزًا من 6 أرقام. وهو صالح لمدة 10 دقائق.',
  code: 'الرمز',
  activer: 'تفعيل حسابي',
  renvoyer: 'إعادة إرسال الرمز',
  modifier: 'تعديل العنوان',
  active: 'تم تفعيل الحساب',
  codeEnvoye: 'تم إرسال الرمز',
  erreurEmail: 'عنوان بريد إلكتروني غير صالح.',
  erreurNom: 'أدخل اسمك.',
  erreurEntreprise: 'أدخل اسم شركتك.',
  erreurPatientez: 'أُرسل رمز للتو. انتظر دقيقة قبل طلب رمز آخر.',
  erreurTropDeDemandes: 'طلبات كثيرة جدًا. أعد المحاولة لاحقًا.',
  erreurCodeFaux: 'الرمز غير صحيح.',
  erreurCodeExpire: 'لم يعد هذا الرمز صالحًا. اطلب رمزًا جديدًا.',
  erreurTropEssais: 'محاولات كثيرة جدًا. اطلب رمزًا جديدًا.',
  erreurReseau: 'تعذّر الاتصال. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.',
  erreurService: 'الخدمة غير متاحة مؤقتًا. أعد المحاولة لاحقًا.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'لا إحصاءات استخدام. تبقى فيديوهاتك وتفريغاتك النصية وإعداداتك على هذا الكمبيوتر. لا يُستخدم الإنترنت إلا لإنشاء حسابك (البريد الإلكتروني، الاسم، الشركة) ولتنزيل نموذج التفريغ النصي (إن وافقت) وللبحث عن التحديثات (يمكن إيقافه).',
} satisfies Catalog['compte']
