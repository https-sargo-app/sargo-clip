import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Chọn “{title}”',
  actions: 'Thao tác',
  actionsPour: 'Thao tác cho “{title}”',
  partager: 'Chia sẻ…',
  renommer: 'Đổi tên',
  deplacerVers: 'Di chuyển đến…',
  dupliquer: 'Nhân bản',
  afficherDansDossier: 'Hiện trong thư mục',
  desarchiver: 'Bỏ lưu trữ',
  archiver: 'Lưu trữ',
  supprimer: 'Xóa',

  // toast.tsx
  annulerToast: 'Hoàn tác',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Hủy',

  // captions.ts
  styleClassique: 'Cổ điển',
  styleContour: 'Viền chữ',
  styleMotAMot: 'Từng chữ',
  styleReseaux: 'Mạng xã hội',
  styleMinimal: 'Tối giản',
  styleBandeau: 'Dải băng',
  positionHaut: 'Trên',
  positionMilieu: 'Giữa',
  positionBas: 'Dưới',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Chưa có phụ đề',
  transcriptionLocale:
    'Việc chép lời được thực hiện trên máy tính của bạn. Sau đó, bạn có thể sửa từng dòng và xuất ra .srt.',
  transcription: 'Chép lời',
  enAttenteModele: 'Đang chờ mô hình…',
  enAttente: 'Đang chờ…',
  transcriptionPourcentage: 'Đang chép lời… {percent}%',
  genererSousTitres: 'Tạo phụ đề',

  // ModelDialog.tsx
  transcriptionActivee: 'Đã bật chép lời',
  activerTranscription: 'Bật chép lời',
  activerTranscriptionDescription:
    'Phụ đề được tạo trên máy tính của bạn. Video của bạn không bao giờ được gửi lên mạng.',
  continuerArrierePlan: 'Tiếp tục ở chế độ nền',
  annulerTelechargement: 'Hủy tải xuống',
  plusTard: 'Để sau',
  telechargerTaille: 'Tải xuống ({size})',
  modeleUneFois:
    'Mô hình nhận dạng giọng nói Whisper (OpenAI, mã nguồn mở) chỉ được tải xuống một lần, sau đó mọi thứ hoạt động ngoại tuyến.',
  modeleLangue: 'Tự động phát hiện ngôn ngữ, phụ đề có thể chỉnh sửa và xuất ra .srt.',
  modeleDuree: 'Video dài 5 phút được chép lời trong vài phút, tùy theo máy tính của bạn.',
  telechargementModele: 'Đang tải mô hình xuống',
  telechargementAvancement: 'Đang tải xuống… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { other: 'Đã lưu trữ {count} video' },
  videosDesarchivees: { other: 'Đã bỏ lưu trữ {count} video' },
  videosSupprimees: { other: 'Đã xóa {count} video' },
  videoRenommee: 'Đã đổi tên video',
  videoDupliquee: 'Đã nhân bản video',
  fermer: 'Đóng',
  enregistrer: 'Lưu',
  renommerVideo: 'Đổi tên video',
  titre: 'Tiêu đề',
  deplacerVersDossier: 'Di chuyển vào thư mục',
  nbVideosADeplacer: { other: '{count} video' },
  deplaceVers: 'Đã chuyển vào “{name}”',
  retireDuDossier: 'Đã bỏ khỏi thư mục',
  deplacer: 'Di chuyển',
  dossier: 'Thư mục',
  aucunDossier: 'Không có thư mục',
  creerDossierDabord: 'Hãy tạo thư mục trước bằng “Thư mục mới”.',
  supprimerVideo: 'Xóa “{title}”?',
  supprimerVideos: { other: 'Xóa {count} video?' },
  supprimerDescription: 'Video sẽ nằm trong thùng rác 30 ngày trước khi bị xóa vĩnh viễn.',
  nouveauDossier: 'Thư mục mới',
  nomDossier: 'Tên thư mục',
  creer: 'Tạo',
  dossierCree: 'Đã tạo thư mục',
} satisfies Catalog['composants']
