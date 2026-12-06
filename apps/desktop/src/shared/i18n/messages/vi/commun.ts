import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Không có',
  flouZones: { other: '{count} vùng' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'trích đoạn',
  fichierCarre: 'vuông',
  fichierSousTitres: 'phụ đề',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Chọn',
  outilFleche: 'Mũi tên',
  outilCadre: 'Khung',
  outilTexte: 'Văn bản',
  outilNumero: 'Số',
  outilFlou: 'Làm mờ',
  outilSurligner: 'Tô sáng',
  couleurCaptureRouge: 'đỏ',
  couleurCaptureBleu: 'xanh dương',
  couleurCaptureJaune: 'vàng',
  couleurCaptureNoir: 'đen',
  annotationFleche: 'Mũi tên',
  annotationCadre: 'Khung',
  annotationRectangle: 'Hình chữ nhật',
  annotationSurlignage: 'Tô sáng',
  annotationSurligneur: 'Bút tô sáng',
  annotationZoneMasquee: 'Vùng bị che',
  annotationFlouDetail: 'Làm mờ · không đọc được trên ảnh đã xuất',
  annotationTexteVide: 'Văn bản trống',
  annotationTexte: 'Văn bản',
  annotationNumeroTitre: 'Số {n}',
  annotationNumero: 'Số',
  titreCapture: 'Ảnh chụp ngày {date} lúc {time}',

  // shared/drawing.ts
  dessinStylo: 'Bút',
  dessinFleche: 'Mũi tên',
  dessinGomme: 'Tẩy',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Đỏ',
  couleurNoir: 'Đen',
  couleurBlanc: 'Trắng',
  couleurGris: 'Xám',
  couleurGrisClair: 'Xám nhạt',

  // shared/backdrop.ts
  fondCraie: 'Phấn',
  fondPapier: 'Giấy',
  fondArdoise: 'Đá phiến',
  fondBraise: 'Than hồng',
  fondTrame: 'Vải đan',
  fondCiel: 'Bầu trời',
  fondAcier: 'Thép',
  fondPeche: 'Đào',
  fondNuit: 'Đêm',

  // shared/bubble.ts
  formeRond: 'Tròn',
  formeCarre: 'Vuông',
  formePaysage: 'Ngang',
  formePortrait: 'Dọc',
  filtreAucun: 'Không có',
  filtreLumineux: 'Sáng',
  filtreChaud: 'Ấm',
  filtreFroid: 'Lạnh',
  filtreNoirEtBlanc: 'Đen trắng',

  // shared/titles.ts
  titreEnregistrement: 'Bản ghi ngày {date} lúc {time}',

  // shared/brand.ts
  mentionCredit: 'Tạo bởi Sargo Digital',
  mentionAppel: 'Tải miễn phí',

  // shared/chapters.ts
  repere: 'Điểm đánh dấu {n}',
  chapitreSansTitre: 'Không có tiêu đề',
  chapitreIntroduction: 'Giới thiệu',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Tiếng Pháp',
  langueEn: 'Tiếng Anh',
  langueEs: 'Tiếng Tây Ban Nha',
  langueDe: 'Tiếng Đức',
  langueIt: 'Tiếng Ý',
  languePt: 'Tiếng Bồ Đào Nha',
  langueNl: 'Tiếng Hà Lan',
  langueAr: 'Tiếng Ả Rập',
} satisfies Catalog['commun']
