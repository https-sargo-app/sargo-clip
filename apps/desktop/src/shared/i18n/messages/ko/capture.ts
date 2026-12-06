import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '스크린샷 {count}개' },
  nbAnnotations: { other: '주석 {count}개' },
  captureSupprimee: '스크린샷을 휴지통으로 이동했습니다',
  aucuneCapture: '스크린샷 없음',
  aucuneCaptureTexte: '화면의 일부를 캡처하고 주석을 단 다음, 클릭 한 번으로 이미지를 공유하세요.',
  prendreCapture: '스크린샷 찍기',
  ouRaccourci: '또는 {keys}',
  supprimerCapture: '‘{title}’ 삭제',
  supprimerCaptureTitre: '이 스크린샷을 삭제하시겠습니까?',
  supprimerCaptureTexte: '이미지가 주석과 함께 컴퓨터의 휴지통으로 이동합니다.',
  annuler: '취소',
  supprimer: '삭제',

  // screens/capture/Zone.tsx
  choisirZone: '캡처할 영역 선택',
  glisserZone: '드래그하여 영역 선택',
  toutEcran: '전체 화면',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: '스크린샷으로 돌아가기',
  imageCopiee: '이미지를 클립보드에 복사했습니다',
  imageTelechargee: '이미지를 다운로드했습니다',
  telechargementEchoue: '다운로드하지 못했습니다.',
  echapRevenir: 'Esc 키를 누르면 편집기로 돌아갑니다',
  quitter: '나가기',
  retourBibliotheque: '라이브러리로 돌아가기',
  enregistrementEnCours: '저장 중…',
  enregistree: '저장됨',
  afficherDossier: '폴더에서 보기',
  telechargerPng: '.png 다운로드',
  copierImage: '이미지 복사',
  outilsAnnotation: '주석 도구',
  couleur: '색상: {name}',
  annotations: '주석',
  aucuneAnnotation:
    '왼쪽에서 도구를 선택한 다음 이미지 위에 그리세요. 흐림 효과로 민감한 정보를 가릴 수 있습니다.',
  supprimerAnnotation: '‘{title}’ 주석 삭제',
  transformerVideo: '동영상으로 만들기',
  transformerVideoTexte:
    '이 스크린샷을 소리 내어 설명하세요. Sargo Clip이 이미지를 전체 화면으로 표시하고 녹화 도구를 엽니다.',
  commenterVideo: '동영상으로 설명',
  nouvelleCapture: '새 스크린샷',
  texteAnnotation: '주석 텍스트',
  votreTexte: '텍스트 입력',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: '읽을 수 없음',
  canevasIndisponible: '캔버스를 사용할 수 없음',
  exportImpossible: '내보낼 수 없음',
  bandeauInvitation: '나도 무료로 다운로드하기: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: '녹화를 시작하지 못했습니다.',
  enregistrementInterrompu: '녹화가 중단되었습니다.',
} satisfies Catalog['capture']
