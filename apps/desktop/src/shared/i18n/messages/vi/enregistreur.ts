import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Hủy',
  termine: 'Xong',
  fermer: 'Đóng',
  camera: 'Camera',
  apercuCamera: 'Xem trước camera',
  niveauMicro: 'Mức âm micrô',
  notesOrateur: 'Ghi chú của người nói',
  couleurLibre: 'Màu tùy chỉnh',
  aucuneCamera: 'Không phát hiện camera',
  pourcentage: '{value}%',
  secondes: '{seconds} giây',

  // Blur.tsx
  flouTitre: 'Vùng cần làm mờ',
  flouChoisirZones: 'Chọn vùng cần làm mờ',
  zoneFloutee: 'Vùng đã làm mờ',
  retirerZoneFloutee: 'Bỏ vùng làm mờ {number}',
  flouMaximum: { other: 'Tối đa {count} vùng' },
  flouConsigne: 'Kéo để chọn vùng cần làm mờ',
  toutEffacer: 'Xóa tất cả',

  // Bubble.tsx
  bulleTitre: 'Bong bóng camera',
  afficherCamera: 'Hiện camera',
  tailleEtFormeBulle: 'Kích thước và hình dạng bong bóng',
  tailleBulle: 'Kích thước bong bóng',
  reglagesCamera: 'Cài đặt camera',
  fermerPanneauCamera: 'Đóng bảng camera',
  forme: 'Hình dạng',
  filtre: 'Bộ lọc',
  arrierePlan: 'Phông nền',
  aucunArrierePlan: 'Không có phông nền',
  flouLeger: 'Làm mờ nhẹ',
  flouFort: 'Làm mờ mạnh',
  fondGrisClair: 'Nền xám nhạt',
  fondGris: 'Nền xám',
  fondNoir: 'Nền đen',
  imageArrierePlan: 'Ảnh phông nền…',
  preparationDetourage: 'Đang chuẩn bị tách nền…',
  arrierePlansIndisponibles: 'Phông nền không khả dụng trên máy tính này (cần tăng tốc đồ họa).',
  effetMiroir: 'Hiệu ứng gương',

  // CameraStage.tsx
  cameraSeule: 'Chỉ camera',
  imageCamera: 'Hình ảnh camera',
  quitterPleinEcran: 'Thoát toàn màn hình',
  pleinEcran: 'Toàn màn hình',

  // Controls.tsx
  controlesEnregistrement: 'Điều khiển quay',
  arreterEtTerminer: 'Dừng và hoàn tất',
  reprendre: 'Tiếp tục',
  pause: 'Tạm dừng',
  revenirEtRogner: 'Tua lại và cắt bớt',
  dureeEnregistree: 'Thời lượng đã quay',
  microMuetDetail:
    'Không thu được âm thanh: hãy kiểm tra xem micrô có bị tắt tiếng hoặc ngắt kết nối không.',
  microMuet: 'Micrô bị tắt tiếng?',
  ajouterRepere: 'Thêm điểm đánh dấu',
  ajouterRepereRaccourci: 'Thêm điểm đánh dấu ({keys})',
  repereAjoute: 'Đã thêm điểm đánh dấu {number}',
  dessinerEcran: 'Vẽ trên màn hình',
  recommencer: 'Bắt đầu lại',
  annulerEtSupprimer: 'Hủy và xóa',

  // Draw.tsx
  dessinEcran: 'Vẽ trên màn hình',
  outilsDessin: 'Công cụ vẽ',

  // Notes.tsx
  notes: 'Ghi chú',
  terminer: 'Xong',
  modifier: 'Sửa',
  fermerNotes: 'Đóng ghi chú',
  texteNotes: 'Nội dung ghi chú',
  notesExemple:
    '# Giới thiệu\nViết ghi chú của bạn ở đây. Dòng bắt đầu bằng # sẽ trở thành tiêu đề.',
  aucuneNote: 'Không có ghi chú. Chọn “Sửa” để viết.',
  pauseDefilement: 'Tạm dừng cuộn',
  lancerDefilement: 'Bắt đầu cuộn',
  vitesse: 'Tốc độ',
  vitesseDefilement: 'Tốc độ cuộn',

  // Ready.tsx
  videoPrete: 'Video của bạn đã sẵn sàng',
  enregistreeLocalement: 'Đã lưu trên máy tính này, định dạng MP4.',
  afficherDansDossier: 'Hiện trong thư mục',
  ouvrirVideo: 'Mở video',
  partager: 'Chia sẻ',
  refaireEnregistrement: 'Quay bản khác',
  finalisation: 'Đang hoàn thiện video…',
  conversionLocale: 'Đang chuyển đổi sang MP4 trên máy tính này.',
  conversionVideo: 'Chuyển đổi video',

  // RecordZone.tsx
  choisirZone: 'Chọn vùng cần quay',
  zoneConsigne: 'Kéo để chọn vùng cần quay',

  // Studio.tsx
  fondStudio: 'Nền studio',
  choisirFenetre: 'Chọn cửa sổ cần quay',
  choisirFenetreNommee: 'Chọn “{name}”',
  enregistrerFenetreNommee: 'Quay cửa sổ “{name}”',
  fenetresOuvertes: 'Cửa sổ đang mở',
  rechercheFenetres: 'Đang tìm cửa sổ…',
  fenetreConsigne: 'Di chuột lên một cửa sổ, rồi nhấp để quay cửa sổ đó',
  fenetreChoisie: 'Cửa sổ đã chọn',

  // Trim.tsx
  secondesRognees: 'Đã cắt bớt {seconds} giây',
  retablir: 'Khôi phục',
  reprendreEnregistrement: 'Tiếp tục quay',
  rognerFin: 'Cắt bớt phần cuối bản ghi',
  dureeARogner: 'Thời lượng cần cắt bớt',
  quitter: 'Thoát',
  rognerResume: 'sẽ bị cắt bớt · có thể khôi phục cho đến khi dừng quay',
  rogner: 'Cắt bớt',
} satisfies Catalog['enregistreur']
