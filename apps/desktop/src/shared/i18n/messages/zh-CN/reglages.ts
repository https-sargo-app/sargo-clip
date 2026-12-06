import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: '设置',
  ongletGeneral: '通用',
  ongletEnregistrement: '录制',
  ongletSousTitres: '字幕',
  ongletDonnees: '数据',
  ongletAPropos: '关于',
  enregistrer: '保存',
  annuler: '取消',
  supprimer: '删除',
  modificationsEnregistrees: '更改已保存',

  // screens/reglages/Reglages.tsx — General › Language
  langue: '语言',
  langueOrdinateur: '电脑语言',
  langueRedemarrage: '新语言将在 Sargo Clip 重新启动后生效。',
  redemarrerMaintenant: '立即重新启动',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: '共享文件夹',
  partageLead:
    '“发送到我的共享文件夹”会将视频复制到这个同步文件夹（OneDrive、Google Drive、Dropbox、iCloud…）。',
  aucunDossier: '未选择文件夹。',
  changerDossier: '更改文件夹…',
  choisirDossier: '选择文件夹…',
  retirer: '移除',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: '更新',
  majLead: '新版本会发布在项目的 GitHub 页面上。',
  majAuDemarrage: '启动时检查',
  majAuDemarrageAide: '只会查询最新版本号，不会发送任何数据。',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: '录制',
  recLead: '应用于每次新录制的设置。',
  qualiteVideo: '画质',
  qualiteAuto: '自动',
  qualiteAide: '自动：屏幕分辨率，最高 1440p。4K 会产生更大的文件。',
  compteARebours: '倒计时',
  compteAReboursAide: '开始前 3 秒',
  inverserCamera: '镜像摄像头',
  inverserCameraAide: '对气泡应用镜像效果',
  sonOrdinateur: '电脑声音',
  sonOrdinateurAide: '与麦克风一起录制（视频、音乐、通知）',
  surlignerClics: '高亮点击',
  surlignerClicsAideMac: '在屏幕或区域模式下。macOS 会请求“输入监控”权限。',
  surlignerClicsAide: '在屏幕或区域模式下：每次点击显示一个红圈',
  zoomClics: '点击处缩放',
  zoomClicsAide: '在屏幕或区域模式下：剪辑时为你推荐缩放',
  masquerIcones: '隐藏桌面图标',
  masquerIconesAide: '录制期间隐藏，停止后恢复',
  raccourcisTitre: '键盘快捷键',
  raccourciDemarrer: '开始 / 停止',
  raccourciRepere: '添加标记（录制期间）',
  raccourciCapture: '截图',
  raccourciRechercher: '搜索',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: '字幕',
  sousTitresLead: '在此电脑上转录，不上传音频。',
  genererAuto: '自动生成',
  genererAutoAide: '模型安装后，录制一结束就生成',
  langueParlee: '口述语言',
  detecter: '自动检测',
  langueFr: '法语',
  langueEn: '英语',
  langueEs: '西班牙语',
  langueDe: '德语',
  langueIt: '意大利语',
  languePt: '葡萄牙语',
  langueNl: '荷兰语',
  langueAr: '阿拉伯语',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: '转录模型已删除',
  modeleTitre: '转录模型',
  modeleLead: 'Whisper，只需下载一次，之后可离线使用。',
  modeleTelechargement: '正在下载：{received} / {total}',
  modeleProgression: '正在下载模型',
  annulerTelechargement: '取消下载',
  modeleInstalle: '已安装 · {size}',
  supprimerModele: '删除模型…',
  modeleNonInstalle: '未安装 · 需下载 {size}',
  telechargerModele: '下载模型',
  supprimerModeleTitre: '要删除转录模型吗？',
  supprimerModeleTexte: '已生成的字幕会保留。要转录新视频，需要重新下载模型（{size}）。',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: '存储空间',
  stockageLead: '你的视频保存在此电脑上。',
  stockageUtilise: { other: '已使用 {size} · {count} 个视频' },
  ouvrirDossier: '打开文件夹',
  conservationTitre: '保留期限',
  conservationLead: '归档的视频在此期限后会移到回收站，30 天后被永久删除。',
  conservationLabel: '归档视频的保留期限',
  conservation6Mois: '6 个月',
  conservation1An: '1 年',
  conservation2Ans: '2 年',
  conservationJamais: '永不',

  // screens/reglages/Reglages.tsx — About
  version: '版本 {version}',
  licenceTexte: '免费开源应用，由 Sargo Digital 依据 Apache 2.0 许可证发布。',
  redemarrerInstaller: '重新启动并安装',
  ouvrirPageProjet: '打开项目页面',
  rechercherMaj: '检查更新',
  licencesTitre: '许可证和源代码',
  licencesLead:
    'Sargo Clip 基于开源软件构建，包括 Electron、FFmpeg（GPL 许可证）和 ONNX Runtime。本应用和 FFmpeg 的源代码均可获取。',
  voirLicences: '查看许可证',
  codeSource: '源代码',
  confidentialiteTitre: '隐私',
  confidentialiteLead:
    '没有账户，也没有使用统计。你的视频、转录文本和设置都保存在此电脑上。仅在下载转录模型（经你同意）和检查更新（可关闭）时才会使用互联网。',

  // settings/useUpdates.ts — update status
  majEtatAucune: '自启动以来尚未检查更新。',
  majEtatRecherche: '正在检查新版本…',
  majEtatAJour: '你使用的是最新版本。',
  majEtatDisponible: '版本 {version} 可用，正在下载…',
  majEtatTelechargement: '正在下载版本 {version}：{percent}%',
  majEtatPrete: '版本 {version} 已就绪。重新启动即可安装。',
  majEtatNonPrisEnCharge: '安装版应用支持自动更新。新版本可从项目页面下载。',
} satisfies Catalog['reglages']
