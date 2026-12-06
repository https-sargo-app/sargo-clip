import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '{count} 张截图' },
  nbAnnotations: { other: '{count} 个标注' },
  captureSupprimee: '截图已移到回收站',
  aucuneCapture: '没有截图',
  aucuneCaptureTexte: '截取屏幕的一个区域，添加标注，一键分享图像。',
  prendreCapture: '截图',
  ouRaccourci: '或按 {keys}',
  supprimerCapture: '删除“{title}”',
  supprimerCaptureTitre: '要删除此截图吗？',
  supprimerCaptureTexte: '图像及其标注将被移到电脑的回收站。',
  annuler: '取消',
  supprimer: '删除',

  // screens/capture/Zone.tsx
  choisirZone: '选择要截取的区域',
  glisserZone: '拖动以选择区域',
  toutEcran: '整个屏幕',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: '返回截图',
  imageCopiee: '图像已复制到剪贴板',
  imageTelechargee: '图像已下载',
  telechargementEchoue: '下载失败。',
  echapRevenir: '按 Esc 返回编辑器',
  quitter: '退出',
  retourBibliotheque: '返回资料库',
  enregistrementEnCours: '正在保存…',
  enregistree: '已保存',
  afficherDossier: '在文件夹中显示',
  telechargerPng: '下载 .png',
  copierImage: '复制图像',
  outilsAnnotation: '标注工具',
  couleur: '颜色：{name}',
  annotations: '标注',
  aucuneAnnotation: '在左侧选择一个工具，然后在图像上绘制。模糊可以遮住敏感信息。',
  supprimerAnnotation: '删除标注“{title}”',
  transformerVideo: '转为视频',
  transformerVideoTexte: '口头讲解这张截图：Sargo Clip 会全屏显示图像并打开录制器。',
  commenterVideo: '用视频讲解',
  nouvelleCapture: '新建截图',
  texteAnnotation: '标注文本',
  votreTexte: '输入文本',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: '无法读取',
  canevasIndisponible: '画布不可用',
  exportImpossible: '无法导出',
  bandeauInvitation: '免费下载你自己的：{url}',

  // capture/engine.ts
  enregistrementNonDemarre: '无法开始录制。',
  enregistrementInterrompu: '录制已中断。',
} satisfies Catalog['capture']
