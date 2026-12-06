import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Cài đặt',
  ongletGeneral: 'Chung',
  ongletEnregistrement: 'Ghi hình',
  ongletSousTitres: 'Phụ đề',
  ongletDonnees: 'Dữ liệu',
  ongletAPropos: 'Giới thiệu',
  enregistrer: 'Lưu',
  annuler: 'Hủy',
  supprimer: 'Xóa',
  modificationsEnregistrees: 'Đã lưu thay đổi',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Ngôn ngữ',
  langueOrdinateur: 'Ngôn ngữ của máy tính',
  langueRedemarrage: 'Ngôn ngữ mới sẽ được áp dụng khi khởi động lại Sargo Clip.',
  redemarrerMaintenant: 'Khởi động lại ngay',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Thư mục chia sẻ',
  partageLead:
    'Thư mục được đồng bộ (OneDrive, Google Drive, Dropbox, iCloud…) nơi “Gửi vào thư mục chia sẻ của tôi” sao chép video của bạn.',
  aucunDossier: 'Chưa chọn thư mục.',
  changerDossier: 'Đổi thư mục…',
  choisirDossier: 'Chọn thư mục…',
  retirer: 'Bỏ',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Cập nhật',
  majLead: 'Phiên bản mới được phát hành trên trang GitHub của dự án.',
  majAuDemarrage: 'Kiểm tra khi khởi động',
  majAuDemarrageAide: 'Chỉ hỏi số phiên bản mới nhất; không gửi bất kỳ dữ liệu nào.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Ghi hình',
  recLead: 'Cài đặt áp dụng cho mỗi bản ghi mới.',
  qualiteVideo: 'Chất lượng video',
  qualiteAuto: 'Tự động',
  qualiteAide:
    'Tự động: độ phân giải của màn hình, tối đa 1440p. 4K tạo ra tệp có dung lượng lớn hơn.',
  compteARebours: 'Đếm ngược',
  compteAReboursAide: 'Ba giây trước khi bắt đầu',
  inverserCamera: 'Lật camera',
  inverserCameraAide: 'Hiệu ứng gương trên bong bóng',
  sonOrdinateur: 'Âm thanh máy tính',
  sonOrdinateurAide: 'Được ghi cùng micrô (video, nhạc, thông báo)',
  surlignerClics: 'Làm nổi bật cú nhấp',
  surlignerClicsAideMac: 'Ở chế độ Màn hình hoặc Vùng. macOS sẽ yêu cầu quyền “Theo dõi đầu vào”.',
  surlignerClicsAide: 'Ở chế độ Màn hình hoặc Vùng: một vòng tròn đỏ mỗi lần nhấp',
  zoomClics: 'Thu phóng theo cú nhấp',
  zoomClicsAide: 'Ở chế độ Màn hình hoặc Vùng: thu phóng được đề xuất khi dựng video',
  masquerIcones: 'Ẩn biểu tượng trên màn hình nền',
  masquerIconesAide: 'Trong khi quay; biểu tượng hiện lại khi dừng',
  raccourcisTitre: 'Phím tắt',
  raccourciDemarrer: 'Bắt đầu / dừng',
  raccourciRepere: 'Thêm điểm đánh dấu (khi đang quay)',
  raccourciCapture: 'Chụp màn hình',
  raccourciRechercher: 'Tìm kiếm',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Phụ đề',
  sousTitresLead: 'Chép lời ngay trên máy tính này, không gửi âm thanh đi.',
  genererAuto: 'Tự động tạo',
  genererAutoAide: 'Ngay khi quay xong, sau khi đã cài mô hình',
  langueParlee: 'Ngôn ngữ nói',
  detecter: 'Phát hiện',
  langueFr: 'Tiếng Pháp',
  langueEn: 'Tiếng Anh',
  langueEs: 'Tiếng Tây Ban Nha',
  langueDe: 'Tiếng Đức',
  langueIt: 'Tiếng Ý',
  languePt: 'Tiếng Bồ Đào Nha',
  langueNl: 'Tiếng Hà Lan',
  langueAr: 'Tiếng Ả Rập',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Đã xóa mô hình chép lời',
  modeleTitre: 'Mô hình chép lời',
  modeleLead: 'Whisper, chỉ tải xuống một lần rồi dùng ngoại tuyến.',
  modeleTelechargement: 'Đang tải xuống: {received} / {total}',
  modeleProgression: 'Đang tải mô hình xuống',
  annulerTelechargement: 'Hủy tải xuống',
  modeleInstalle: 'Đã cài đặt · {size}',
  supprimerModele: 'Xóa mô hình…',
  modeleNonInstalle: 'Chưa cài đặt · cần tải {size}',
  telechargerModele: 'Tải mô hình xuống',
  supprimerModeleTitre: 'Xóa mô hình chép lời?',
  supprimerModeleTexte:
    'Phụ đề đã tạo vẫn được giữ lại. Bạn sẽ cần tải lại mô hình ({size}) để chép lời video mới.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Dung lượng',
  stockageLead: 'Video của bạn được lưu trên máy tính này.',
  stockageUtilise: { other: 'Đã dùng {size} · {count} video' },
  ouvrirDossier: 'Mở thư mục',
  conservationTitre: 'Thời gian lưu giữ',
  conservationLead:
    'Video đã lưu trữ sẽ được chuyển vào thùng rác sau khoảng thời gian này, rồi bị xóa 30 ngày sau đó.',
  conservationLabel: 'Thời gian lưu giữ video đã lưu trữ',
  conservation6Mois: '6 tháng',
  conservation1An: '1 năm',
  conservation2Ans: '2 năm',
  conservationJamais: 'Không bao giờ',

  // screens/reglages/Reglages.tsx — About
  version: 'Phiên bản {version}',
  licenceTexte:
    'Ứng dụng miễn phí, mã nguồn mở, do Sargo Digital phát hành theo giấy phép Apache 2.0.',
  redemarrerInstaller: 'Khởi động lại và cài đặt',
  ouvrirPageProjet: 'Mở trang dự án',
  rechercherMaj: 'Kiểm tra bản cập nhật',
  licencesTitre: 'Giấy phép và mã nguồn',
  licencesLead:
    'Sargo Clip được xây dựng trên phần mềm mã nguồn mở, bao gồm Electron, FFmpeg (giấy phép GPL) và ONNX Runtime. Mã nguồn của ứng dụng và của FFmpeg đều được công khai.',
  voirLicences: 'Xem giấy phép',
  codeSource: 'Mã nguồn',
  confidentialiteTitre: 'Quyền riêng tư',
  confidentialiteLead:
    'Không cần tài khoản, không thu thập số liệu sử dụng. Video, bản chép lời và cài đặt của bạn đều nằm trên máy tính này. Internet chỉ được dùng để tải mô hình chép lời (nếu bạn đồng ý) và kiểm tra bản cập nhật (có thể tắt).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Chưa kiểm tra bản cập nhật kể từ khi khởi động.',
  majEtatRecherche: 'Đang tìm phiên bản mới…',
  majEtatAJour: 'Bạn đang dùng phiên bản mới nhất.',
  majEtatDisponible: 'Đã có phiên bản {version}, đang tải xuống…',
  majEtatTelechargement: 'Đang tải phiên bản {version}: {percent}%',
  majEtatPrete: 'Phiên bản {version} đã sẵn sàng. Hãy khởi động lại để cài đặt.',
  majEtatNonPrisEnCharge:
    'Cập nhật tự động chỉ có trong ứng dụng đã cài đặt. Phiên bản mới có thể tải xuống từ trang dự án.',
} satisfies Catalog['reglages']
