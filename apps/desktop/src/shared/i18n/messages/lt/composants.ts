import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Pažymėti „{title}“',
  actions: 'Veiksmai',
  actionsPour: '„{title}“ veiksmai',
  partager: 'Bendrinti…',
  renommer: 'Pervardyti',
  deplacerVers: 'Perkelti į…',
  dupliquer: 'Dubliuoti',
  afficherDansDossier: 'Rodyti aplanke',
  desarchiver: 'Išarchyvuoti',
  archiver: 'Archyvuoti',
  supprimer: 'Ištrinti',

  // toast.tsx
  annulerToast: 'Anuliuoti',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Atšaukti',

  // captions.ts
  styleClassique: 'Klasikinis',
  styleContour: 'Kontūras',
  styleMotAMot: 'Žodis po žodžio',
  styleReseaux: 'Socialiniai',
  styleMinimal: 'Minimalus',
  styleBandeau: 'Juosta',
  positionHaut: 'Viršus',
  positionMilieu: 'Vidurys',
  positionBas: 'Apačia',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Subtitrų dar nėra',
  transcriptionLocale:
    'Transkripcija atliekama jūsų kompiuteryje. Paskui galėsite pataisyti kiekvieną eilutę ir eksportuoti į .srt.',
  transcription: 'Transkripcija',
  enAttenteModele: 'Laukiama modelio…',
  enAttente: 'Laukiama…',
  transcriptionPourcentage: 'Transkribuojama… {percent} %',
  genererSousTitres: 'Generuoti subtitrus',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripcija įjungta',
  activerTranscription: 'Įjungti transkripciją',
  activerTranscriptionDescription:
    'Subtitrai kuriami jūsų kompiuteryje. Jūsų vaizdo įrašai niekada nesiunčiami į internetą.',
  continuerArrierePlan: 'Tęsti fone',
  annulerTelechargement: 'Atšaukti atsisiuntimą',
  plusTard: 'Vėliau',
  telechargerTaille: 'Atsisiųsti ({size})',
  modeleUneFois:
    'Kalbos atpažinimo modelis Whisper (OpenAI, atvirojo kodo) atsisiunčiamas tik kartą, tada viskas veikia neprisijungus.',
  modeleLangue: 'Kalba aptinkama automatiškai, subtitrus galima redaguoti ir eksportuoti į .srt.',
  modeleDuree:
    '5 minučių vaizdo įrašas transkribuojamas per kelias minutes, priklausomai nuo kompiuterio.',
  telechargementModele: 'Modelio atsisiuntimas',
  telechargementAvancement: 'Atsisiunčiama… {received} iš {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: 'Archyvuotas {count} vaizdo įrašas',
    few: 'Archyvuoti {count} vaizdo įrašai',
    many: 'Archyvuota {count} vaizdo įrašo',
    other: 'Archyvuota {count} vaizdo įrašų',
  },
  videosDesarchivees: {
    one: 'Išarchyvuotas {count} vaizdo įrašas',
    few: 'Išarchyvuoti {count} vaizdo įrašai',
    many: 'Išarchyvuota {count} vaizdo įrašo',
    other: 'Išarchyvuota {count} vaizdo įrašų',
  },
  videosSupprimees: {
    one: 'Ištrintas {count} vaizdo įrašas',
    few: 'Ištrinti {count} vaizdo įrašai',
    many: 'Ištrinta {count} vaizdo įrašo',
    other: 'Ištrinta {count} vaizdo įrašų',
  },
  videoRenommee: 'Vaizdo įrašas pervardytas',
  videoDupliquee: 'Vaizdo įrašas dubliuotas',
  fermer: 'Uždaryti',
  enregistrer: 'Išsaugoti',
  renommerVideo: 'Pervardyti vaizdo įrašą',
  titre: 'Pavadinimas',
  deplacerVersDossier: 'Perkelti į aplanką',
  nbVideosADeplacer: {
    one: '{count} vaizdo įrašas',
    few: '{count} vaizdo įrašai',
    many: '{count} vaizdo įrašo',
    other: '{count} vaizdo įrašų',
  },
  deplaceVers: 'Perkelta į „{name}“',
  retireDuDossier: 'Pašalinta iš aplanko',
  deplacer: 'Perkelti',
  dossier: 'Aplankas',
  aucunDossier: 'Aplanko nėra',
  creerDossierDabord: 'Pirmiausia sukurkite aplanką mygtuku „Naujas aplankas“.',
  supprimerVideo: 'Ištrinti „{title}“?',
  supprimerVideos: {
    one: 'Ištrinti {count} vaizdo įrašą?',
    few: 'Ištrinti {count} vaizdo įrašus?',
    many: 'Ištrinti {count} vaizdo įrašo?',
    other: 'Ištrinti {count} vaizdo įrašų?',
  },
  supprimerDescription:
    'Vaizdo įrašas 30 dienų laikomas šiukšlinėje, tada ištrinamas visam laikui.',
  nouveauDossier: 'Naujas aplankas',
  nomDossier: 'Aplanko pavadinimas',
  creer: 'Sukurti',
  dossierCree: 'Aplankas sukurtas',
} satisfies Catalog['composants']
