import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '{count} 張截圖' },
  nbAnnotations: { other: '{count} 個註解' },
  captureSupprimee: '截圖已移到垃圾桶',
  aucuneCapture: '沒有截圖',
  aucuneCaptureTexte: '擷取螢幕的一個區域並加上註解，按一下就能分享圖片。',
  prendreCapture: '截圖',
  ouRaccourci: '或按 {keys}',
  supprimerCapture: '刪除「{title}」',
  supprimerCaptureTitre: '要刪除這張截圖嗎？',
  supprimerCaptureTexte: '圖片及其註解將移到電腦的垃圾桶。',
  annuler: '取消',
  supprimer: '刪除',

  // screens/capture/Zone.tsx
  choisirZone: '選擇要擷取的區域',
  glisserZone: '拖曳以選擇區域',
  toutEcran: '整個螢幕',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: '返回截圖',
  imageCopiee: '圖片已複製到剪貼簿',
  imageTelechargee: '圖片已下載',
  telechargementEchoue: '下載失敗。',
  echapRevenir: '按 Esc 返回編輯器',
  quitter: '結束',
  retourBibliotheque: '返回資料庫',
  enregistrementEnCours: '正在儲存…',
  enregistree: '已儲存',
  afficherDossier: '在資料夾中顯示',
  telechargerPng: '下載 .png',
  copierImage: '複製圖片',
  outilsAnnotation: '註解工具',
  couleur: '顏色：{name}',
  annotations: '註解',
  aucuneAnnotation: '在左側選擇工具，然後在圖片上繪製。模糊可遮住敏感資訊。',
  supprimerAnnotation: '刪除註解「{title}」',
  transformerVideo: '轉成影片',
  transformerVideoTexte: '口頭說明這張截圖：Sargo Clip 會全螢幕顯示圖片並開啟錄製工具。',
  commenterVideo: '用影片說明',
  nouvelleCapture: '新增截圖',
  texteAnnotation: '註解文字',
  votreTexte: '輸入文字',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: '無法讀取',
  canevasIndisponible: '無法使用畫布',
  exportImpossible: '無法匯出',
  bandeauInvitation: '免費下載你自己的：{url}',

  // capture/engine.ts
  enregistrementNonDemarre: '無法開始錄製。',
  enregistrementInterrompu: '錄製已中斷。',
} satisfies Catalog['capture']
