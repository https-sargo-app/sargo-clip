import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '‘{title}’ 선택',
  actions: '작업',
  actionsPour: '‘{title}’ 작업',
  partager: '공유…',
  renommer: '이름 변경',
  deplacerVers: '이동…',
  dupliquer: '복제',
  afficherDansDossier: '폴더에서 보기',
  desarchiver: '보관 해제',
  archiver: '보관',
  supprimer: '삭제',

  // toast.tsx
  annulerToast: '실행 취소',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: '취소',

  // captions.ts
  styleClassique: '클래식',
  styleContour: '외곽선',
  styleMotAMot: '단어별',
  styleReseaux: 'SNS',
  styleMinimal: '미니멀',
  styleBandeau: '띠',
  positionHaut: '위',
  positionMilieu: '가운데',
  positionBas: '아래',

  // TranscribePrompt.tsx
  pasDeSousTitres: '아직 자막이 없습니다',
  transcriptionLocale:
    '텍스트 변환은 이 컴퓨터에서 이루어집니다. 이후 각 줄을 수정하고 .srt로 내보낼 수 있습니다.',
  transcription: '텍스트 변환',
  enAttenteModele: '모델 대기 중…',
  enAttente: '대기 중…',
  transcriptionPourcentage: '텍스트 변환 중… {percent}%',
  genererSousTitres: '자막 생성',

  // ModelDialog.tsx
  transcriptionActivee: '텍스트 변환이 켜졌습니다',
  activerTranscription: '텍스트 변환 켜기',
  activerTranscriptionDescription:
    '자막은 이 컴퓨터에서 만들어집니다. 동영상은 절대 온라인으로 전송되지 않습니다.',
  continuerArrierePlan: '백그라운드에서 계속',
  annulerTelechargement: '다운로드 취소',
  plusTard: '나중에',
  telechargerTaille: '다운로드({size})',
  modeleUneFois:
    'Whisper 음성 인식 모델(OpenAI, 오픈 소스)은 한 번만 다운로드하며, 이후에는 모든 기능이 오프라인에서 작동합니다.',
  modeleLangue: '언어는 자동으로 감지되며, 자막은 수정하고 .srt로 내보낼 수 있습니다.',
  modeleDuree: '5분짜리 동영상은 컴퓨터 성능에 따라 몇 분 안에 텍스트로 변환됩니다.',
  telechargementModele: '모델 다운로드',
  telechargementAvancement: '다운로드 중… {received}/{total}',

  // useVideoActions.tsx
  videosArchivees: { other: '동영상 {count}개를 보관했습니다' },
  videosDesarchivees: { other: '동영상 {count}개를 보관 해제했습니다' },
  videosSupprimees: { other: '동영상 {count}개를 삭제했습니다' },
  videoRenommee: '동영상 이름을 변경했습니다',
  videoDupliquee: '동영상을 복제했습니다',
  fermer: '닫기',
  enregistrer: '저장',
  renommerVideo: '동영상 이름 변경',
  titre: '제목',
  deplacerVersDossier: '폴더로 이동',
  nbVideosADeplacer: { other: '동영상 {count}개' },
  deplaceVers: '‘{name}’(으)로 이동했습니다',
  retireDuDossier: '폴더에서 제거했습니다',
  deplacer: '이동',
  dossier: '폴더',
  aucunDossier: '폴더 없음',
  creerDossierDabord: '먼저 ‘새 폴더’로 폴더를 만드세요.',
  supprimerVideo: '‘{title}’을(를) 삭제하시겠습니까?',
  supprimerVideos: { other: '동영상 {count}개를 삭제하시겠습니까?' },
  supprimerDescription: '동영상은 휴지통에 30일 동안 보관된 후 영구적으로 삭제됩니다.',
  nouveauDossier: '새 폴더',
  nomDossier: '폴더 이름',
  creer: '만들기',
  dossierCree: '폴더를 만들었습니다',
} satisfies Catalog['composants']
