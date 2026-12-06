import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'メインナビゲーション',
  accueil: 'ホーム',
  maBibliotheque: 'マイライブラリ',
  aRegarderPlusTard: '後で見る',
  historique: '履歴',
  reglages: '設定',
  miseAJourPrete: 'アップデートの準備完了',
  version: 'バージョン {version}',
  redemarrer: '再起動',
  enregistrerVideo: 'ビデオを録画',
  rechercher: 'ビデオ、フォルダ、文字起こしを検索',
  aLInstant: 'たった今',
  erreurAutorisations:
    'Sargo Clip が画面、カメラ、またはマイクにアクセスできません。アクセス許可を確認してください。',
  erreurIntrouvable: '選択したカメラまたはマイクが見つかりません。別のデバイスを選択してください。',
  erreurOccupe: 'カメラまたはマイクはほかのアプリで使用中です。',
  erreurDemarrage: '録画を開始できませんでした。',
  erreurInconnue: 'エラーが発生しました。しばらくしてからもう一度お試しください。',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
