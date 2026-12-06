import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: 'スクリーンショット{count}枚' },
  nbAnnotations: { other: '注釈{count}件' },
  captureSupprimee: 'スクリーンショットをゴミ箱に移動しました',
  aucuneCapture: 'スクリーンショットはありません',
  aucuneCaptureTexte: '画面の一部を撮影して注釈を付け、ワンクリックで画像を共有できます。',
  prendreCapture: 'スクリーンショットを撮る',
  ouRaccourci: 'または {keys}',
  supprimerCapture: '「{title}」を削除',
  supprimerCaptureTitre: 'このスクリーンショットを削除しますか？',
  supprimerCaptureTexte: '画像は注釈と一緒に、コンピュータのゴミ箱に移動されます。',
  annuler: 'キャンセル',
  supprimer: '削除',

  // screens/capture/Zone.tsx
  choisirZone: '撮影する範囲を選択',
  glisserZone: 'ドラッグして範囲を選択',
  toutEcran: '画面全体',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'スクリーンショットに戻る',
  imageCopiee: '画像をクリップボードにコピーしました',
  imageTelechargee: '画像をダウンロードしました',
  telechargementEchoue: 'ダウンロードできませんでした。',
  echapRevenir: 'Esc キーでエディタに戻る',
  quitter: '終了',
  retourBibliotheque: 'ライブラリに戻る',
  enregistrementEnCours: '保存中…',
  enregistree: '保存済み',
  afficherDossier: 'フォルダに表示',
  telechargerPng: '.png をダウンロード',
  copierImage: '画像をコピー',
  outilsAnnotation: '注釈ツール',
  couleur: '色：{name}',
  annotations: '注釈',
  aucuneAnnotation: '左のツールを選んで、画像に描き込みます。ぼかしで機密情報を隠せます。',
  supprimerAnnotation: '注釈「{title}」を削除',
  transformerVideo: 'ビデオにする',
  transformerVideoTexte:
    'このスクリーンショットを声で説明しましょう。Sargo Clip が画像を全画面表示し、録画を開始する準備をします。',
  commenterVideo: 'ビデオで解説',
  nouvelleCapture: '新規スクリーンショット',
  texteAnnotation: '注釈のテキスト',
  votreTexte: 'テキストを入力',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: '読み込めません',
  canevasIndisponible: 'キャンバスを使用できません',
  exportImpossible: '書き出せません',
  bandeauInvitation: 'あなたも無料でダウンロード：{url}',

  // capture/engine.ts
  enregistrementNonDemarre: '録画を開始できませんでした。',
  enregistrementInterrompu: '録画が中断されました。',
} satisfies Catalog['capture']
