import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — 녹화 중',
  menuNouvelEnregistrement: '새 녹화',
  menuCapture: '스크린샷',
  menuBibliotheque: '라이브러리',
  menuQuitter: 'Sargo Clip 종료',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: '화면을 캡처할 수 없습니다.',
  fenetreSansNom: '창',
  choisirZone: '녹화할 영역을 선택하세요.',
  aucunEcran: '녹화할 화면이 없습니다.',
  choisirFenetre: '녹화할 창을 선택하세요.',
  expediteurInconnu: '알 수 없는 발신자입니다.',
  operationInconnue: '알 수 없는 작업입니다.',
  erreurInterne: '오류가 발생했습니다. 잠시 후 다시 시도하세요.',
  formatInconnu: '알 수 없는 형식입니다.',

  // main/index.ts — file dialogs
  choisirImageFond: '배경 이미지 선택',
  filtreImages: '이미지',
  telechargerCapture: '스크린샷 다운로드',
  nomCaptureDefaut: '스크린샷',
  filtreImagePng: 'PNG 이미지',
  importerVideo: '동영상 가져오기',
  filtreVideos: '동영상',
  exporterVideo: '동영상 내보내기',
  exporterGif: '내보내기(움직이는 이미지)',
  exporterAudio: '내보내기(오디오)',
  filtreVideo: '동영상',
  filtreImageAnimee: '움직이는 이미지',
  filtreAudio: '오디오',
  choisirDossierPartage: '공유 폴더 선택',
  choisirDossierPartageMessage:
    '동기화 폴더(OneDrive, Google Drive, Dropbox, iCloud…)를 선택하세요.',
  nomSousTitresDefaut: '자막',
  exporterSousTitres: '자막 내보내기',
  filtreSousTitres: 'SubRip 자막',

  // main/sources.ts
  ecranIntegre: '내장 디스플레이',
  ecranNumero: '화면 {n}',
  sourcePleinEcran: '전체 화면 · {name}',
  sourceFenetre: '창 · {name}',

  // main/library.ts
  videoIntrouvable: '동영상을 찾을 수 없습니다.',
  dossierIntrouvable: '폴더를 찾을 수 없습니다.',
  titreVide: '제목을 비워 둘 수 없습니다.',
  chapitresInvalides: '챕터가 올바르지 않습니다.',
  tagsInvalides: '태그가 올바르지 않습니다.',
  placerDansCorbeille: '먼저 동영상을 휴지통으로 이동하세요.',
  copieDe: '{title} 사본',
  nomDossierVide: '폴더 이름을 입력하세요.',
  nomDossierTropLong: '이름이 너무 깁니다(최대 {max}자).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: '이 스크린샷은 더 이상 존재하지 않습니다.',
  identifiantInvalide: 'ID가 올바르지 않습니다.',
  texteInvalide: '텍스트가 올바르지 않습니다.',

  // main/updates.ts
  majServeurInjoignable: '업데이트 서버에 연결할 수 없습니다. 연결 상태를 확인하세요.',
  majEchec: '업데이트를 확인하지 못했습니다.',

  // main/transcription.ts
  transcriptionAnnulee: '텍스트 변환을 취소했습니다.',
  modeleOccupe: '진행 중인 텍스트 변환이 끝난 후 모델을 삭제하세요.',
  modeleAbsent: '먼저 텍스트 변환 모델을 다운로드하세요.',
  transcriptionEchouee: '텍스트 변환에 실패했습니다.',
  telechargementModeleImpossible:
    '다운로드할 수 없습니다. 인터넷 연결을 확인한 후 다시 시도하세요.',

  // main/whisper/model.ts
  modeleErreurHttp: '다운로드할 수 없습니다(오류 {status}).',
  modeleReponseVide: '다운로드할 수 없습니다(빈 응답).',
  modeleFichierInattendu: '예상하지 못한 모델 파일입니다.',
  modeleInterrompu: '다운로드가 중단되었습니다. 다시 시도하세요.',
  modeleAltere: '모델 파일 {file}이(가) 손상되었습니다. 다시 시도하세요.',

  // main/whisper/engine.ts
  moteurArrete: '텍스트 변환 엔진이 중지되었습니다.',
  transcriptionEchoueeDetail: '텍스트 변환에 실패했습니다: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: '이 플랫폼에서는 ffmpeg를 사용할 수 없습니다.',
  ffmpegEchec: 'ffmpeg 실패(코드 {code}): {detail}',
  miniatureImpossible: '썸네일을 만들 수 없습니다: {detail}',
  pasDeSon: '이 동영상에는 소리가 없습니다.',
  extractionSonImpossible: '소리를 추출할 수 없습니다: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: '동영상 크기를 읽을 수 없습니다.',
  pasDeSousTitres: '이 동영상에는 아직 자막이 없습니다.',
  policeIntrouvable: '자막 글꼴을 찾을 수 없습니다.',
  sousTitresInvalides: '자막이 올바르지 않습니다.',

  // main/montage.ts
  montageInvalide: '편집 내용이 올바르지 않습니다.',
  garderUnClip: '클립을 하나 이상 남겨 두세요.',
  tropDeClips: '클립이 너무 많습니다.',
  clipInvalide: '클립이 올바르지 않습니다.',
  choisirAutreVideo: '다른 동영상을 선택하세요.',
  montageEnCours: '이미 편집을 처리하는 중입니다.',
  montageVide: '편집 내용이 비어 있습니다.',
  clipIntrouvable: '편집에 포함된 클립을 찾을 수 없습니다.',
  montageEchec: '편집에 실패했습니다: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: '동영상을 변환하지 못했습니다.',
  conversionEchoueeDetail: '동영상을 변환하지 못했습니다. {detail}',
  enregistrementInacheve: '녹화가 제대로 끝나지 않았습니다.',
} satisfies Catalog['principal']
