import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: '設定',
  ongletGeneral: '一般',
  ongletEnregistrement: '錄製',
  ongletSousTitres: '字幕',
  ongletDonnees: '資料',
  ongletAPropos: '關於',
  enregistrer: '儲存',
  annuler: '取消',
  supprimer: '刪除',
  modificationsEnregistrees: '已儲存變更',

  // screens/reglages/Reglages.tsx — General › Language
  langue: '語言',
  langueOrdinateur: '電腦語言',
  langueRedemarrage: '新語言會在 Sargo Clip 重新啟動後套用。',
  redemarrerMaintenant: '立即重新啟動',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: '共享資料夾',
  partageLead:
    '「傳送到我的共享資料夾」會將影片複製到這個同步資料夾（OneDrive、Google Drive、Dropbox、iCloud…）。',
  aucunDossier: '未選擇資料夾。',
  changerDossier: '變更資料夾…',
  choisirDossier: '選擇資料夾…',
  retirer: '移除',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: '更新',
  majLead: '新版本會發佈在專案的 GitHub 頁面上。',
  majAuDemarrage: '啟動時檢查',
  majAuDemarrageAide: '只會查詢最新的版本號碼，不會傳送任何資料。',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: '錄製',
  recLead: '套用於每次新錄製的設定。',
  qualiteVideo: '畫質',
  qualiteAuto: '自動',
  qualiteAide: '自動：螢幕解析度，最高 1440p。4K 會產生較大的檔案。',
  compteARebours: '倒數',
  compteAReboursAide: '開始前 3 秒',
  inverserCamera: '鏡像攝影機',
  inverserCameraAide: '對泡泡套用鏡像效果',
  sonOrdinateur: '電腦聲音',
  sonOrdinateurAide: '與麥克風一起錄製（影片、音樂、通知）',
  surlignerClics: '標示點擊',
  surlignerClicsAideMac: '螢幕或區域模式。macOS 會要求「輸入監控」權限。',
  surlignerClicsAide: '螢幕或區域模式：每次點擊顯示一個紅圈',
  zoomClics: '點擊處縮放',
  zoomClicsAide: '螢幕或區域模式：剪輯時為你建議縮放',
  masquerIcones: '隱藏桌面圖示',
  masquerIconesAide: '僅在錄製期間；停止後恢復顯示',
  raccourcisTitre: '鍵盤快速鍵',
  raccourciDemarrer: '開始 / 停止',
  raccourciRepere: '加入標記（錄製期間）',
  raccourciCapture: '截圖',
  raccourciRechercher: '搜尋',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: '字幕',
  sousTitresLead: '在此電腦上轉錄，不會傳送音訊。',
  genererAuto: '自動產生',
  genererAutoAide: '模型安裝後，錄製一結束就產生',
  langueParlee: '口說語言',
  detecter: '自動偵測',
  langueFr: '法文',
  langueEn: '英文',
  langueEs: '西班牙文',
  langueDe: '德文',
  langueIt: '義大利文',
  languePt: '葡萄牙文',
  langueNl: '荷蘭文',
  langueAr: '阿拉伯文',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: '已刪除轉錄模型',
  modeleTitre: '轉錄模型',
  modeleLead: 'Whisper，只需下載一次，之後即可離線使用。',
  modeleTelechargement: '正在下載：{received} / {total}',
  modeleProgression: '正在下載模型',
  annulerTelechargement: '取消下載',
  modeleInstalle: '已安裝 · {size}',
  supprimerModele: '刪除模型…',
  modeleNonInstalle: '未安裝 · 需下載 {size}',
  telechargerModele: '下載模型',
  supprimerModeleTitre: '要刪除轉錄模型嗎？',
  supprimerModeleTexte: '已產生的字幕會保留。若要轉錄新影片，需要重新下載模型（{size}）。',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: '儲存空間',
  stockageLead: '你的影片保留在此電腦上。',
  stockageUtilise: { other: '已使用 {size} · {count} 部影片' },
  ouvrirDossier: '開啟資料夾',
  conservationTitre: '保留期限',
  conservationLead: '封存的影片超過此期限後會移到垃圾桶，30 天後永久刪除。',
  conservationLabel: '封存影片的保留期限',
  conservation6Mois: '6 個月',
  conservation1An: '1 年',
  conservation2Ans: '2 年',
  conservationJamais: '永不',

  // screens/reglages/Reglages.tsx — About
  version: '版本 {version}',
  licenceTexte: '免費的開放原始碼 App，由 Sargo Digital 以 Apache 2.0 授權發佈。',
  redemarrerInstaller: '重新啟動並安裝',
  ouvrirPageProjet: '開啟專案頁面',
  rechercherMaj: '檢查更新',
  licencesTitre: '授權與原始碼',
  licencesLead:
    'Sargo Clip 使用開放原始碼軟體，包括 Electron、FFmpeg（GPL 授權）和 ONNX Runtime。本 App 與 FFmpeg 的原始碼皆可取得。',
  voirLicences: '檢視授權',
  codeSource: '原始碼',
  confidentialiteTitre: '隱私權',
  confidentialiteLead:
    '沒有帳號，也沒有使用統計。你的影片、逐字稿和設定都保留在此電腦上。只有在下載轉錄模型（經你同意）和檢查更新（可關閉）時才會使用網際網路。',

  // settings/useUpdates.ts — update status
  majEtatAucune: '啟動後尚未檢查更新。',
  majEtatRecherche: '正在檢查新版本…',
  majEtatAJour: '你使用的是最新版本。',
  majEtatDisponible: '有可用的版本 {version}，正在下載…',
  majEtatTelechargement: '正在下載版本 {version}：{percent}%',
  majEtatPrete: '版本 {version} 已就緒。重新啟動即可安裝。',
  majEtatNonPrisEnCharge: '已安裝的 App 支援自動更新。新版本可從專案頁面下載。',
} satisfies Catalog['reglages']
