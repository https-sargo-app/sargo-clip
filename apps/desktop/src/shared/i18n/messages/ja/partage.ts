import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'ビデオ',
  formatVerticale: '縦長 9:16',
  formatCarree: '正方形',
  formatGif: 'GIF',
  formatAudio: 'オーディオ',
  cadrageCentre: '中央',
  cadrageGauche: '左',
  cadrageDroite: '右',
  cadrageImageEntiere: '画像全体',

  // ShareDialog.tsx — messages
  preparationEchouee: 'ファイルを準備できませんでした。{message}',
  partageEchoue: '共有できませんでした。',
  copieDansDossier:
    '「{folder}」にコピーしました。ストレージサービスからリンクをコピーしてください。',
  videoCopiee: 'ビデオをコピーしました。メールやチャットに貼り付けられます。',
  gifCopie: 'GIF をコピーしました。メールやチャットに貼り付けられます。',
  audioCopie: 'オーディオファイルをコピーしました。メールやチャットに貼り付けられます。',
  videoExportee: 'ビデオを「{folder}」に書き出しました',
  gifExporte: 'GIF を「{folder}」に書き出しました',
  audioExporte: 'オーディオファイルを「{folder}」に書き出しました',

  // ShareDialog.tsx — dialog
  titre: 'ビデオを共有',
  fermer: '閉じる',
  glisserVers: 'メールやチャットにドラッグ',
  glisserMiniature: 'サムネールをメールやチャットにドラッグしてください。',
  format: 'フォーマット',
  qualite: '画質',
  qualiteOriginale: 'オリジナル',
  qualiteOriginaleTaille: 'オリジナル · {size}',
  qualiteOptimisee: '最適化 · 720p',
  qualiteOptimiseeTaille: '最適化 · 720p · {size}',
  aideOptimisee: '「最適化」：メールやメッセージアプリ向けの軽い 720p 版です。',
  cadrage: 'フレーミング',
  aideVerticaleEntiere: 'ストーリーやショート動画向け：画像全体を、ぼかした背景の上に配置します。',
  aideVerticaleRecadree:
    'ストーリーやショート動画向け：画像を切り取ります。残す部分を選んでください。',
  aideCarreeEntiere: 'フィード向け：画像全体を、ぼかした背景の上に配置します。',
  aideCarreeRecadree: 'フィード向け：画像を切り取ります。残す部分を選んでください。',
  aideGif:
    '{position}（再生位置）から{seconds}秒間の抜粋、音声なし。メールやチケットに貼り付けられます。',
  pasDeSon: 'このビデオには音声がありません。',
  sonSeul: '音声のみ、M4A（AAC）形式。',
  sousTitresIncrustes: '字幕を焼き込む',
  sousTitresIncrustesAide: '字幕画面で設定したスタイルで、常に表示されます。',
  mention: '共有するファイルに「{credit}」の表記が追加されます。',
  preparationVideo: 'ビデオを準備中',
  preparationGif: 'GIF を準備中',
  preparationAudio: 'オーディオを準備中',
  preparationVideoPourcentage: 'ビデオを準備中… {percent}%',
  preparationGifPourcentage: 'GIF を準備中… {percent}%',
  preparationAudioPourcentage: 'オーディオを準備中… {percent}%',
  tropLourde:
    'ほとんどのメールには大きすぎます（上限は約25 MB）。「最適化」を選ぶか、共有フォルダを使ってください。',
  depasseLimite:
    'ファイルが25 MBを超えています。リンクを取得するには共有フォルダを使ってください。',

  // ShareDialog.tsx — actions
  copierVideo: 'ビデオをコピー',
  copierGif: 'GIF をコピー',
  copierAudio: 'オーディオをコピー',
  copierVideoAide: 'メールやメッセージアプリに貼り付けられます',
  copierGifAide: 'メールやメッセージアプリに貼り付けられます',
  copierAudioAide: 'メールやメッセージアプリに貼り付けられます',
  partager: '共有…',
  partagerAide: 'AirDrop、メール、メッセージ、その他のアプリ',
  afficherDansDossier: 'フォルダに表示',
  afficherDansDossierAide: 'ファイルマネージャから添付やドラッグができます',
  exporter: '書き出す…',
  exporterAide: '好きな場所にコピーを保存',
  envoyerDossierPartage: '共有フォルダに送る',
  envoyerDossierPartageAide: '{folder} · その後、サービスでリンクをコピー',
  choisirDossierPartage: '共有フォルダを選択…',
  choisirDossierPartageAide:
    'リンクを取得するための同期フォルダ（OneDrive、Google Drive、Dropbox、iCloud）',
  changerDossier: 'フォルダを変更',
} satisfies Catalog['partage']
