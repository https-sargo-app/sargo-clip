import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'なし',
  flouZones: { other: '{count}か所' },

  // shared/share.ts
  nomVideoDefaut: 'ビデオ',
  fichierExtrait: '抜粋',
  fichierCarre: '正方形',
  fichierSousTitres: '字幕付き',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: '選択',
  outilFleche: '矢印',
  outilCadre: '枠',
  outilTexte: 'テキスト',
  outilNumero: '番号',
  outilFlou: 'ぼかし',
  outilSurligner: 'ハイライト',
  couleurCaptureRouge: '赤',
  couleurCaptureBleu: '青',
  couleurCaptureJaune: '黄',
  couleurCaptureNoir: '黒',
  annotationFleche: '矢印',
  annotationCadre: '枠',
  annotationRectangle: '長方形',
  annotationSurlignage: 'ハイライト',
  annotationSurligneur: '蛍光ペン',
  annotationZoneMasquee: '隠した範囲',
  annotationFlouDetail: 'ぼかし · 書き出した画像では判読できません',
  annotationTexteVide: '空のテキスト',
  annotationTexte: 'テキスト',
  annotationNumeroTitre: '番号 {n}',
  annotationNumero: '番号',
  titreCapture: 'スクリーンショット {date} {time}',

  // shared/drawing.ts
  dessinStylo: 'ペン',
  dessinFleche: '矢印',
  dessinGomme: '消しゴム',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: '赤',
  couleurNoir: '黒',
  couleurBlanc: '白',
  couleurGris: 'グレイ',
  couleurGrisClair: 'ライトグレイ',

  // shared/backdrop.ts
  fondCraie: 'チョーク',
  fondPapier: 'ペーパー',
  fondArdoise: 'スレート',
  fondBraise: 'エンバー',
  fondTrame: 'ウィーブ',
  fondCiel: 'スカイ',
  fondAcier: 'スチール',
  fondPeche: 'ピーチ',
  fondNuit: 'ナイト',

  // shared/bubble.ts
  formeRond: '円形',
  formeCarre: '正方形',
  formePaysage: '横長',
  formePortrait: '縦長',
  filtreAucun: 'なし',
  filtreLumineux: '明るい',
  filtreChaud: '暖色',
  filtreFroid: '寒色',
  filtreNoirEtBlanc: 'モノクロ',

  // shared/titles.ts
  titreEnregistrement: '録画 {date} {time}',

  // shared/brand.ts
  mentionCredit: 'Sargo Digital で作成',
  mentionAppel: 'あなたも無料でダウンロード',

  // shared/chapters.ts
  repere: 'マーカー {n}',
  chapitreSansTitre: '名称未設定',
  chapitreIntroduction: 'イントロダクション',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'フランス語',
  langueEn: '英語',
  langueEs: 'スペイン語',
  langueDe: 'ドイツ語',
  langueIt: 'イタリア語',
  languePt: 'ポルトガル語',
  langueNl: 'オランダ語',
  langueAr: 'アラビア語',
} satisfies Catalog['commun']
