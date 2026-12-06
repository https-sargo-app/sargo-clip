import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '„{title}” kijelölése',
  actions: 'Műveletek',
  actionsPour: '„{title}” – műveletek',
  partager: 'Megosztás…',
  renommer: 'Átnevezés',
  deplacerVers: 'Áthelyezés…',
  dupliquer: 'Duplikálás',
  afficherDansDossier: 'Megjelenítés a mappában',
  desarchiver: 'Kivétel az archívumból',
  archiver: 'Archiválás',
  supprimer: 'Törlés',

  // toast.tsx
  annulerToast: 'Visszavonás',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Mégse',

  // captions.ts
  styleClassique: 'Klasszikus',
  styleContour: 'Körvonal',
  styleMotAMot: 'Szóról szóra',
  styleReseaux: 'Közösségi',
  styleMinimal: 'Minimális',
  styleBandeau: 'Sáv',
  positionHaut: 'Fent',
  positionMilieu: 'Középen',
  positionBas: 'Lent',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Még nincsenek feliratok',
  transcriptionLocale:
    'Az átírás a számítógépén történik. Utána minden sort kijavíthat, és .srt formátumban exportálhatja.',
  transcription: 'Átírás',
  enAttenteModele: 'Várakozás a modellre…',
  enAttente: 'Várakozás…',
  transcriptionPourcentage: 'Átírás… {percent}%',
  genererSousTitres: 'Feliratok létrehozása',

  // ModelDialog.tsx
  transcriptionActivee: 'Átírás bekapcsolva',
  activerTranscription: 'Átírás bekapcsolása',
  activerTranscriptionDescription:
    'A feliratok a számítógépén készülnek. Videói sosem kerülnek fel az internetre.',
  continuerArrierePlan: 'Folytatás a háttérben',
  annulerTelechargement: 'Letöltés megszakítása',
  plusTard: 'Később',
  telechargerTaille: 'Letöltés ({size})',
  modeleUneFois:
    'A Whisper beszédfelismerő modell (OpenAI, nyílt forráskódú) csak egyszer töltődik le, utána minden internetkapcsolat nélkül működik.',
  modeleLangue:
    'Automatikus nyelvfelismerés; a feliratok szerkeszthetők és .srt formátumban exportálhatók.',
  modeleDuree: 'Egy 5 perces videó átírása néhány percig tart, a számítógéptől függően.',
  telechargementModele: 'Modell letöltése',
  telechargementAvancement: 'Letöltés… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Videó archiválva', other: '{count} videó archiválva' },
  videosDesarchivees: {
    one: 'Videó kivéve az archívumból',
    other: '{count} videó kivéve az archívumból',
  },
  videosSupprimees: { one: 'Videó törölve', other: '{count} videó törölve' },
  videoRenommee: 'Videó átnevezve',
  videoDupliquee: 'Videó duplikálva',
  fermer: 'Bezárás',
  enregistrer: 'Mentés',
  renommerVideo: 'Videó átnevezése',
  titre: 'Cím',
  deplacerVersDossier: 'Áthelyezés mappába',
  nbVideosADeplacer: { one: '{count} videó', other: '{count} videó' },
  deplaceVers: 'Áthelyezve ide: „{name}”',
  retireDuDossier: 'Eltávolítva a mappából',
  deplacer: 'Áthelyezés',
  dossier: 'Mappa',
  aucunDossier: 'Nincs mappa',
  creerDossierDabord: 'Előbb hozzon létre egy mappát az „Új mappa” gombbal.',
  supprimerVideo: '„{title}” törlése?',
  supprimerVideos: { one: '{count} videó törlése?', other: '{count} videó törlése?' },
  supprimerDescription: 'A videó 30 napig a kukában marad, mielőtt véglegesen törlődik.',
  nouveauDossier: 'Új mappa',
  nomDossier: 'Mappa neve',
  creer: 'Létrehozás',
  dossierCree: 'Mappa létrehozva',
} satisfies Catalog['composants']
