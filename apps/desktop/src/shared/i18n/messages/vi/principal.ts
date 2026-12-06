import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — đang quay',
  menuNouvelEnregistrement: 'Bản ghi mới',
  menuCapture: 'Chụp màn hình',
  menuBibliotheque: 'Thư viện',
  menuQuitter: 'Thoát Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Không thể chụp màn hình.',
  fenetreSansNom: 'Cửa sổ',
  choisirZone: 'Hãy chọn vùng cần quay.',
  aucunEcran: 'Không có màn hình nào để quay.',
  choisirFenetre: 'Hãy chọn cửa sổ cần quay.',
  expediteurInconnu: 'Không rõ nguồn gửi.',
  operationInconnue: 'Thao tác không xác định.',
  erreurInterne: 'Đã xảy ra lỗi. Hãy thử lại sau giây lát.',
  formatInconnu: 'Định dạng không xác định.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Chọn ảnh nền',
  filtreImages: 'Ảnh',
  telechargerCapture: 'Tải xuống ảnh chụp',
  nomCaptureDefaut: 'Ảnh chụp',
  filtreImagePng: 'Ảnh PNG',
  importerVideo: 'Nhập video',
  filtreVideos: 'Video',
  exporterVideo: 'Xuất video',
  exporterGif: 'Xuất (ảnh động)',
  exporterAudio: 'Xuất (âm thanh)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Ảnh động',
  filtreAudio: 'Âm thanh',
  choisirDossierPartage: 'Chọn thư mục chia sẻ',
  choisirDossierPartageMessage:
    'Hãy chọn một thư mục được đồng bộ (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Phụ đề',
  exporterSousTitres: 'Xuất phụ đề',
  filtreSousTitres: 'Phụ đề SubRip',

  // main/sources.ts
  ecranIntegre: 'Màn hình tích hợp',
  ecranNumero: 'Màn hình {n}',
  sourcePleinEcran: 'Toàn màn hình · {name}',
  sourceFenetre: 'Cửa sổ · {name}',

  // main/library.ts
  videoIntrouvable: 'Không tìm thấy video.',
  dossierIntrouvable: 'Không tìm thấy thư mục.',
  titreVide: 'Tiêu đề không được để trống.',
  chapitresInvalides: 'Chương không hợp lệ.',
  tagsInvalides: 'Thẻ không hợp lệ.',
  placerDansCorbeille: 'Hãy chuyển video vào thùng rác trước.',
  copieDe: 'Bản sao của {title}',
  nomDossierVide: 'Hãy đặt tên cho thư mục.',
  nomDossierTropLong: 'Tên quá dài (tối đa {max} ký tự).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Ảnh chụp này không còn tồn tại.',
  identifiantInvalide: 'Mã định danh không hợp lệ.',
  texteInvalide: 'Văn bản không hợp lệ.',

  // main/updates.ts
  majServeurInjoignable: 'Không thể kết nối với máy chủ cập nhật. Hãy kiểm tra kết nối.',
  majEchec: 'Kiểm tra bản cập nhật không thành công.',

  // main/transcription.ts
  transcriptionAnnulee: 'Đã hủy chép lời.',
  modeleOccupe: 'Hãy chờ quá trình chép lời hiện tại hoàn tất trước khi xóa mô hình.',
  modeleAbsent: 'Hãy tải mô hình chép lời xuống trước.',
  transcriptionEchouee: 'Chép lời không thành công.',
  telechargementModeleImpossible: 'Không thể tải xuống. Hãy kiểm tra kết nối Internet rồi thử lại.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Không thể tải xuống (lỗi {status}).',
  modeleReponseVide: 'Không thể tải xuống (phản hồi trống).',
  modeleFichierInattendu: 'Tệp mô hình không như mong đợi.',
  modeleInterrompu: 'Tải xuống bị gián đoạn. Hãy thử lại.',
  modeleAltere: 'Tệp {file} của mô hình bị hỏng. Hãy thử lại.',

  // main/whisper/engine.ts
  moteurArrete: 'Công cụ chép lời đã dừng.',
  transcriptionEchoueeDetail: 'Chép lời không thành công: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg không khả dụng trên nền tảng này.',
  ffmpegEchec: 'ffmpeg gặp lỗi (mã {code}): {detail}',
  miniatureImpossible: 'Không thể tạo hình thu nhỏ: {detail}',
  pasDeSon: 'Video này không có âm thanh.',
  extractionSonImpossible: 'Không thể tách âm thanh: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Không đọc được kích thước video.',
  pasDeSousTitres: 'Video này chưa có phụ đề.',
  policeIntrouvable: 'Không tìm thấy phông chữ phụ đề.',
  sousTitresInvalides: 'Phụ đề không hợp lệ.',

  // main/montage.ts
  montageInvalide: 'Bản dựng không hợp lệ.',
  garderUnClip: 'Hãy giữ ít nhất một clip.',
  tropDeClips: 'Quá nhiều clip.',
  clipInvalide: 'Clip không hợp lệ.',
  choisirAutreVideo: 'Hãy chọn video khác.',
  montageEnCours: 'Đang dựng video.',
  montageVide: 'Bản dựng trống.',
  clipIntrouvable: 'Không tìm thấy một clip trong bản dựng.',
  montageEchec: 'Dựng video không thành công: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Chuyển đổi video không thành công.',
  conversionEchoueeDetail: 'Chuyển đổi video không thành công. {detail}',
  enregistrementInacheve: 'Bản ghi chưa kết thúc đúng cách.',
} satisfies Catalog['principal']
