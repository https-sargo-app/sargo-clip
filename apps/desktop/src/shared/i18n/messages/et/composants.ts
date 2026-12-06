import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Vali „{title}“',
  actions: 'Toimingud',
  actionsPour: 'Toimingud: „{title}“',
  partager: 'Jaga…',
  renommer: 'Nimeta ümber',
  deplacerVers: 'Teisalda…',
  dupliquer: 'Dubleeri',
  afficherDansDossier: 'Kuva kaustas',
  desarchiver: 'Eemalda arhiivist',
  archiver: 'Arhiveeri',
  supprimer: 'Kustuta',

  // toast.tsx
  annulerToast: 'Võta tagasi',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Tühista',

  // captions.ts
  styleClassique: 'Klassikaline',
  styleContour: 'Kontuur',
  styleMotAMot: 'Sõnahaaval',
  styleReseaux: 'Sotsiaalne',
  styleMinimal: 'Minimaalne',
  styleBandeau: 'Riba',
  positionHaut: 'Üleval',
  positionMilieu: 'Keskel',
  positionBas: 'All',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Subtiitreid veel pole',
  transcriptionLocale:
    'Transkribeerimine toimub sinu arvutis. Seejärel saad iga rea parandada ja subtiitrid .srt-failina eksportida.',
  transcription: 'Transkriptsioon',
  enAttenteModele: 'Mudeli ootamine…',
  enAttente: 'Ootamine…',
  transcriptionPourcentage: 'Transkribeerimine… {percent}%',
  genererSousTitres: 'Loo subtiitrid',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkribeerimine on sisse lülitatud',
  activerTranscription: 'Lülita transkribeerimine sisse',
  activerTranscriptionDescription:
    'Subtiitrid luuakse sinu arvutis. Sinu videoid ei saadeta kunagi võrku.',
  continuerArrierePlan: 'Jätka taustal',
  annulerTelechargement: 'Tühista allalaadimine',
  plusTard: 'Hiljem',
  telechargerTaille: 'Laadi alla ({size})',
  modeleUneFois:
    'Kõnetuvastusmudel Whisper (OpenAI, avatud lähtekoodiga) laaditakse alla vaid üks kord, seejärel töötab kõik võrguühenduseta.',
  modeleLangue:
    'Keel tuvastatakse automaatselt, subtiitreid saab muuta ja .srt-failina eksportida.',
  modeleDuree: '5-minutiline video transkribeeritakse mõne minutiga, olenevalt sinu arvutist.',
  telechargementModele: 'Mudeli allalaadimine',
  telechargementAvancement: 'Allalaadimine… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video arhiveeriti', other: '{count} videot arhiveeriti' },
  videosDesarchivees: {
    one: 'Video eemaldati arhiivist',
    other: '{count} videot eemaldati arhiivist',
  },
  videosSupprimees: { one: 'Video kustutati', other: '{count} videot kustutati' },
  videoRenommee: 'Video nimetati ümber',
  videoDupliquee: 'Video dubleeriti',
  fermer: 'Sulge',
  enregistrer: 'Salvesta',
  renommerVideo: 'Nimeta video ümber',
  titre: 'Pealkiri',
  deplacerVersDossier: 'Teisalda kausta',
  nbVideosADeplacer: { one: '{count} video', other: '{count} videot' },
  deplaceVers: 'Teisaldatud kausta „{name}“',
  retireDuDossier: 'Eemaldatud kaustast',
  deplacer: 'Teisalda',
  dossier: 'Kaust',
  aucunDossier: 'Kaust puudub',
  creerDossierDabord: 'Loo esmalt kaust nupuga „Uus kaust“.',
  supprimerVideo: 'Kas kustutada „{title}“?',
  supprimerVideos: { one: 'Kas kustutada {count} video?', other: 'Kas kustutada {count} videot?' },
  supprimerDescription: 'Video jääb enne jäädavat kustutamist 30 päevaks prügikasti.',
  nouveauDossier: 'Uus kaust',
  nomDossier: 'Kausta nimi',
  creer: 'Loo',
  dossierCree: 'Kaust loodi',
} satisfies Catalog['composants']
