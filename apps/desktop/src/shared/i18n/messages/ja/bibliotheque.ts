import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'マイライブラリ',
  nouveauDossier: '新規フォルダ',
  nouvelleVideo: '新規ビデオ',
  contenus: 'コンテンツ',
  videos: 'ビデオ',
  archives: 'アーカイブ',
  capturesEcran: 'スクリーンショット',
  corbeille: 'ゴミ箱',
  nbVideos: { other: '{count}本のビデオ' },
  videosImportees: { other: '{count}本のビデオを読み込みました' },
  formatNonPrisEnCharge: '対応していない形式です：{fichiers}',
  dossiers: 'フォルダ',
  filtrerParTag: 'タグで絞り込む',
  toutesMesVideos: 'すべてのビデオ',
  videArchivesTitre: 'アーカイブしたビデオはありません',
  videArchivesTexte:
    'アーカイブしたビデオはリンクから引き続き開けます。ライブラリはすっきりしたままです。',
  videFiltreTitre: 'ビデオが見つかりません',
  videFiltreTexte: '別のフィルタまたは検索語をお試しください。',
  videTitre: 'まだビデオはありません',
  videTexte:
    '録画が終わるとここに表示されます。このページにビデオファイルをドラッグすることもできます。',
  actionsGroupees: '一括操作',
  selectionnees: { other: '{count}件を選択中' },
  deplacer: '移動',
  archiver: 'アーカイブ',
  supprimer: '削除',
  annulerSelection: '選択を解除',
} satisfies Catalog['bibliotheque']
