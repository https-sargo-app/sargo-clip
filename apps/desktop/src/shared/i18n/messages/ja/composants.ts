import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '「{title}」を選択',
  actions: '操作',
  actionsPour: '「{title}」の操作',
  partager: '共有…',
  renommer: '名前を変更',
  deplacerVers: '移動…',
  dupliquer: '複製',
  afficherDansDossier: 'フォルダに表示',
  desarchiver: 'アーカイブを解除',
  archiver: 'アーカイブ',
  supprimer: '削除',

  // toast.tsx
  annulerToast: '取り消す',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'キャンセル',

  // captions.ts
  styleClassique: 'クラシック',
  styleContour: '縁取り',
  styleMotAMot: '単語ごと',
  styleReseaux: 'SNS',
  styleMinimal: 'ミニマル',
  styleBandeau: '帯',
  positionHaut: '上',
  positionMilieu: '中央',
  positionBas: '下',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'まだ字幕はありません',
  transcriptionLocale:
    '文字起こしはこのコンピュータ上で行われます。その後、各行を修正して .srt で書き出せます。',
  transcription: '文字起こし',
  enAttenteModele: 'モデルを待機中…',
  enAttente: '待機中…',
  transcriptionPourcentage: '文字起こし中… {percent}%',
  genererSousTitres: '字幕を生成',

  // ModelDialog.tsx
  transcriptionActivee: '文字起こしを有効にしました',
  activerTranscription: '文字起こしを有効にする',
  activerTranscriptionDescription:
    '字幕はこのコンピュータ上で作成されます。ビデオがオンラインに送信されることはありません。',
  continuerArrierePlan: 'バックグラウンドで続行',
  annulerTelechargement: 'ダウンロードをキャンセル',
  plusTard: '後で',
  telechargerTaille: 'ダウンロード（{size}）',
  modeleUneFois:
    '音声認識モデル Whisper（OpenAI、オープンソース）のダウンロードは一度だけです。その後はすべてオフラインで動作します。',
  modeleLangue: '言語は自動で検出されます。字幕は編集でき、.srt で書き出せます。',
  modeleDuree: '5分のビデオは、コンピュータの性能に応じて数分で文字起こしされます。',
  telechargementModele: 'モデルをダウンロード中',
  telechargementAvancement: 'ダウンロード中… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { other: '{count}本のビデオをアーカイブしました' },
  videosDesarchivees: { other: '{count}本のビデオのアーカイブを解除しました' },
  videosSupprimees: { other: '{count}本のビデオを削除しました' },
  videoRenommee: 'ビデオの名前を変更しました',
  videoDupliquee: 'ビデオを複製しました',
  fermer: '閉じる',
  enregistrer: '保存',
  renommerVideo: 'ビデオの名前を変更',
  titre: 'タイトル',
  deplacerVersDossier: 'フォルダに移動',
  nbVideosADeplacer: { other: 'ビデオ{count}本' },
  deplaceVers: '「{name}」に移動しました',
  retireDuDossier: 'フォルダから取り除きました',
  deplacer: '移動',
  dossier: 'フォルダ',
  aucunDossier: 'フォルダなし',
  creerDossierDabord: '先に「新規フォルダ」でフォルダを作成してください。',
  supprimerVideo: '「{title}」を削除しますか？',
  supprimerVideos: { other: '{count}本のビデオを削除しますか？' },
  supprimerDescription: 'ビデオはゴミ箱に30日間保持された後、完全に削除されます。',
  nouveauDossier: '新規フォルダ',
  nomDossier: 'フォルダ名',
  creer: '作成',
  dossierCree: 'フォルダを作成しました',
} satisfies Catalog['composants']
