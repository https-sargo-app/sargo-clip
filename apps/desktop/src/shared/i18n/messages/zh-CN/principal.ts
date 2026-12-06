import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — 正在录制',
  menuNouvelEnregistrement: '新录制',
  menuCapture: '截图',
  menuBibliotheque: '资料库',
  menuQuitter: '退出 Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: '无法截取屏幕。',
  fenetreSansNom: '窗口',
  choisirZone: '请选择要录制的区域。',
  aucunEcran: '没有可录制的屏幕。',
  choisirFenetre: '请选择要录制的窗口。',
  expediteurInconnu: '未知的发送方。',
  operationInconnue: '未知的操作。',
  erreurInterne: '出现错误。请稍后重试。',
  formatInconnu: '未知的格式。',

  // main/index.ts — file dialogs
  choisirImageFond: '选择背景图像',
  filtreImages: '图像',
  telechargerCapture: '下载截图',
  nomCaptureDefaut: '截图',
  filtreImagePng: 'PNG 图像',
  importerVideo: '导入视频',
  filtreVideos: '视频',
  exporterVideo: '导出视频',
  exporterGif: '导出（动画图像）',
  exporterAudio: '导出（音频）',
  filtreVideo: '视频',
  filtreImageAnimee: '动画图像',
  filtreAudio: '音频',
  choisirDossierPartage: '选择共享文件夹',
  choisirDossierPartageMessage:
    '请选择一个同步文件夹（OneDrive、Google Drive、Dropbox、iCloud…）。',
  nomSousTitresDefaut: '字幕',
  exporterSousTitres: '导出字幕',
  filtreSousTitres: 'SubRip 字幕',

  // main/sources.ts
  ecranIntegre: '内建显示器',
  ecranNumero: '屏幕 {n}',
  sourcePleinEcran: '全屏 · {name}',
  sourceFenetre: '窗口 · {name}',

  // main/library.ts
  videoIntrouvable: '找不到视频。',
  dossierIntrouvable: '找不到文件夹。',
  titreVide: '标题不能为空。',
  chapitresInvalides: '章节无效。',
  tagsInvalides: '标签无效。',
  placerDansCorbeille: '请先将视频移到回收站。',
  copieDe: '{title} 副本',
  nomDossierVide: '请为文件夹命名。',
  nomDossierTropLong: '名称太长（最多 {max} 个字符）。',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: '此截图已不存在。',
  identifiantInvalide: 'ID 无效。',
  texteInvalide: '文本无效。',

  // main/updates.ts
  majServeurInjoignable: '无法连接更新服务器。请检查网络连接。',
  majEchec: '检查更新失败。',

  // main/transcription.ts
  transcriptionAnnulee: '转录已取消。',
  modeleOccupe: '请等待当前转录完成后再删除模型。',
  modeleAbsent: '请先下载转录模型。',
  transcriptionEchouee: '转录失败。',
  telechargementModeleImpossible: '无法下载。请检查你的互联网连接，然后重试。',

  // main/whisper/model.ts
  modeleErreurHttp: '无法下载（错误 {status}）。',
  modeleReponseVide: '无法下载（响应为空）。',
  modeleFichierInattendu: '模型文件异常。',
  modeleInterrompu: '下载已中断。请重试。',
  modeleAltere: '模型文件 {file} 已损坏。请重试。',

  // main/whisper/engine.ts
  moteurArrete: '转录引擎已停止。',
  transcriptionEchoueeDetail: '转录失败：{detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: '此平台无法使用 ffmpeg。',
  ffmpegEchec: 'ffmpeg 失败（代码 {code}）：{detail}',
  miniatureImpossible: '无法生成缩略图：{detail}',
  pasDeSon: '此视频没有声音。',
  extractionSonImpossible: '无法提取声音：{detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: '无法读取视频尺寸。',
  pasDeSousTitres: '此视频还没有字幕。',
  policeIntrouvable: '找不到字幕字体。',
  sousTitresInvalides: '字幕无效。',

  // main/montage.ts
  montageInvalide: '剪辑无效。',
  garderUnClip: '请至少保留一个片段。',
  tropDeClips: '片段过多。',
  clipInvalide: '片段无效。',
  choisirAutreVideo: '请选择其他视频。',
  montageEnCours: '已有剪辑正在进行。',
  montageVide: '剪辑为空。',
  clipIntrouvable: '找不到剪辑中的某个片段。',
  montageEchec: '剪辑失败：{detail}',

  // main/recorder-controller.ts
  conversionEchouee: '视频转换失败。',
  conversionEchoueeDetail: '视频转换失败。{detail}',
  enregistrementInacheve: '录制未正常结束。',
} satisfies Catalog['principal']
