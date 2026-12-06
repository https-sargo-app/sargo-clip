import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'انتخاب «{title}»',
  actions: 'کنش‌ها',
  actionsPour: 'کنش‌های «{title}»',
  partager: 'اشتراک‌گذاری…',
  renommer: 'تغییر نام',
  deplacerVers: 'انتقال به…',
  dupliquer: 'تکثیر',
  afficherDansDossier: 'نمایش در پوشه',
  desarchiver: 'خروج از بایگانی',
  archiver: 'بایگانی',
  supprimer: 'حذف',

  // toast.tsx
  annulerToast: 'واگرد',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'لغو',

  // captions.ts
  styleClassique: 'کلاسیک',
  styleContour: 'دورخط',
  styleMotAMot: 'کلمه به کلمه',
  styleReseaux: 'شبکه‌ها',
  styleMinimal: 'ساده',
  styleBandeau: 'نوار',
  positionHaut: 'بالا',
  positionMilieu: 'وسط',
  positionBas: 'پایین',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'هنوز زیرنویسی نیست',
  transcriptionLocale:
    'رونویسی روی رایانهٔ شما انجام می‌شود. سپس می‌توانید هر سطر را اصلاح کنید و آن را با قالب SRT صادر کنید.',
  transcription: 'رونویسی',
  enAttenteModele: 'در انتظار مدل…',
  enAttente: 'در انتظار…',
  transcriptionPourcentage: 'رونویسی… {percent}٪',
  genererSousTitres: 'ساخت زیرنویس',

  // ModelDialog.tsx
  transcriptionActivee: 'رونویسی فعال شد',
  activerTranscription: 'فعال کردن رونویسی',
  activerTranscriptionDescription:
    'زیرنویس‌ها روی رایانهٔ شما ساخته می‌شوند. ویدیوهای شما هرگز به اینترنت فرستاده نمی‌شوند.',
  continuerArrierePlan: 'ادامه در پس‌زمینه',
  annulerTelechargement: 'لغو بارگیری',
  plusTard: 'بعداً',
  telechargerTaille: 'بارگیری ({size})',
  modeleUneFois:
    'مدل تشخیص گفتار Whisper (از OpenAI، متن‌باز) فقط یک بار بارگیری می‌شود و پس از آن همه‌چیز بدون اینترنت کار می‌کند.',
  modeleLangue: 'زبان خودکار تشخیص داده می‌شود و زیرنویس‌ها قابل ویرایش و صدور با قالب SRT هستند.',
  modeleDuree: 'رونویسی یک ویدیوی ۵ دقیقه‌ای، بسته به رایانهٔ شما، چند دقیقه طول می‌کشد.',
  telechargementModele: 'بارگیری مدل',
  telechargementAvancement: 'در حال بارگیری… {received} از {total}',

  // useVideoActions.tsx
  videosArchivees: { one: '{count} ویدیو بایگانی شد', other: '{count} ویدیو بایگانی شد' },
  videosDesarchivees: {
    one: '{count} ویدیو از بایگانی خارج شد',
    other: '{count} ویدیو از بایگانی خارج شد',
  },
  videosSupprimees: { one: '{count} ویدیو حذف شد', other: '{count} ویدیو حذف شد' },
  videoRenommee: 'نام ویدیو تغییر کرد',
  videoDupliquee: 'ویدیو تکثیر شد',
  fermer: 'بستن',
  enregistrer: 'ذخیره',
  renommerVideo: 'تغییر نام ویدیو',
  titre: 'عنوان',
  deplacerVersDossier: 'انتقال به پوشه',
  nbVideosADeplacer: { one: '{count} ویدیو', other: '{count} ویدیو' },
  deplaceVers: 'به «{name}» منتقل شد',
  retireDuDossier: 'از پوشه برداشته شد',
  deplacer: 'انتقال',
  dossier: 'پوشه',
  aucunDossier: 'بدون پوشه',
  creerDossierDabord: 'ابتدا با «پوشهٔ جدید» یک پوشه بسازید.',
  supprimerVideo: '«{title}» حذف شود؟',
  supprimerVideos: { one: '{count} ویدیو حذف شود؟', other: '{count} ویدیو حذف شود؟' },
  supprimerDescription: 'ویدیو پیش از حذف دائمی ۳۰ روز در سطل زباله می‌ماند.',
  nouveauDossier: 'پوشهٔ جدید',
  nomDossier: 'نام پوشه',
  creer: 'ساختن',
  dossierCree: 'پوشه ساخته شد',
} satisfies Catalog['composants']
