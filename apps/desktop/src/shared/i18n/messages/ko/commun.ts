import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: '없음',
  flouZones: { other: '영역 {count}개' },

  // shared/share.ts
  nomVideoDefaut: '동영상',
  fichierExtrait: '발췌',
  fichierCarre: '정사각형',
  fichierSousTitres: '자막',
  tailleGo: '{size}GB',
  tailleMo: '{size}MB',

  // shared/settings.ts
  tailleKo: '{size}KB',

  // shared/capture.ts
  outilSelection: '선택',
  outilFleche: '화살표',
  outilCadre: '상자',
  outilTexte: '텍스트',
  outilNumero: '번호',
  outilFlou: '흐림',
  outilSurligner: '강조',
  couleurCaptureRouge: '빨간색',
  couleurCaptureBleu: '파란색',
  couleurCaptureJaune: '노란색',
  couleurCaptureNoir: '검은색',
  annotationFleche: '화살표',
  annotationCadre: '상자',
  annotationRectangle: '사각형',
  annotationSurlignage: '강조',
  annotationSurligneur: '형광펜',
  annotationZoneMasquee: '가린 영역',
  annotationFlouDetail: '흐림 · 내보낸 이미지에서는 알아볼 수 없음',
  annotationTexteVide: '빈 텍스트',
  annotationTexte: '텍스트',
  annotationNumeroTitre: '번호 {n}',
  annotationNumero: '번호',
  titreCapture: '스크린샷 {date} {time}',

  // shared/drawing.ts
  dessinStylo: '펜',
  dessinFleche: '화살표',
  dessinGomme: '지우개',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: '빨간색',
  couleurNoir: '검은색',
  couleurBlanc: '흰색',
  couleurGris: '회색',
  couleurGrisClair: '밝은 회색',

  // shared/backdrop.ts
  fondCraie: '분필',
  fondPapier: '종이',
  fondArdoise: '슬레이트',
  fondBraise: '잉걸불',
  fondTrame: '직물',
  fondCiel: '하늘',
  fondAcier: '강철',
  fondPeche: '복숭아',
  fondNuit: '밤',

  // shared/bubble.ts
  formeRond: '원형',
  formeCarre: '정사각형',
  formePaysage: '가로',
  formePortrait: '세로',
  filtreAucun: '없음',
  filtreLumineux: '밝게',
  filtreChaud: '따뜻하게',
  filtreFroid: '차갑게',
  filtreNoirEtBlanc: '흑백',

  // shared/titles.ts
  titreEnregistrement: '녹화 {date} {time}',

  // shared/brand.ts
  mentionCredit: 'Sargo Digital로 제작',
  mentionAppel: '나도 무료로 다운로드하기',

  // shared/chapters.ts
  repere: '마커 {n}',
  chapitreSansTitre: '제목 없음',
  chapitreIntroduction: '소개',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: '프랑스어',
  langueEn: '영어',
  langueEs: '스페인어',
  langueDe: '독일어',
  langueIt: '이탈리아어',
  languePt: '포르투갈어',
  langueNl: '네덜란드어',
  langueAr: '아랍어',
} satisfies Catalog['commun']
