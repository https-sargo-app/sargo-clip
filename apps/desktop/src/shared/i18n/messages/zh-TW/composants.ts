import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '選取「{title}」',
  actions: '動作',
  actionsPour: '「{title}」的動作',
  partager: '分享…',
  renommer: '重新命名',
  deplacerVers: '移到…',
  dupliquer: '建立複本',
  afficherDansDossier: '在資料夾中顯示',
  desarchiver: '取消封存',
  archiver: '封存',
  supprimer: '刪除',

  // toast.tsx
  annulerToast: '復原',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: '取消',

  // captions.ts
  styleClassique: '經典',
  styleContour: '描邊',
  styleMotAMot: '逐字',
  styleReseaux: '社群',
  styleMinimal: '極簡',
  styleBandeau: '橫條',
  positionHaut: '上方',
  positionMilieu: '中間',
  positionBas: '下方',

  // TranscribePrompt.tsx
  pasDeSousTitres: '還沒有字幕',
  transcriptionLocale: '轉錄會在你的電腦上進行。之後你可以修改每一行，並匯出為 .srt。',
  transcription: '轉錄',
  enAttenteModele: '正在等待模型…',
  enAttente: '正在等待…',
  transcriptionPourcentage: '正在轉錄… {percent}%',
  genererSousTitres: '產生字幕',

  // ModelDialog.tsx
  transcriptionActivee: '已啟用轉錄',
  activerTranscription: '啟用轉錄',
  activerTranscriptionDescription: '字幕會在你的電腦上產生。你的影片絕不會傳送到網路上。',
  continuerArrierePlan: '在背景繼續',
  annulerTelechargement: '取消下載',
  plusTard: '稍後',
  telechargerTaille: '下載（{size}）',
  modeleUneFois: 'Whisper 語音辨識模型（OpenAI，開放原始碼）只需下載一次，之後即可完全離線運作。',
  modeleLangue: '自動偵測語言，字幕可編輯並匯出為 .srt。',
  modeleDuree: '5 分鐘的影片只需幾分鐘即可轉錄完成，實際時間視你的電腦而定。',
  telechargementModele: '正在下載模型',
  telechargementAvancement: '正在下載… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { other: '已封存 {count} 部影片' },
  videosDesarchivees: { other: '已取消封存 {count} 部影片' },
  videosSupprimees: { other: '已刪除 {count} 部影片' },
  videoRenommee: '影片已重新命名',
  videoDupliquee: '已建立影片複本',
  fermer: '關閉',
  enregistrer: '儲存',
  renommerVideo: '重新命名影片',
  titre: '標題',
  deplacerVersDossier: '移到資料夾',
  nbVideosADeplacer: { other: '{count} 部影片' },
  deplaceVers: '已移到「{name}」',
  retireDuDossier: '已從資料夾中移除',
  deplacer: '移動',
  dossier: '資料夾',
  aucunDossier: '沒有資料夾',
  creerDossierDabord: '請先使用「新增資料夾」建立資料夾。',
  supprimerVideo: '要刪除「{title}」嗎？',
  supprimerVideos: { other: '要刪除 {count} 部影片嗎？' },
  supprimerDescription: '影片會在垃圾桶中保留 30 天，之後將被永久刪除。',
  nouveauDossier: '新增資料夾',
  nomDossier: '資料夾名稱',
  creer: '建立',
  dossierCree: '已建立資料夾',
} satisfies Catalog['composants']
