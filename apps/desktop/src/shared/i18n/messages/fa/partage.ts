import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'ویدیو',
  formatVerticale: 'عمودی 9:16',
  formatCarree: 'مربع',
  formatGif: 'GIF',
  formatAudio: 'صدا',
  cadrageCentre: 'وسط',
  cadrageGauche: 'چپ',
  cadrageDroite: 'راست',
  cadrageImageEntiere: 'کل تصویر',

  // ShareDialog.tsx — messages
  preparationEchouee: 'آماده‌سازی فایل ممکن نشد. {message}',
  partageEchoue: 'اشتراک‌گذاری ناموفق بود.',
  copieDansDossier: 'در «{folder}» کپی شد: پیوند را از سرویس ذخیره‌سازی خود کپی کنید.',
  videoCopiee: 'ویدیو کپی شد: آن را در ایمیل یا گفتگو جای‌گذاری کنید.',
  gifCopie: 'GIF کپی شد: آن را در ایمیل یا گفتگو جای‌گذاری کنید.',
  audioCopie: 'فایل صوتی کپی شد: آن را در ایمیل یا گفتگو جای‌گذاری کنید.',
  videoExportee: 'ویدیو در «{folder}» صادر شد',
  gifExporte: 'GIF در «{folder}» صادر شد',
  audioExporte: 'فایل صوتی در «{folder}» صادر شد',

  // ShareDialog.tsx — dialog
  titre: 'اشتراک‌گذاری ویدیو',
  fermer: 'بستن',
  glisserVers: 'به ایمیل یا گفتگو بکشید',
  glisserMiniature: 'تصویر بندانگشتی را به ایمیل یا گفتگو بکشید.',
  format: 'قالب',
  qualite: 'کیفیت',
  qualiteOriginale: 'اصلی',
  qualiteOriginaleTaille: 'اصلی · {size}',
  qualiteOptimisee: 'بهینه · 720p',
  qualiteOptimiseeTaille: 'بهینه · 720p · {size}',
  aideOptimisee: '«بهینه»: نسخهٔ سبک‌تر 720p، مناسب ایمیل و پیام‌رسان‌ها.',
  cadrage: 'کادربندی',
  aideVerticaleEntiere: 'برای استوری و ویدیوهای کوتاه: کل تصویر، روی پس‌زمینهٔ محو.',
  aideVerticaleRecadree:
    'برای استوری و ویدیوهای کوتاه: تصویر بریده می‌شود، بخشی را که می‌ماند انتخاب کنید.',
  aideCarreeEntiere: 'برای فید شبکه‌های اجتماعی: کل تصویر، روی پس‌زمینهٔ محو.',
  aideCarreeRecadree:
    'برای فید شبکه‌های اجتماعی: تصویر بریده می‌شود، بخشی را که می‌ماند انتخاب کنید.',
  aideGif:
    'بخشی {seconds} ثانیه‌ای از {position} (نقطهٔ پخش)، بدون صدا. برای قرار دادن در ایمیل یا تیکت.',
  pasDeSon: 'این ویدیو صدا ندارد.',
  sonSeul: 'فقط صدا، با قالب M4A (AAC).',
  sousTitresIncrustes: 'زیرنویس چسبیده',
  sousTitresIncrustesAide: 'با سبک صفحهٔ زیرنویس، همیشه نمایان.',
  mention: 'عبارت «{credit}» به فایل اشتراک‌گذاشته افزوده می‌شود.',
  preparationVideo: 'آماده‌سازی ویدیو',
  preparationGif: 'آماده‌سازی GIF',
  preparationAudio: 'آماده‌سازی صدا',
  preparationVideoPourcentage: 'در حال آماده‌سازی ویدیو… {percent}٪',
  preparationGifPourcentage: 'در حال آماده‌سازی GIF… {percent}٪',
  preparationAudioPourcentage: 'در حال آماده‌سازی صدا… {percent}٪',
  tropLourde:
    'برای بیشتر ایمیل‌ها بیش از حد حجیم است (محدودیت حدود ۲۵ مگابایت). «بهینه» را انتخاب کنید یا از پوشهٔ اشتراک‌گذاری استفاده کنید.',
  depasseLimite: 'فایل بیش از ۲۵ مگابایت است: برای گرفتن پیوند، از پوشهٔ اشتراک‌گذاری استفاده کنید.',

  // ShareDialog.tsx — actions
  copierVideo: 'کپی ویدیو',
  copierGif: 'کپی GIF',
  copierAudio: 'کپی صدا',
  copierVideoAide: 'سپس آن را در ایمیل یا پیام‌رسان جای‌گذاری کنید',
  copierGifAide: 'سپس آن را در ایمیل یا پیام‌رسان جای‌گذاری کنید',
  copierAudioAide: 'سپس آن را در ایمیل یا پیام‌رسان جای‌گذاری کنید',
  partager: 'اشتراک‌گذاری…',
  partagerAide: 'AirDrop، Mail، Messages و دیگر برنامه‌های شما',
  afficherDansDossier: 'نمایش در پوشه',
  afficherDansDossierAide: 'برای پیوست کردن یا کشیدن آن از مدیر فایل',
  exporter: 'صدور…',
  exporterAide: 'ذخیرهٔ یک نسخه در هر جای دلخواه',
  envoyerDossierPartage: 'فرستادن به پوشهٔ اشتراک‌گذاری من',
  envoyerDossierPartageAide: '{folder} · سپس پیوند را از سرویس خود کپی کنید',
  choisirDossierPartage: 'انتخاب پوشهٔ اشتراک‌گذاری…',
  choisirDossierPartageAide:
    'یک پوشهٔ همگام‌شده (OneDrive، Google Drive، Dropbox، iCloud) برای گرفتن پیوند',
  changerDossier: 'تغییر پوشه',
} satisfies Catalog['partage']
