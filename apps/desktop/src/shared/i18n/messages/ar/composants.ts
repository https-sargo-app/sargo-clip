import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'تحديد «{title}»',
  actions: 'إجراءات',
  actionsPour: 'إجراءات «{title}»',
  partager: 'مشاركة…',
  renommer: 'إعادة تسمية',
  deplacerVers: 'نقل إلى…',
  dupliquer: 'تكرار',
  afficherDansDossier: 'إظهار في المجلد',
  desarchiver: 'إلغاء الأرشفة',
  archiver: 'أرشفة',
  supprimer: 'حذف',

  // toast.tsx
  annulerToast: 'تراجع',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'إلغاء',

  // captions.ts
  styleClassique: 'كلاسيكي',
  styleContour: 'محيط',
  styleMotAMot: 'كلمة بكلمة',
  styleReseaux: 'اجتماعي',
  styleMinimal: 'بسيط',
  styleBandeau: 'شريط',
  positionHaut: 'أعلى',
  positionMilieu: 'وسط',
  positionBas: 'أسفل',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'لا توجد ترجمة نصية بعد',
  transcriptionLocale:
    'يجري التفريغ النصي على كمبيوترك. يمكنك بعدها تصحيح كل سطر وتصديره بتنسيق SRT.',
  transcription: 'التفريغ النصي',
  enAttenteModele: 'في انتظار النموذج…',
  enAttente: 'في الانتظار…',
  transcriptionPourcentage: 'التفريغ النصي… {percent}%',
  genererSousTitres: 'إنشاء الترجمة النصية',

  // ModelDialog.tsx
  transcriptionActivee: 'تم تفعيل التفريغ النصي',
  activerTranscription: 'تفعيل التفريغ النصي',
  activerTranscriptionDescription:
    'تُنشأ الترجمة النصية على كمبيوترك. لا تُرسَل فيديوهاتك إلى الإنترنت أبدًا.',
  continuerArrierePlan: 'المتابعة في الخلفية',
  annulerTelechargement: 'إلغاء التنزيل',
  plusTard: 'لاحقًا',
  telechargerTaille: 'تنزيل ({size})',
  modeleUneFois:
    'يُنزَّل نموذج التعرّف على الكلام Whisper (من OpenAI، مفتوح المصدر) مرة واحدة فقط، ثم يعمل كل شيء دون اتصال.',
  modeleLangue: 'تُكتشف اللغة تلقائيًا، والترجمة النصية قابلة للتعديل والتصدير بتنسيق SRT.',
  modeleDuree: 'يُفرَّغ فيديو مدته 5 دقائق في بضع دقائق، حسب كمبيوترك.',
  telechargementModele: 'تنزيل النموذج',
  telechargementAvancement: 'جارٍ التنزيل… {received} من {total}',

  // useVideoActions.tsx
  videosArchivees: {
    zero: 'تمت أرشفة {count} فيديو',
    one: 'تمت أرشفة {count} فيديو',
    two: 'تمت أرشفة {count} فيديو',
    few: 'تمت أرشفة {count} فيديوهات',
    many: 'تمت أرشفة {count} فيديو',
    other: 'تمت أرشفة {count} فيديو',
  },
  videosDesarchivees: {
    zero: 'تم إلغاء أرشفة {count} فيديو',
    one: 'تم إلغاء أرشفة {count} فيديو',
    two: 'تم إلغاء أرشفة {count} فيديو',
    few: 'تم إلغاء أرشفة {count} فيديوهات',
    many: 'تم إلغاء أرشفة {count} فيديو',
    other: 'تم إلغاء أرشفة {count} فيديو',
  },
  videosSupprimees: {
    zero: 'تم حذف {count} فيديو',
    one: 'تم حذف {count} فيديو',
    two: 'تم حذف {count} فيديو',
    few: 'تم حذف {count} فيديوهات',
    many: 'تم حذف {count} فيديو',
    other: 'تم حذف {count} فيديو',
  },
  videoRenommee: 'تمت إعادة تسمية الفيديو',
  videoDupliquee: 'تم تكرار الفيديو',
  fermer: 'إغلاق',
  enregistrer: 'حفظ',
  renommerVideo: 'إعادة تسمية الفيديو',
  titre: 'العنوان',
  deplacerVersDossier: 'نقل إلى مجلد',
  nbVideosADeplacer: {
    zero: '{count} فيديو',
    one: '{count} فيديو',
    two: '{count} فيديو',
    few: '{count} فيديوهات',
    many: '{count} فيديو',
    other: '{count} فيديو',
  },
  deplaceVers: 'تم النقل إلى «{name}»',
  retireDuDossier: 'تمت الإزالة من المجلد',
  deplacer: 'نقل',
  dossier: 'المجلد',
  aucunDossier: 'بلا مجلد',
  creerDossierDabord: 'أنشئ مجلدًا أولًا باستخدام «مجلد جديد».',
  supprimerVideo: 'هل تريد حذف «{title}»؟',
  supprimerVideos: {
    zero: 'هل تريد حذف {count} فيديو؟',
    one: 'هل تريد حذف {count} فيديو؟',
    two: 'هل تريد حذف {count} فيديو؟',
    few: 'هل تريد حذف {count} فيديوهات؟',
    many: 'هل تريد حذف {count} فيديو؟',
    other: 'هل تريد حذف {count} فيديو؟',
  },
  supprimerDescription: 'يبقى الفيديو في سلة المهملات 30 يومًا قبل حذفه نهائيًا.',
  nouveauDossier: 'مجلد جديد',
  nomDossier: 'اسم المجلد',
  creer: 'إنشاء',
  dossierCree: 'تم إنشاء المجلد',
} satisfies Catalog['composants']
