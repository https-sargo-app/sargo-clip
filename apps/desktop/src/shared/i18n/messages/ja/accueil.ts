import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: '最初のビデオを録画しましょう',
  premiereVideoTexte:
    '画面を見せながら、声で説明しましょう。すべてこのコンピュータ内に保存されます。',
  enregistrerVideo: 'ビデオを録画',
  importerVideo: 'ビデオを読み込む',
  videosImportees: { other: '{count}本のビデオを読み込みました' },
  formatNonPrisEnCharge: '対応していない形式です：{fichiers}',
  dernieresVideos: '最近のビデオ',
  lireVideo: '「{title}」を再生',
  bienDemarrer: 'はじめに',
  etapesFaites: '{fait} / {total}',
  progression: '進捗状況',
  etapeFaite: '（完了）',
  etapeAFaire: '（未完了）',
  etapeInstaller: 'Sargo Clip をインストール',
  etapeInstallerAide: '完了しました。ようこそ！',
  etapeEnregistrer: 'ビデオを録画',
  etapeEnregistrerAide: '1分あれば始められます',
  etapeRanger: 'ビデオをフォルダに整理',
  etapeRangerAide: 'ビデオが見つけやすくなります',
  etapeRevoir: 'ビデオをもう一度見る',
  etapeRevoirAide: '履歴には前回停止した位置が記録されます',
} satisfies Catalog['accueil']
