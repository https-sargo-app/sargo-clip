import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: '첫 동영상을 녹화하세요',
  premiereVideoTexte:
    '화면을 보여 주며 소리 내어 설명하세요. 모든 데이터는 이 컴퓨터에만 저장됩니다.',
  enregistrerVideo: '동영상 녹화',
  importerVideo: '동영상 가져오기',
  videosImportees: { other: '동영상 {count}개를 가져왔습니다' },
  formatNonPrisEnCharge: '지원하지 않는 형식: {fichiers}',
  dernieresVideos: '최근 동영상',
  lireVideo: '‘{title}’ 재생',
  bienDemarrer: '시작하기',
  etapesFaites: '{fait} / {total}',
  progression: '진행 상황',
  etapeFaite: '(완료)',
  etapeAFaire: '(할 일)',
  etapeInstaller: 'Sargo Clip 설치',
  etapeInstallerAide: '완료했습니다. 환영합니다!',
  etapeEnregistrer: '동영상 녹화',
  etapeEnregistrerAide: '1분이면 시작할 수 있습니다',
  etapeRanger: '동영상을 폴더에 정리',
  etapeRangerAide: '동영상을 쉽게 찾을 수 있습니다',
  etapeRevoir: '동영상 다시 보기',
  etapeRevoirAide: '기록에 마지막으로 멈춘 위치가 저장됩니다',
} satisfies Catalog['accueil']
