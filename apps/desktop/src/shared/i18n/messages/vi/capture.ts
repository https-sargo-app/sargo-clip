import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '{count} ảnh chụp' },
  nbAnnotations: { other: '{count} chú thích' },
  captureSupprimee: 'Đã chuyển ảnh chụp vào thùng rác',
  aucuneCapture: 'Không có ảnh chụp màn hình',
  aucuneCaptureTexte: 'Chụp một vùng màn hình, thêm chú thích và chia sẻ ảnh chỉ với một cú nhấp.',
  prendreCapture: 'Chụp màn hình',
  ouRaccourci: 'hoặc {keys}',
  supprimerCapture: 'Xóa “{title}”',
  supprimerCaptureTitre: 'Xóa ảnh chụp này?',
  supprimerCaptureTexte: 'Ảnh và các chú thích sẽ được chuyển vào thùng rác của máy tính.',
  annuler: 'Hủy',
  supprimer: 'Xóa',

  // screens/capture/Zone.tsx
  choisirZone: 'Chọn vùng cần chụp',
  glisserZone: 'Kéo để chọn một vùng',
  toutEcran: 'Toàn màn hình',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Trở về ảnh chụp',
  imageCopiee: 'Đã sao chép ảnh vào bảng nhớ tạm',
  imageTelechargee: 'Đã tải ảnh xuống',
  telechargementEchoue: 'Tải xuống không thành công.',
  echapRevenir: 'Nhấn Esc để trở về trình chỉnh sửa',
  quitter: 'Thoát',
  retourBibliotheque: 'Trở về thư viện',
  enregistrementEnCours: 'Đang lưu…',
  enregistree: 'Đã lưu',
  afficherDossier: 'Hiện trong thư mục',
  telechargerPng: 'Tải xuống .png',
  copierImage: 'Sao chép ảnh',
  outilsAnnotation: 'Công cụ chú thích',
  couleur: 'Màu {name}',
  annotations: 'Chú thích',
  aucuneAnnotation:
    'Chọn một công cụ ở bên trái, rồi vẽ lên ảnh. Làm mờ giúp che thông tin nhạy cảm.',
  supprimerAnnotation: 'Xóa chú thích “{title}”',
  transformerVideo: 'Chuyển thành video',
  transformerVideoTexte:
    'Giải thích ảnh chụp này bằng giọng nói: Sargo Clip hiển thị ảnh toàn màn hình và mở trình quay.',
  commenterVideo: 'Giải thích bằng video',
  nouvelleCapture: 'Ảnh chụp mới',
  texteAnnotation: 'Nội dung chú thích',
  votreTexte: 'Văn bản của bạn',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Không thể đọc',
  canevasIndisponible: 'Không có khung vẽ',
  exportImpossible: 'Không thể xuất',
  bandeauInvitation: 'Tải miễn phí: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Không thể bắt đầu quay.',
  enregistrementInterrompu: 'Quá trình quay đã bị gián đoạn.',
} satisfies Catalog['capture']
