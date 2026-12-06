import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — 正在錄製',
  menuNouvelEnregistrement: '新錄製',
  menuCapture: '截圖',
  menuBibliotheque: '資料庫',
  menuQuitter: '結束 Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: '無法擷取螢幕。',
  fenetreSansNom: '視窗',
  choisirZone: '請選擇要錄製的區域。',
  aucunEcran: '沒有可錄製的螢幕。',
  choisirFenetre: '請選擇要錄製的視窗。',
  expediteurInconnu: '不明的傳送者。',
  operationInconnue: '不明的操作。',
  erreurInterne: '發生錯誤。請稍後再試一次。',
  formatInconnu: '不明的格式。',

  // main/index.ts — file dialogs
  choisirImageFond: '選擇背景圖片',
  filtreImages: '圖片',
  telechargerCapture: '下載截圖',
  nomCaptureDefaut: '截圖',
  filtreImagePng: 'PNG 圖片',
  importerVideo: '匯入影片',
  filtreVideos: '影片',
  exporterVideo: '匯出影片',
  exporterGif: '匯出（動態圖片）',
  exporterAudio: '匯出（音訊）',
  filtreVideo: '影片',
  filtreImageAnimee: '動態圖片',
  filtreAudio: '音訊',
  choisirDossierPartage: '選擇共享資料夾',
  choisirDossierPartageMessage:
    '請選擇一個同步資料夾（OneDrive、Google Drive、Dropbox、iCloud…）。',
  nomSousTitresDefaut: '字幕',
  exporterSousTitres: '匯出字幕',
  filtreSousTitres: 'SubRip 字幕',

  // main/sources.ts
  ecranIntegre: '內建顯示器',
  ecranNumero: '螢幕 {n}',
  sourcePleinEcran: '全螢幕 · {name}',
  sourceFenetre: '視窗 · {name}',

  // main/library.ts
  videoIntrouvable: '找不到影片。',
  dossierIntrouvable: '找不到資料夾。',
  titreVide: '標題不得空白。',
  chapitresInvalides: '章節無效。',
  tagsInvalides: '標籤無效。',
  placerDansCorbeille: '請先將影片移到垃圾桶。',
  copieDe: '{title} 的複本',
  nomDossierVide: '請為資料夾命名。',
  nomDossierTropLong: '名稱太長（最多 {max} 個字元）。',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: '這張截圖已不存在。',
  identifiantInvalide: 'ID 無效。',
  texteInvalide: '文字無效。',

  // main/updates.ts
  majServeurInjoignable: '無法連線到更新伺服器。請檢查網路連線。',
  majEchec: '檢查更新失敗。',

  // main/transcription.ts
  transcriptionAnnulee: '已取消轉錄。',
  modeleOccupe: '請等目前的轉錄完成後再刪除模型。',
  modeleAbsent: '請先下載轉錄模型。',
  transcriptionEchouee: '轉錄失敗。',
  telechargementModeleImpossible: '無法下載。請檢查你的網際網路連線，然後再試一次。',

  // main/whisper/model.ts
  modeleErreurHttp: '無法下載（錯誤 {status}）。',
  modeleReponseVide: '無法下載（回應為空）。',
  modeleFichierInattendu: '模型檔案異常。',
  modeleInterrompu: '下載已中斷。請再試一次。',
  modeleAltere: '模型檔案 {file} 已損毀。請再試一次。',

  // main/whisper/engine.ts
  moteurArrete: '轉錄引擎已停止。',
  transcriptionEchoueeDetail: '轉錄失敗：{detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: '此平台無法使用 ffmpeg。',
  ffmpegEchec: 'ffmpeg 失敗（代碼 {code}）：{detail}',
  miniatureImpossible: '無法產生縮圖：{detail}',
  pasDeSon: '這部影片沒有聲音。',
  extractionSonImpossible: '無法擷取聲音：{detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: '無法讀取影片尺寸。',
  pasDeSousTitres: '這部影片還沒有字幕。',
  policeIntrouvable: '找不到字幕字型。',
  sousTitresInvalides: '字幕無效。',

  // main/montage.ts
  montageInvalide: '剪輯無效。',
  garderUnClip: '請至少保留一個片段。',
  tropDeClips: '片段太多。',
  clipInvalide: '片段無效。',
  choisirAutreVideo: '請選擇其他影片。',
  montageEnCours: '已有剪輯正在進行。',
  montageVide: '剪輯是空的。',
  clipIntrouvable: '找不到剪輯中的某個片段。',
  montageEchec: '剪輯失敗：{detail}',

  // main/recorder-controller.ts
  conversionEchouee: '影片轉換失敗。',
  conversionEchoueeDetail: '影片轉換失敗。{detail}',
  enregistrementInacheve: '錄製未正常結束。',
} satisfies Catalog['principal']
