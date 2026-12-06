import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: '取消',
  termine: '完成',
  fermer: '關閉',
  camera: '攝影機',
  apercuCamera: '攝影機預覽',
  niveauMicro: '麥克風音量',
  notesOrateur: '講者備忘稿',
  couleurLibre: '自訂顏色',
  aucuneCamera: '未偵測到攝影機',
  pourcentage: '{value}%',
  secondes: '{seconds} 秒',

  // Blur.tsx
  flouTitre: '模糊區域',
  flouChoisirZones: '選擇要模糊的區域',
  zoneFloutee: '模糊區域',
  retirerZoneFloutee: '移除模糊區域 {number}',
  flouMaximum: { other: '最多 {count} 個區域' },
  flouConsigne: '拖曳以選擇要模糊的區域',
  toutEffacer: '全部清除',

  // Bubble.tsx
  bulleTitre: '攝影機泡泡',
  afficherCamera: '顯示攝影機',
  tailleEtFormeBulle: '泡泡大小與形狀',
  tailleBulle: '泡泡大小',
  reglagesCamera: '攝影機設定',
  fermerPanneauCamera: '關閉攝影機面板',
  forme: '形狀',
  filtre: '濾鏡',
  arrierePlan: '背景',
  aucunArrierePlan: '無背景',
  flouLeger: '輕度模糊',
  flouFort: '重度模糊',
  fondGrisClair: '淺灰色背景',
  fondGris: '灰色背景',
  fondNoir: '黑色背景',
  imageArrierePlan: '背景圖片…',
  preparationDetourage: '正在準備去背…',
  arrierePlansIndisponibles: '此電腦無法使用背景（需要圖形加速）。',
  effetMiroir: '鏡像效果',

  // CameraStage.tsx
  cameraSeule: '僅攝影機',
  imageCamera: '攝影機畫面',
  quitterPleinEcran: '結束全螢幕',
  pleinEcran: '全螢幕',

  // Controls.tsx
  controlesEnregistrement: '錄製控制項',
  arreterEtTerminer: '停止並完成',
  reprendre: '繼續',
  pause: '暫停',
  revenirEtRogner: '倒回並修剪',
  dureeEnregistree: '已錄製時間',
  microMuetDetail: '沒有收到聲音：請確認麥克風未被靜音或拔除。',
  microMuet: '麥克風靜音了？',
  ajouterRepere: '加入標記',
  ajouterRepereRaccourci: '加入標記（{keys}）',
  repereAjoute: '已加入標記 {number}',
  dessinerEcran: '在螢幕上繪圖',
  recommencer: '重新開始',
  annulerEtSupprimer: '取消並刪除',

  // Draw.tsx
  dessinEcran: '螢幕繪圖',
  outilsDessin: '繪圖工具',

  // Notes.tsx
  notes: '備忘稿',
  terminer: '完成',
  modifier: '編輯',
  fermerNotes: '關閉備忘稿',
  texteNotes: '備忘稿文字',
  notesExemple: '# 簡介\n在這裡寫下你的備忘稿。以 # 開頭的行會變成標題。',
  aucuneNote: '沒有備忘稿。選擇「編輯」來撰寫。',
  pauseDefilement: '暫停捲動',
  lancerDefilement: '開始捲動',
  vitesse: '速度',
  vitesseDefilement: '捲動速度',

  // Ready.tsx
  videoPrete: '你的影片已完成',
  enregistreeLocalement: '已以 MP4 格式儲存在此電腦上。',
  afficherDansDossier: '在資料夾中顯示',
  ouvrirVideo: '開啟影片',
  partager: '分享',
  refaireEnregistrement: '重新錄製',
  finalisation: '正在完成影片…',
  conversionLocale: '正在此電腦上轉換為 MP4。',
  conversionVideo: '正在轉換影片',

  // RecordZone.tsx
  choisirZone: '選擇要錄製的區域',
  zoneConsigne: '拖曳以選擇要錄製的區域',

  // Studio.tsx
  fondStudio: '工作室背景',
  choisirFenetre: '選擇要錄製的視窗',
  choisirFenetreNommee: '選擇「{name}」',
  enregistrerFenetreNommee: '錄製視窗「{name}」',
  fenetresOuvertes: '開啟的視窗',
  rechercheFenetres: '正在尋找視窗…',
  fenetreConsigne: '將指標移到視窗上，然後按一下即可錄製',
  fenetreChoisie: '已選擇的視窗',

  // Trim.tsx
  secondesRognees: '已修剪 {seconds} 秒',
  retablir: '還原',
  reprendreEnregistrement: '繼續錄製',
  rognerFin: '修剪錄製的結尾',
  dureeARogner: '修剪長度',
  quitter: '結束',
  rognerResume: '將被修剪 · 錄製結束前皆可還原',
  rogner: '修剪',
} satisfies Catalog['enregistreur']
