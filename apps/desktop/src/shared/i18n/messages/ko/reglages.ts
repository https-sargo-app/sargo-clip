import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: '설정',
  ongletGeneral: '일반',
  ongletEnregistrement: '녹화',
  ongletSousTitres: '자막',
  ongletDonnees: '데이터',
  ongletAPropos: '정보',
  enregistrer: '저장',
  annuler: '취소',
  supprimer: '삭제',
  modificationsEnregistrees: '변경 사항을 저장했습니다',

  // screens/reglages/Reglages.tsx — General › Language
  langue: '언어',
  langueOrdinateur: '컴퓨터 언어',
  langueRedemarrage: '새 언어는 Sargo Clip을 다시 시작하면 적용됩니다.',
  redemarrerMaintenant: '지금 다시 시작',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: '공유 폴더',
  partageLead:
    '‘내 공유 폴더로 보내기’를 사용할 때 동영상이 복사되는 동기화 폴더(OneDrive, Google Drive, Dropbox, iCloud…)입니다.',
  aucunDossier: '선택한 폴더가 없습니다.',
  changerDossier: '폴더 변경…',
  choisirDossier: '폴더 선택…',
  retirer: '제거',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: '업데이트',
  majLead: '새 버전은 프로젝트의 GitHub 페이지에 게시됩니다.',
  majAuDemarrage: '시작할 때 확인',
  majAuDemarrageAide: '최신 버전 번호만 확인하며, 어떤 데이터도 전송하지 않습니다.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: '녹화',
  recLead: '새 녹화를 할 때마다 적용되는 설정입니다.',
  qualiteVideo: '화질',
  qualiteAuto: '자동',
  qualiteAide: '자동: 화면 해상도(최대 1440p). 4K는 파일 크기가 커집니다.',
  compteARebours: '카운트다운',
  compteAReboursAide: '시작 전 3초',
  inverserCamera: '카메라 좌우 반전',
  inverserCameraAide: '버블에 거울 효과 적용',
  sonOrdinateur: '컴퓨터 소리',
  sonOrdinateurAide: '마이크와 함께 녹음(동영상, 음악, 알림)',
  surlignerClics: '클릭 강조',
  surlignerClicsAideMac: '화면 또는 영역 모드. macOS에서 ‘입력 모니터링’ 권한을 요청합니다.',
  surlignerClicsAide: '화면 또는 영역 모드: 클릭할 때마다 빨간 원 표시',
  zoomClics: '클릭 위치 확대',
  zoomClicsAide: '화면 또는 영역 모드: 편집할 때 확대 효과 제안',
  masquerIcones: '데스크탑 아이콘 숨기기',
  masquerIconesAide: '녹화하는 동안만. 녹화를 멈추면 다시 나타납니다',
  raccourcisTitre: '키보드 단축키',
  raccourciDemarrer: '시작 / 중지',
  raccourciRepere: '마커 추가(녹화 중)',
  raccourciCapture: '스크린샷',
  raccourciRechercher: '검색',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: '자막',
  sousTitresLead: '오디오를 전송하지 않고 이 컴퓨터에서 텍스트로 변환합니다.',
  genererAuto: '자동으로 생성',
  genererAutoAide: '모델이 설치되어 있으면 녹화가 끝나는 즉시 생성',
  langueParlee: '음성 언어',
  detecter: '자동 감지',
  langueFr: '프랑스어',
  langueEn: '영어',
  langueEs: '스페인어',
  langueDe: '독일어',
  langueIt: '이탈리아어',
  languePt: '포르투갈어',
  langueNl: '네덜란드어',
  langueAr: '아랍어',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: '텍스트 변환 모델을 삭제했습니다',
  modeleTitre: '텍스트 변환 모델',
  modeleLead: 'Whisper. 한 번만 다운로드하면 오프라인에서 사용할 수 있습니다.',
  modeleTelechargement: '다운로드: {received}/{total}',
  modeleProgression: '모델 다운로드',
  annulerTelechargement: '다운로드 취소',
  modeleInstalle: '설치됨 · {size}',
  supprimerModele: '모델 삭제…',
  modeleNonInstalle: '설치 안 됨 · 다운로드 크기 {size}',
  telechargerModele: '모델 다운로드',
  supprimerModeleTitre: '텍스트 변환 모델을 삭제하시겠습니까?',
  supprimerModeleTexte:
    '이미 만든 자막은 유지됩니다. 새 동영상을 텍스트로 변환하려면 모델({size})을 다시 다운로드해야 합니다.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: '저장 공간',
  stockageLead: '동영상은 이 컴퓨터에만 저장됩니다.',
  stockageUtilise: { other: '{size} 사용 중 · 동영상 {count}개' },
  ouvrirDossier: '폴더 열기',
  conservationTitre: '보존 기간',
  conservationLead:
    '보관한 동영상은 이 기간이 지나면 휴지통으로 이동하고, 30일 후 영구적으로 삭제됩니다.',
  conservationLabel: '보관한 동영상의 보존 기간',
  conservation6Mois: '6개월',
  conservation1An: '1년',
  conservation2Ans: '2년',
  conservationJamais: '안 함',

  // screens/reglages/Reglages.tsx — About
  version: '버전 {version}',
  licenceTexte: 'Sargo Digital이 Apache 2.0 라이선스로 배포하는 무료 오픈 소스 앱입니다.',
  redemarrerInstaller: '다시 시작하여 설치',
  ouvrirPageProjet: '프로젝트 페이지 열기',
  rechercherMaj: '업데이트 확인',
  licencesTitre: '라이선스 및 소스 코드',
  licencesLead:
    'Sargo Clip은 Electron, FFmpeg(GPL 라이선스), ONNX Runtime 등 오픈 소스 소프트웨어를 사용합니다. 앱과 FFmpeg의 소스 코드를 받을 수 있습니다.',
  voirLicences: '라이선스 보기',
  codeSource: '소스 코드',
  confidentialiteTitre: '개인정보 보호',
  confidentialiteLead:
    '계정도, 사용 통계도 없습니다. 동영상, 스크립트, 설정은 모두 이 컴퓨터에 저장됩니다. 인터넷은 텍스트 변환 모델 다운로드(동의한 경우)와 업데이트 확인(끌 수 있음)에만 사용됩니다.',

  // settings/useUpdates.ts — update status
  majEtatAucune: '시작한 후 아직 업데이트를 확인하지 않았습니다.',
  majEtatRecherche: '새 버전 확인 중…',
  majEtatAJour: '최신 버전을 사용하고 있습니다.',
  majEtatDisponible: '버전 {version}을(를) 사용할 수 있습니다. 다운로드 중…',
  majEtatTelechargement: '버전 {version} 다운로드 중: {percent}%',
  majEtatPrete: '버전 {version}이(가) 준비되었습니다. 다시 시작하여 설치하세요.',
  majEtatNonPrisEnCharge:
    '자동 업데이트는 설치된 앱에서 사용할 수 있습니다. 새 버전은 프로젝트 페이지에서 다운로드하세요.',
} satisfies Catalog['reglages']
