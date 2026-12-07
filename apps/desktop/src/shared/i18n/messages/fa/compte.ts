import type { Catalog } from '../../types'

export default {
  titre: 'حساب کاربری رایگان خود را بسازید',
  description:
    'شما اولین ویدیوهای خود را ضبط کرده‌اید. برای ادامهٔ ضبط، حساب کاربری خود را بسازید: رایگان است و فقط یک دقیقه طول می‌کشد.',
  email: 'نشانی ایمیل',
  nom: 'نام',
  profil: 'استفادهٔ شما از Sargo Clip',
  profilEntreprise: 'برای یک شرکت',
  profilPersonnel: 'برای استفادهٔ شخصی',
  entreprise: 'شرکت',
  consentement: 'دریافت اخبار Sargo Digital از طریق ایمیل',
  confidentialite:
    'ویدیوهای شما روی رایانهٔ خودتان می‌مانند. فقط همین اطلاعات برای Sargo Digital فرستاده می‌شود.',
  recevoirCode: 'دریافت کد',
  codeTitre: 'کد خود را وارد کنید',
  codeDescription: 'یک کد ۶ رقمی به {email} فرستادیم. این کد ۱۰ دقیقه اعتبار دارد.',
  code: 'کد',
  activer: 'فعال کردن حساب کاربری',
  renvoyer: 'فرستادن دوبارهٔ کد',
  modifier: 'تغییر نشانی',
  active: 'حساب کاربری فعال شد',
  codeEnvoye: 'کد فرستاده شد',
  erreurEmail: 'نشانی ایمیل نامعتبر.',
  erreurNom: 'نام خود را وارد کنید.',
  erreurEntreprise: 'نام شرکت خود را وارد کنید.',
  erreurPatientez: 'همین حالا یک کد فرستاده شد. پیش از درخواست کد دیگر، یک دقیقه صبر کنید.',
  erreurTropDeDemandes: 'تعداد درخواست‌ها بیش از حد است. بعداً دوباره امتحان کنید.',
  erreurCodeFaux: 'کد نادرست است.',
  erreurCodeExpire: 'این کد دیگر معتبر نیست. کد جدیدی درخواست کنید.',
  erreurTropEssais: 'تعداد تلاش‌ها بیش از حد است. کد جدیدی درخواست کنید.',
  erreurReseau: 'اتصال برقرار نشد. اتصال اینترنت را بررسی و دوباره امتحان کنید.',
  erreurService: 'سرویس موقتاً در دسترس نیست. بعداً دوباره امتحان کنید.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'بدون آمار استفاده. ویدیوها، رونویسی‌ها و تنظیمات شما روی همین رایانه می‌مانند. اینترنت فقط برای ساختن حساب کاربری شما (ایمیل، نام، شرکت)، بارگیری مدل رونویسی (اگر بپذیرید) و بررسی به‌روزرسانی‌ها (قابل غیرفعال کردن) استفاده می‌شود.',
} satisfies Catalog['compte']
