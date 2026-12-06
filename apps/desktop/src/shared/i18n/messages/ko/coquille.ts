import type { Catalog } from '../../types'

export default {
  navigationPrincipale: '기본 탐색',
  accueil: '홈',
  maBibliotheque: '내 라이브러리',
  aRegarderPlusTard: '나중에 볼 동영상',
  historique: '기록',
  reglages: '설정',
  miseAJourPrete: '업데이트 준비됨',
  version: '버전 {version}',
  redemarrer: '다시 시작',
  enregistrerVideo: '동영상 녹화',
  rechercher: '동영상, 폴더, 스크립트 검색',
  aLInstant: '방금',
  erreurAutorisations:
    'Sargo Clip이 화면, 카메라 또는 마이크에 접근할 수 없습니다. 권한을 확인하세요.',
  erreurIntrouvable: '선택한 카메라 또는 마이크를 찾을 수 없습니다. 다른 장치를 선택하세요.',
  erreurOccupe: '카메라 또는 마이크를 다른 앱에서 사용 중입니다.',
  erreurDemarrage: '녹화를 시작하지 못했습니다.',
  erreurInconnue: '오류가 발생했습니다. 잠시 후 다시 시도하세요.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
