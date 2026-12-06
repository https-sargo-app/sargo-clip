import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — 録画中',
  menuNouvelEnregistrement: '新規録画',
  menuCapture: 'スクリーンショット',
  menuBibliotheque: 'ライブラリ',
  menuQuitter: 'Sargo Clip を終了',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: '画面をキャプチャできません。',
  fenetreSansNom: 'ウィンドウ',
  choisirZone: '録画する範囲を選択してください。',
  aucunEcran: '録画できる画面がありません。',
  choisirFenetre: '録画するウィンドウを選択してください。',
  expediteurInconnu: '不明な送信元です。',
  operationInconnue: '不明な操作です。',
  erreurInterne: 'エラーが発生しました。しばらくしてからもう一度お試しください。',
  formatInconnu: '不明な形式です。',

  // main/index.ts — file dialogs
  choisirImageFond: '背景画像を選択',
  filtreImages: '画像',
  telechargerCapture: 'スクリーンショットをダウンロード',
  nomCaptureDefaut: 'スクリーンショット',
  filtreImagePng: 'PNG 画像',
  importerVideo: 'ビデオを読み込む',
  filtreVideos: 'ビデオ',
  exporterVideo: 'ビデオを書き出す',
  exporterGif: '書き出す（アニメーション画像）',
  exporterAudio: '書き出す（オーディオ）',
  filtreVideo: 'ビデオ',
  filtreImageAnimee: 'アニメーション画像',
  filtreAudio: 'オーディオ',
  choisirDossierPartage: '共有フォルダを選択',
  choisirDossierPartageMessage:
    '同期フォルダ（OneDrive、Google Drive、Dropbox、iCloud…）を選択してください。',
  nomSousTitresDefaut: '字幕',
  exporterSousTitres: '字幕を書き出す',
  filtreSousTitres: 'SubRip 字幕',

  // main/sources.ts
  ecranIntegre: '内蔵ディスプレイ',
  ecranNumero: '画面 {n}',
  sourcePleinEcran: '全画面 · {name}',
  sourceFenetre: 'ウィンドウ · {name}',

  // main/library.ts
  videoIntrouvable: 'ビデオが見つかりません。',
  dossierIntrouvable: 'フォルダが見つかりません。',
  titreVide: 'タイトルを入力してください。',
  chapitresInvalides: 'チャプターが無効です。',
  tagsInvalides: 'タグが無効です。',
  placerDansCorbeille: '先にビデオをゴミ箱に入れてください。',
  copieDe: '{title} のコピー',
  nomDossierVide: 'フォルダ名を入力してください。',
  nomDossierTropLong: '名前が長すぎます（{max}文字以内）。',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'このスクリーンショットはもう存在しません。',
  identifiantInvalide: 'ID が無効です。',
  texteInvalide: 'テキストが無効です。',

  // main/updates.ts
  majServeurInjoignable: 'アップデートサーバーに接続できません。接続を確認してください。',
  majEchec: 'アップデートを確認できませんでした。',

  // main/transcription.ts
  transcriptionAnnulee: '文字起こしをキャンセルしました。',
  modeleOccupe: '実行中の文字起こしが終わってから、モデルを削除してください。',
  modeleAbsent: '先に文字起こしモデルをダウンロードしてください。',
  transcriptionEchouee: '文字起こしに失敗しました。',
  telechargementModeleImpossible:
    'ダウンロードできません。インターネット接続を確認して、もう一度お試しください。',

  // main/whisper/model.ts
  modeleErreurHttp: 'ダウンロードできません（エラー {status}）。',
  modeleReponseVide: 'ダウンロードできません（空の応答）。',
  modeleFichierInattendu: 'モデルのファイルが想定外です。',
  modeleInterrompu: 'ダウンロードが中断されました。もう一度お試しください。',
  modeleAltere: 'モデルのファイル {file} が破損しています。もう一度お試しください。',

  // main/whisper/engine.ts
  moteurArrete: '文字起こしエンジンが停止しました。',
  transcriptionEchoueeDetail: '文字起こしに失敗しました：{detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'このプラットフォームでは ffmpeg を使用できません。',
  ffmpegEchec: 'ffmpeg が失敗しました（コード {code}）：{detail}',
  miniatureImpossible: 'サムネールを作成できません：{detail}',
  pasDeSon: 'このビデオには音声がありません。',
  extractionSonImpossible: '音声を抽出できません：{detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'ビデオのサイズを読み取れません。',
  pasDeSousTitres: 'このビデオにはまだ字幕がありません。',
  policeIntrouvable: '字幕のフォントが見つかりません。',
  sousTitresInvalides: '字幕が無効です。',

  // main/montage.ts
  montageInvalide: '編集内容が無効です。',
  garderUnClip: 'クリップを1つ以上残してください。',
  tropDeClips: 'クリップが多すぎます。',
  clipInvalide: 'クリップが無効です。',
  choisirAutreVideo: '別のビデオを選択してください。',
  montageEnCours: 'すでに編集を処理中です。',
  montageVide: '編集内容が空です。',
  clipIntrouvable: '編集内のクリップが見つかりません。',
  montageEchec: '編集に失敗しました：{detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'ビデオを変換できませんでした。',
  conversionEchoueeDetail: 'ビデオを変換できませんでした。{detail}',
  enregistrementInacheve: '録画が正しく終了しませんでした。',
} satisfies Catalog['principal']
