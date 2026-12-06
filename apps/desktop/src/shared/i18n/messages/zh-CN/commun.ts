import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: '无',
  flouZones: { other: '{count} 个区域' },

  // shared/share.ts
  nomVideoDefaut: '视频',
  fichierExtrait: '片段',
  fichierCarre: '方形',
  fichierSousTitres: '字幕',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: '选择',
  outilFleche: '箭头',
  outilCadre: '方框',
  outilTexte: '文本',
  outilNumero: '编号',
  outilFlou: '模糊',
  outilSurligner: '高亮',
  couleurCaptureRouge: '红色',
  couleurCaptureBleu: '蓝色',
  couleurCaptureJaune: '黄色',
  couleurCaptureNoir: '黑色',
  annotationFleche: '箭头',
  annotationCadre: '方框',
  annotationRectangle: '矩形',
  annotationSurlignage: '高亮',
  annotationSurligneur: '荧光笔',
  annotationZoneMasquee: '遮挡区域',
  annotationFlouDetail: '模糊 · 导出的图像中无法辨认',
  annotationTexteVide: '空文本',
  annotationTexte: '文本',
  annotationNumeroTitre: '编号 {n}',
  annotationNumero: '编号',
  titreCapture: '截图 {date} {time}',

  // shared/drawing.ts
  dessinStylo: '笔',
  dessinFleche: '箭头',
  dessinGomme: '橡皮擦',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: '红色',
  couleurNoir: '黑色',
  couleurBlanc: '白色',
  couleurGris: '灰色',
  couleurGrisClair: '浅灰色',

  // shared/backdrop.ts
  fondCraie: '粉笔',
  fondPapier: '纸张',
  fondArdoise: '石板',
  fondBraise: '余烬',
  fondTrame: '织纹',
  fondCiel: '天空',
  fondAcier: '钢铁',
  fondPeche: '蜜桃',
  fondNuit: '夜晚',

  // shared/bubble.ts
  formeRond: '圆形',
  formeCarre: '方形',
  formePaysage: '横向',
  formePortrait: '纵向',
  filtreAucun: '无',
  filtreLumineux: '明亮',
  filtreChaud: '暖色',
  filtreFroid: '冷色',
  filtreNoirEtBlanc: '黑白',

  // shared/titles.ts
  titreEnregistrement: '录制 {date} {time}',

  // shared/brand.ts
  mentionCredit: '由 Sargo Digital 制作',
  mentionAppel: '免费下载你自己的',

  // shared/chapters.ts
  repere: '标记 {n}',
  chapitreSansTitre: '未命名',
  chapitreIntroduction: '简介',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: '法语',
  langueEn: '英语',
  langueEs: '西班牙语',
  langueDe: '德语',
  langueIt: '意大利语',
  languePt: '葡萄牙语',
  langueNl: '荷兰语',
  langueAr: '阿拉伯语',
} satisfies Catalog['commun']
