import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'タイトル',
  trouveTag: 'タグ',
  trouveChapitre: 'チャプター',
  trouveTranscription: '文字起こし',

  // SearchDialog.tsx — dialog
  rechercher: '検索',
  placeholder: 'ビデオ、フォルダ、文字起こしを検索',
  effacer: '消去',
  fermer: '閉じる',
  filtreTout: 'すべて',
  filtreVideos: 'ビデオ',
  filtreDossiers: 'フォルダ',
  resultats: '結果',
  videos: 'ビデオ',
  recentes: '最近',
  dossiers: 'フォルダ',
  dossierNbVideos: { other: 'フォルダ · ビデオ{count}本' },
  aucunResultat: '「{query}」に一致する結果はありません',
  aucunResultatAide: 'タイトル、フォルダ、チャプター、#タグ、ビデオ内で話された内容を検索します。',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: '移動',
  ouvrir: '開く',
  lireAuMoment: '該当箇所から再生',
  fermerRaccourci: '閉じる',
} satisfies Catalog['recherche']
