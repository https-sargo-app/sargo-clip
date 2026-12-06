import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: '취소',
  termine: '완료',
  fermer: '닫기',
  camera: '카메라',
  apercuCamera: '카메라 미리 보기',
  niveauMicro: '마이크 음량',
  notesOrateur: '발표자 노트',
  couleurLibre: '사용자 지정 색상',
  aucuneCamera: '카메라가 감지되지 않음',
  pourcentage: '{value}%',
  secondes: '{seconds}초',

  // Blur.tsx
  flouTitre: '흐리게 할 영역',
  flouChoisirZones: '흐리게 할 영역 선택',
  zoneFloutee: '흐리게 한 영역',
  retirerZoneFloutee: '흐리게 한 영역 {number} 제거',
  flouMaximum: { other: '최대 {count}개 영역' },
  flouConsigne: '드래그하여 흐리게 할 영역 선택',
  toutEffacer: '모두 지우기',

  // Bubble.tsx
  bulleTitre: '카메라 버블',
  afficherCamera: '카메라 표시',
  tailleEtFormeBulle: '버블 크기 및 모양',
  tailleBulle: '버블 크기',
  reglagesCamera: '카메라 설정',
  fermerPanneauCamera: '카메라 패널 닫기',
  forme: '모양',
  filtre: '필터',
  arrierePlan: '배경',
  aucunArrierePlan: '배경 없음',
  flouLeger: '약한 흐림',
  flouFort: '강한 흐림',
  fondGrisClair: '밝은 회색 배경',
  fondGris: '회색 배경',
  fondNoir: '검은색 배경',
  imageArrierePlan: '배경 이미지…',
  preparationDetourage: '배경 분리 준비 중…',
  arrierePlansIndisponibles: '이 컴퓨터에서는 배경을 사용할 수 없습니다(그래픽 가속 필요).',
  effetMiroir: '좌우 반전',

  // CameraStage.tsx
  cameraSeule: '카메라만',
  imageCamera: '카메라 영상',
  quitterPleinEcran: '전체 화면 종료',
  pleinEcran: '전체 화면',

  // Controls.tsx
  controlesEnregistrement: '녹화 컨트롤',
  arreterEtTerminer: '중지 및 완료',
  reprendre: '재개',
  pause: '일시 정지',
  revenirEtRogner: '되감고 잘라내기',
  dureeEnregistree: '녹화 시간',
  microMuetDetail: '소리가 감지되지 않습니다. 마이크가 음소거되거나 분리되지 않았는지 확인하세요.',
  microMuet: '마이크 음소거?',
  ajouterRepere: '마커 추가',
  ajouterRepereRaccourci: '마커 추가({keys})',
  repereAjoute: '마커 {number} 추가됨',
  dessinerEcran: '화면에 그리기',
  recommencer: '다시 녹화',
  annulerEtSupprimer: '취소 및 삭제',

  // Draw.tsx
  dessinEcran: '화면에 그리기',
  outilsDessin: '그리기 도구',

  // Notes.tsx
  notes: '노트',
  terminer: '완료',
  modifier: '편집',
  fermerNotes: '노트 닫기',
  texteNotes: '노트 텍스트',
  notesExemple: '# 소개\n여기에 노트를 작성하세요. #으로 시작하는 줄은 제목이 됩니다.',
  aucuneNote: '노트가 없습니다. ‘편집’을 선택하여 작성하세요.',
  pauseDefilement: '스크롤 일시 정지',
  lancerDefilement: '스크롤 시작',
  vitesse: '속도',
  vitesseDefilement: '스크롤 속도',

  // Ready.tsx
  videoPrete: '동영상이 준비되었습니다',
  enregistreeLocalement: '이 컴퓨터에 MP4 형식으로 저장했습니다.',
  afficherDansDossier: '폴더에서 보기',
  ouvrirVideo: '동영상 열기',
  partager: '공유',
  refaireEnregistrement: '다시 녹화',
  finalisation: '동영상 마무리 중…',
  conversionLocale: '이 컴퓨터에서 MP4로 변환하는 중입니다.',
  conversionVideo: '동영상 변환',

  // RecordZone.tsx
  choisirZone: '녹화할 영역 선택',
  zoneConsigne: '드래그하여 녹화할 영역 선택',

  // Studio.tsx
  fondStudio: '스튜디오 배경',
  choisirFenetre: '녹화할 창 선택',
  choisirFenetreNommee: '‘{name}’ 선택',
  enregistrerFenetreNommee: '‘{name}’ 창 녹화',
  fenetresOuvertes: '열려 있는 창',
  rechercheFenetres: '창 찾는 중…',
  fenetreConsigne: '창 위에 포인터를 올린 다음 클릭하여 녹화하세요',
  fenetreChoisie: '선택한 창',

  // Trim.tsx
  secondesRognees: '{seconds}초 잘라냄',
  retablir: '복원',
  reprendreEnregistrement: '녹화 재개',
  rognerFin: '녹화 끝부분 잘라내기',
  dureeARogner: '잘라낼 길이',
  quitter: '나가기',
  rognerResume: '잘라냄 · 녹화가 끝날 때까지 복구 가능',
  rogner: '잘라내기',
} satisfies Catalog['enregistreur']
