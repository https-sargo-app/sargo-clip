import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'キャンセル',
  termine: '完了',
  fermer: '閉じる',
  camera: 'カメラ',
  apercuCamera: 'カメラのプレビュー',
  niveauMicro: 'マイクの音量',
  notesOrateur: '発表者ノート',
  couleurLibre: 'カスタムカラー',
  aucuneCamera: 'カメラが見つかりません',
  pourcentage: '{value}%',
  secondes: '{seconds}秒',

  // Blur.tsx
  flouTitre: 'ぼかす範囲',
  flouChoisirZones: 'ぼかす範囲を選択',
  zoneFloutee: 'ぼかした範囲',
  retirerZoneFloutee: 'ぼかした範囲 {number} を削除',
  flouMaximum: { other: '最大{count}か所' },
  flouConsigne: 'ドラッグしてぼかす範囲を選択',
  toutEffacer: 'すべて消去',

  // Bubble.tsx
  bulleTitre: 'カメラバブル',
  afficherCamera: 'カメラを表示',
  tailleEtFormeBulle: 'バブルのサイズと形',
  tailleBulle: 'バブルのサイズ',
  reglagesCamera: 'カメラの設定',
  fermerPanneauCamera: 'カメラパネルを閉じる',
  forme: '形',
  filtre: 'フィルタ',
  arrierePlan: '背景',
  aucunArrierePlan: '背景なし',
  flouLeger: '弱いぼかし',
  flouFort: '強いぼかし',
  fondGrisClair: 'ライトグレイの背景',
  fondGris: 'グレイの背景',
  fondNoir: '黒の背景',
  imageArrierePlan: '背景画像…',
  preparationDetourage: '切り抜きを準備中…',
  arrierePlansIndisponibles:
    'このコンピュータでは背景を使用できません（グラフィックアクセラレーションが必要です）。',
  effetMiroir: '左右反転',

  // CameraStage.tsx
  cameraSeule: 'カメラのみ',
  imageCamera: 'カメラの映像',
  quitterPleinEcran: '全画面表示を終了',
  pleinEcran: '全画面表示',

  // Controls.tsx
  controlesEnregistrement: '録画コントロール',
  arreterEtTerminer: '停止して終了',
  reprendre: '再開',
  pause: '一時停止',
  revenirEtRogner: '巻き戻してトリミング',
  dureeEnregistree: '録画時間',
  microMuetDetail:
    '音声が入力されていません。マイクがミュートになっていないか、接続が外れていないか確認してください。',
  microMuet: 'マイクがミュート？',
  ajouterRepere: 'マーカーを追加',
  ajouterRepereRaccourci: 'マーカーを追加（{keys}）',
  repereAjoute: 'マーカー {number} を追加しました',
  dessinerEcran: '画面に描画',
  recommencer: 'やり直す',
  annulerEtSupprimer: 'キャンセルして削除',

  // Draw.tsx
  dessinEcran: '画面に描画',
  outilsDessin: '描画ツール',

  // Notes.tsx
  notes: 'ノート',
  terminer: '完了',
  modifier: '編集',
  fermerNotes: 'ノートを閉じる',
  texteNotes: 'ノートのテキスト',
  notesExemple: '# イントロダクション\nここにノートを書きます。# で始まる行は見出しになります。',
  aucuneNote: 'ノートはありません。「編集」を選んで書き込みます。',
  pauseDefilement: 'スクロールを一時停止',
  lancerDefilement: 'スクロールを開始',
  vitesse: '速度',
  vitesseDefilement: 'スクロール速度',

  // Ready.tsx
  videoPrete: 'ビデオの準備ができました',
  enregistreeLocalement: 'このコンピュータに MP4 形式で保存しました。',
  afficherDansDossier: 'フォルダに表示',
  ouvrirVideo: 'ビデオを開く',
  partager: '共有',
  refaireEnregistrement: 'もう一度録画',
  finalisation: 'ビデオを仕上げ中…',
  conversionLocale: 'このコンピュータで MP4 に変換しています。',
  conversionVideo: 'ビデオを変換中',

  // RecordZone.tsx
  choisirZone: '録画する範囲を選択',
  zoneConsigne: 'ドラッグして録画する範囲を選択',

  // Studio.tsx
  fondStudio: 'スタジオの背景',
  choisirFenetre: '録画するウィンドウを選択',
  choisirFenetreNommee: '「{name}」を選択',
  enregistrerFenetreNommee: 'ウィンドウ「{name}」を録画',
  fenetresOuvertes: '開いているウィンドウ',
  rechercheFenetres: 'ウィンドウを検索中…',
  fenetreConsigne: 'ウィンドウにポインタを重ねて、クリックすると録画します',
  fenetreChoisie: '選択したウィンドウ',

  // Trim.tsx
  secondesRognees: '{seconds}秒をトリミングしました',
  retablir: '元に戻す',
  reprendreEnregistrement: '録画を再開',
  rognerFin: '録画の末尾をトリミング',
  dureeARogner: 'トリミングする長さ',
  quitter: '終了',
  rognerResume: 'トリミング予定 · 録画終了までは元に戻せます',
  rogner: 'トリミング',
} satisfies Catalog['enregistreur']
