import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: '無',
  flouZones: { other: '{count} 個區域' },

  // shared/share.ts
  nomVideoDefaut: '影片',
  fichierExtrait: '片段',
  fichierCarre: '方形',
  fichierSousTitres: '字幕',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: '選取',
  outilFleche: '箭頭',
  outilCadre: '方框',
  outilTexte: '文字',
  outilNumero: '編號',
  outilFlou: '模糊',
  outilSurligner: '螢光標示',
  couleurCaptureRouge: '紅色',
  couleurCaptureBleu: '藍色',
  couleurCaptureJaune: '黃色',
  couleurCaptureNoir: '黑色',
  annotationFleche: '箭頭',
  annotationCadre: '方框',
  annotationRectangle: '矩形',
  annotationSurlignage: '螢光標示',
  annotationSurligneur: '螢光筆',
  annotationZoneMasquee: '遮蔽區域',
  annotationFlouDetail: '模糊 · 在匯出的圖片中無法辨識',
  annotationTexteVide: '空白文字',
  annotationTexte: '文字',
  annotationNumeroTitre: '編號 {n}',
  annotationNumero: '編號',
  titreCapture: '截圖 {date} {time}',

  // shared/drawing.ts
  dessinStylo: '筆',
  dessinFleche: '箭頭',
  dessinGomme: '橡皮擦',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: '紅色',
  couleurNoir: '黑色',
  couleurBlanc: '白色',
  couleurGris: '灰色',
  couleurGrisClair: '淺灰色',

  // shared/backdrop.ts
  fondCraie: '粉筆',
  fondPapier: '紙張',
  fondArdoise: '石板',
  fondBraise: '餘燼',
  fondTrame: '織紋',
  fondCiel: '天空',
  fondAcier: '鋼鐵',
  fondPeche: '蜜桃',
  fondNuit: '夜晚',

  // shared/bubble.ts
  formeRond: '圓形',
  formeCarre: '方形',
  formePaysage: '橫向',
  formePortrait: '直向',
  filtreAucun: '無',
  filtreLumineux: '明亮',
  filtreChaud: '暖色',
  filtreFroid: '冷色',
  filtreNoirEtBlanc: '黑白',

  // shared/titles.ts
  titreEnregistrement: '錄製 {date} {time}',

  // shared/brand.ts
  mentionCredit: '使用 Sargo Digital 製作',
  mentionAppel: '免費下載你自己的',

  // shared/chapters.ts
  repere: '標記 {n}',
  chapitreSansTitre: '未命名',
  chapitreIntroduction: '簡介',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: '法文',
  langueEn: '英文',
  langueEs: '西班牙文',
  langueDe: '德文',
  langueIt: '義大利文',
  languePt: '葡萄牙文',
  langueNl: '荷蘭文',
  langueAr: '阿拉伯文',
} satisfies Catalog['commun']
