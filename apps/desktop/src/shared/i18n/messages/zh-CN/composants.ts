import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '选择“{title}”',
  actions: '操作',
  actionsPour: '“{title}”的操作',
  partager: '共享…',
  renommer: '重命名',
  deplacerVers: '移动到…',
  dupliquer: '创建副本',
  afficherDansDossier: '在文件夹中显示',
  desarchiver: '取消归档',
  archiver: '归档',
  supprimer: '删除',

  // toast.tsx
  annulerToast: '撤销',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: '取消',

  // captions.ts
  styleClassique: '经典',
  styleContour: '描边',
  styleMotAMot: '逐词',
  styleReseaux: '社交',
  styleMinimal: '极简',
  styleBandeau: '横条',
  positionHaut: '顶部',
  positionMilieu: '中间',
  positionBas: '底部',

  // TranscribePrompt.tsx
  pasDeSousTitres: '还没有字幕',
  transcriptionLocale: '转录在你的电脑上完成。之后你可以修改每一行，并导出为 .srt。',
  transcription: '转录',
  enAttenteModele: '正在等待模型…',
  enAttente: '正在等待…',
  transcriptionPourcentage: '正在转录… {percent}%',
  genererSousTitres: '生成字幕',

  // ModelDialog.tsx
  transcriptionActivee: '转录已启用',
  activerTranscription: '启用转录',
  activerTranscriptionDescription: '字幕在你的电脑上生成。你的视频绝不会上传到网上。',
  continuerArrierePlan: '在后台继续',
  annulerTelechargement: '取消下载',
  plusTard: '以后',
  telechargerTaille: '下载（{size}）',
  modeleUneFois: 'Whisper 语音识别模型（OpenAI，开源）只需下载一次，之后一切都可离线运行。',
  modeleLangue: '自动检测语言，字幕可编辑并导出为 .srt。',
  modeleDuree: '5 分钟的视频只需几分钟即可转录完成，具体取决于你的电脑。',
  telechargementModele: '正在下载模型',
  telechargementAvancement: '正在下载… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { other: '已归档 {count} 个视频' },
  videosDesarchivees: { other: '已取消归档 {count} 个视频' },
  videosSupprimees: { other: '已删除 {count} 个视频' },
  videoRenommee: '视频已重命名',
  videoDupliquee: '已创建视频副本',
  fermer: '关闭',
  enregistrer: '保存',
  renommerVideo: '重命名视频',
  titre: '标题',
  deplacerVersDossier: '移动到文件夹',
  nbVideosADeplacer: { other: '{count} 个视频' },
  deplaceVers: '已移到“{name}”',
  retireDuDossier: '已从文件夹中移除',
  deplacer: '移动',
  dossier: '文件夹',
  aucunDossier: '无文件夹',
  creerDossierDabord: '请先使用“新建文件夹”创建一个文件夹。',
  supprimerVideo: '要删除“{title}”吗？',
  supprimerVideos: { other: '要删除 {count} 个视频吗？' },
  supprimerDescription: '视频会在回收站中保留 30 天，之后将被永久删除。',
  nouveauDossier: '新建文件夹',
  nomDossier: '文件夹名称',
  creer: '创建',
  dossierCree: '文件夹已创建',
} satisfies Catalog['composants']
