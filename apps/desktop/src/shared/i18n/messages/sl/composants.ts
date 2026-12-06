import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Izberi „{title}“',
  actions: 'Dejanja',
  actionsPour: 'Dejanja za „{title}“',
  partager: 'Deli…',
  renommer: 'Preimenuj',
  deplacerVers: 'Premakni v…',
  dupliquer: 'Podvoji',
  afficherDansDossier: 'Pokaži v mapi',
  desarchiver: 'Vrni iz arhiva',
  archiver: 'Arhiviraj',
  supprimer: 'Izbriši',

  // toast.tsx
  annulerToast: 'Razveljavi',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Prekliči',

  // captions.ts
  styleClassique: 'Klasično',
  styleContour: 'Obroba',
  styleMotAMot: 'Beseda za besedo',
  styleReseaux: 'Družbena omrežja',
  styleMinimal: 'Minimalno',
  styleBandeau: 'Pas',
  positionHaut: 'Zgoraj',
  positionMilieu: 'Na sredini',
  positionBas: 'Spodaj',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Še ni podnapisov',
  transcriptionLocale:
    'Prepis poteka v vašem računalniku. Nato lahko popravite vsako vrstico in podnapise izvozite v .srt.',
  transcription: 'Prepis',
  enAttenteModele: 'Čakanje na model…',
  enAttente: 'Čakanje…',
  transcriptionPourcentage: 'Prepisovanje… {percent} %',
  genererSousTitres: 'Ustvari podnapise',

  // ModelDialog.tsx
  transcriptionActivee: 'Prepis je vklopljen',
  activerTranscription: 'Vklopi prepis',
  activerTranscriptionDescription:
    'Podnapisi se ustvarijo v vašem računalniku. Vaši videi se nikoli ne pošljejo v splet.',
  continuerArrierePlan: 'Nadaljuj v ozadju',
  annulerTelechargement: 'Prekliči prenos',
  plusTard: 'Pozneje',
  telechargerTaille: 'Prenesi ({size})',
  modeleUneFois:
    'Model za razpoznavanje govora Whisper (OpenAI, odprta koda) se prenese samo enkrat, nato vse deluje brez povezave.',
  modeleLangue: 'Jezik se zazna samodejno, podnapise lahko urejate in izvozite v .srt.',
  modeleDuree: 'Petminutni video se prepiše v nekaj minutah, odvisno od računalnika.',
  telechargementModele: 'Prenašanje modela',
  telechargementAvancement: 'Prenašanje… {received} od {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: 'Arhiviran {count} video',
    two: 'Arhivirana {count} videa',
    few: 'Arhivirani {count} videi',
    other: 'Arhiviranih {count} videov',
  },
  videosDesarchivees: {
    one: 'Iz arhiva vrnjen {count} video',
    two: 'Iz arhiva vrnjena {count} videa',
    few: 'Iz arhiva vrnjeni {count} videi',
    other: 'Iz arhiva vrnjenih {count} videov',
  },
  videosSupprimees: {
    one: 'Izbrisan {count} video',
    two: 'Izbrisana {count} videa',
    few: 'Izbrisani {count} videi',
    other: 'Izbrisanih {count} videov',
  },
  videoRenommee: 'Video preimenovan',
  videoDupliquee: 'Video podvojen',
  fermer: 'Zapri',
  enregistrer: 'Shrani',
  renommerVideo: 'Preimenuj video',
  titre: 'Naslov',
  deplacerVersDossier: 'Premakni v mapo',
  nbVideosADeplacer: {
    one: '{count} video',
    two: '{count} videa',
    few: '{count} videi',
    other: '{count} videov',
  },
  deplaceVers: 'Premaknjeno v „{name}“',
  retireDuDossier: 'Odstranjeno iz mape',
  deplacer: 'Premakni',
  dossier: 'Mapa',
  aucunDossier: 'Ni mape',
  creerDossierDabord: 'Najprej ustvarite mapo z ukazom „Nova mapa“.',
  supprimerVideo: 'Želite izbrisati „{title}“?',
  supprimerVideos: {
    one: 'Želite izbrisati {count} video?',
    two: 'Želite izbrisati {count} videa?',
    few: 'Želite izbrisati {count} videe?',
    other: 'Želite izbrisati {count} videov?',
  },
  supprimerDescription: 'Video ostane v košu 30 dni, preden se trajno izbriše.',
  nouveauDossier: 'Nova mapa',
  nomDossier: 'Ime mape',
  creer: 'Ustvari',
  dossierCree: 'Mapa ustvarjena',
} satisfies Catalog['composants']
