import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: '取消',
  termine: '完成',
  fermer: '关闭',
  camera: '摄像头',
  apercuCamera: '摄像头预览',
  niveauMicro: '麦克风音量',
  notesOrateur: '演讲者备注',
  couleurLibre: '自定颜色',
  aucuneCamera: '未检测到摄像头',
  pourcentage: '{value}%',
  secondes: '{seconds} 秒',

  // Blur.tsx
  flouTitre: '模糊区域',
  flouChoisirZones: '选择要模糊的区域',
  zoneFloutee: '模糊区域',
  retirerZoneFloutee: '移除模糊区域 {number}',
  flouMaximum: { other: '最多 {count} 个区域' },
  flouConsigne: '拖动以选择要模糊的区域',
  toutEffacer: '全部清除',

  // Bubble.tsx
  bulleTitre: '摄像头气泡',
  afficherCamera: '显示摄像头',
  tailleEtFormeBulle: '气泡大小和形状',
  tailleBulle: '气泡大小',
  reglagesCamera: '摄像头设置',
  fermerPanneauCamera: '关闭摄像头面板',
  forme: '形状',
  filtre: '滤镜',
  arrierePlan: '背景',
  aucunArrierePlan: '无背景',
  flouLeger: '轻度模糊',
  flouFort: '重度模糊',
  fondGrisClair: '浅灰色背景',
  fondGris: '灰色背景',
  fondNoir: '黑色背景',
  imageArrierePlan: '背景图像…',
  preparationDetourage: '正在准备抠像…',
  arrierePlansIndisponibles: '此电脑无法使用背景（需要图形加速）。',
  effetMiroir: '镜像',

  // CameraStage.tsx
  cameraSeule: '仅摄像头',
  imageCamera: '摄像头画面',
  quitterPleinEcran: '退出全屏',
  pleinEcran: '全屏',

  // Controls.tsx
  controlesEnregistrement: '录制控制',
  arreterEtTerminer: '停止并完成',
  reprendre: '继续',
  pause: '暂停',
  revenirEtRogner: '回退并裁剪',
  dureeEnregistree: '已录制时长',
  microMuetDetail: '没有采集到声音：请检查麦克风是否已静音或未连接。',
  microMuet: '麦克风静音了？',
  ajouterRepere: '添加标记',
  ajouterRepereRaccourci: '添加标记（{keys}）',
  repereAjoute: '已添加标记 {number}',
  dessinerEcran: '在屏幕上绘制',
  recommencer: '重新开始',
  annulerEtSupprimer: '取消并删除',

  // Draw.tsx
  dessinEcran: '屏幕绘制',
  outilsDessin: '绘制工具',

  // Notes.tsx
  notes: '备注',
  terminer: '完成',
  modifier: '编辑',
  fermerNotes: '关闭备注',
  texteNotes: '备注文本',
  notesExemple: '# 简介\n在这里写下你的备注。以 # 开头的行会成为标题。',
  aucuneNote: '没有备注。选择“编辑”来撰写。',
  pauseDefilement: '暂停滚动',
  lancerDefilement: '开始滚动',
  vitesse: '速度',
  vitesseDefilement: '滚动速度',

  // Ready.tsx
  videoPrete: '你的视频已就绪',
  enregistreeLocalement: '已以 MP4 格式保存在此电脑上。',
  afficherDansDossier: '在文件夹中显示',
  ouvrirVideo: '打开视频',
  partager: '共享',
  refaireEnregistrement: '重新录制',
  finalisation: '正在完成视频…',
  conversionLocale: '正在此电脑上转换为 MP4。',
  conversionVideo: '正在转换视频',

  // RecordZone.tsx
  choisirZone: '选择要录制的区域',
  zoneConsigne: '拖动以选择要录制的区域',

  // Studio.tsx
  fondStudio: '工作室背景',
  choisirFenetre: '选择要录制的窗口',
  choisirFenetreNommee: '选择“{name}”',
  enregistrerFenetreNommee: '录制窗口“{name}”',
  fenetresOuvertes: '打开的窗口',
  rechercheFenetres: '正在查找窗口…',
  fenetreConsigne: '将指针悬停在窗口上，然后点击以录制',
  fenetreChoisie: '已选择的窗口',

  // Trim.tsx
  secondesRognees: '已裁剪 {seconds} 秒',
  retablir: '恢复',
  reprendreEnregistrement: '继续录制',
  rognerFin: '裁剪录制的结尾',
  dureeARogner: '裁剪时长',
  quitter: '退出',
  rognerResume: '将被裁剪 · 录制结束前均可恢复',
  rogner: '裁剪',
} satisfies Catalog['enregistreur']
