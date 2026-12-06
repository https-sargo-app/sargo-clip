import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: '제목',
  trouveTag: '태그',
  trouveChapitre: '챕터',
  trouveTranscription: '스크립트',

  // SearchDialog.tsx — dialog
  rechercher: '검색',
  placeholder: '동영상, 폴더, 스크립트 검색',
  effacer: '지우기',
  fermer: '닫기',
  filtreTout: '전체',
  filtreVideos: '동영상',
  filtreDossiers: '폴더',
  resultats: '결과',
  videos: '동영상',
  recentes: '최근 항목',
  dossiers: '폴더',
  dossierNbVideos: { other: '폴더 · 동영상 {count}개' },
  aucunResultat: '‘{query}’에 대한 결과 없음',
  aucunResultatAide: '제목, 폴더, 챕터, #태그, 동영상에서 말한 내용을 검색합니다.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: '이동',
  ouvrir: '열기',
  lireAuMoment: '찾은 위치에서 재생',
  fermerRaccourci: '닫기',
} satisfies Catalog['recherche']
