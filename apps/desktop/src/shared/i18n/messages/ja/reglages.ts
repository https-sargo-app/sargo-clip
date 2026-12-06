import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: '設定',
  ongletGeneral: '一般',
  ongletEnregistrement: '録画',
  ongletSousTitres: '字幕',
  ongletDonnees: 'データ',
  ongletAPropos: '情報',
  enregistrer: '保存',
  annuler: 'キャンセル',
  supprimer: '削除',
  modificationsEnregistrees: '変更を保存しました',

  // screens/reglages/Reglages.tsx — General › Language
  langue: '言語',
  langueOrdinateur: 'コンピュータの言語',
  langueRedemarrage: '新しい言語は Sargo Clip の再起動後に適用されます。',
  redemarrerMaintenant: '今すぐ再起動',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: '共有フォルダ',
  partageLead:
    '「共有フォルダに送る」でビデオをコピーする同期フォルダ（OneDrive、Google Drive、Dropbox、iCloud…）です。',
  aucunDossier: 'フォルダが選択されていません。',
  changerDossier: 'フォルダを変更…',
  choisirDossier: 'フォルダを選択…',
  retirer: '取り除く',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'アップデート',
  majLead: '新しいバージョンはプロジェクトの GitHub ページで公開されます。',
  majAuDemarrage: '起動時に確認',
  majAuDemarrageAide: '最新バージョンの番号を確認するだけで、データは一切送信されません。',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: '録画',
  recLead: '新しい録画のたびに適用される設定です。',
  qualiteVideo: '画質',
  qualiteAuto: '自動',
  qualiteAide: '自動：画面の解像度（最大 1440p）。4K ではファイルサイズが大きくなります。',
  compteARebours: 'カウントダウン',
  compteAReboursAide: '開始前に3秒',
  inverserCamera: 'カメラを反転',
  inverserCameraAide: 'バブルを左右反転',
  sonOrdinateur: 'コンピュータの音声',
  sonOrdinateurAide: 'マイクと一緒に録音（ビデオ、音楽、通知）',
  surlignerClics: 'クリックを強調表示',
  surlignerClicsAideMac:
    '画面モードまたは範囲モード。macOS が「入力監視」へのアクセス許可を求めます。',
  surlignerClicsAide: '画面モードまたは範囲モード：クリックのたびに赤い円を表示',
  zoomClics: 'クリック位置にズーム',
  zoomClicsAide: '画面モードまたは範囲モード：編集時にズームを提案',
  masquerIcones: 'デスクトップのアイコンを隠す',
  masquerIconesAide: '録画中のみ。停止すると元に戻ります',
  raccourcisTitre: 'キーボードショートカット',
  raccourciDemarrer: '開始 / 停止',
  raccourciRepere: 'マーカーを追加（録画中）',
  raccourciCapture: 'スクリーンショット',
  raccourciRechercher: '検索',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: '字幕',
  sousTitresLead: 'このコンピュータ上で文字起こしします。音声は送信されません。',
  genererAuto: '自動で生成',
  genererAutoAide: 'モデルのインストール後、録画が終わるとすぐに生成',
  langueParlee: '話す言語',
  detecter: '自動検出',
  langueFr: 'フランス語',
  langueEn: '英語',
  langueEs: 'スペイン語',
  langueDe: 'ドイツ語',
  langueIt: 'イタリア語',
  languePt: 'ポルトガル語',
  langueNl: 'オランダ語',
  langueAr: 'アラビア語',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: '文字起こしモデルを削除しました',
  modeleTitre: '文字起こしモデル',
  modeleLead: 'Whisper。一度ダウンロードすれば、オフラインで使用できます。',
  modeleTelechargement: 'ダウンロード中：{received} / {total}',
  modeleProgression: 'モデルをダウンロード中',
  annulerTelechargement: 'ダウンロードをキャンセル',
  modeleInstalle: 'インストール済み · {size}',
  supprimerModele: 'モデルを削除…',
  modeleNonInstalle: '未インストール · ダウンロードサイズ {size}',
  telechargerModele: 'モデルをダウンロード',
  supprimerModeleTitre: '文字起こしモデルを削除しますか？',
  supprimerModeleTexte:
    '作成済みの字幕はそのまま残ります。新しいビデオを文字起こしするには、モデル（{size}）を再度ダウンロードする必要があります。',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'ストレージ',
  stockageLead: 'ビデオはこのコンピュータ内に保存されます。',
  stockageUtilise: { other: '{size} 使用中 · ビデオ{count}本' },
  ouvrirDossier: 'フォルダを開く',
  conservationTitre: '保持期間',
  conservationLead:
    'アーカイブしたビデオは、この期間が過ぎるとゴミ箱に移動し、その30日後に完全に削除されます。',
  conservationLabel: 'アーカイブしたビデオの保持期間',
  conservation6Mois: '6か月',
  conservation1An: '1年',
  conservation2Ans: '2年',
  conservationJamais: 'なし',

  // screens/reglages/Reglages.tsx — About
  version: 'バージョン {version}',
  licenceTexte:
    'Sargo Digital が Apache 2.0 ライセンスで公開している、無料のオープンソースアプリです。',
  redemarrerInstaller: '再起動してインストール',
  ouvrirPageProjet: 'プロジェクトのページを開く',
  rechercherMaj: 'アップデートを確認',
  licencesTitre: 'ライセンスとソースコード',
  licencesLead:
    'Sargo Clip は、Electron、FFmpeg（GPL ライセンス）、ONNX Runtime などのオープンソースソフトウェアを使用しています。アプリと FFmpeg のソースコードを入手できます。',
  voirLicences: 'ライセンスを表示',
  codeSource: 'ソースコード',
  confidentialiteTitre: 'プライバシー',
  confidentialiteLead:
    'アカウントも利用統計もありません。ビデオ、文字起こし、設定はすべてこのコンピュータ内に保存されます。インターネットは、文字起こしモデルのダウンロード（同意した場合）とアップデートの確認（オフにできます）にのみ使用されます。',

  // settings/useUpdates.ts — update status
  majEtatAucune: '起動後、アップデートはまだ確認していません。',
  majEtatRecherche: '新しいバージョンを確認中…',
  majEtatAJour: '最新バージョンを使用しています。',
  majEtatDisponible: 'バージョン {version} が利用可能です。ダウンロード中…',
  majEtatTelechargement: 'バージョン {version} をダウンロード中：{percent}%',
  majEtatPrete: 'バージョン {version} の準備ができました。再起動してインストールしてください。',
  majEtatNonPrisEnCharge:
    '自動アップデートは、インストールしたアプリで利用できます。新しいバージョンはプロジェクトのページからダウンロードしてください。',
} satisfies Catalog['reglages']
