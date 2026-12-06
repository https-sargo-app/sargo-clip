import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Odaberi „{title}“',
  actions: 'Radnje',
  actionsPour: 'Radnje za „{title}“',
  partager: 'Dijeli…',
  renommer: 'Preimenuj',
  deplacerVers: 'Premjesti u…',
  dupliquer: 'Dupliciraj',
  afficherDansDossier: 'Prikaži u mapi',
  desarchiver: 'Vrati iz arhive',
  archiver: 'Arhiviraj',
  supprimer: 'Izbriši',

  // toast.tsx
  annulerToast: 'Poništi',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Odustani',

  // captions.ts
  styleClassique: 'Klasično',
  styleContour: 'Obrub',
  styleMotAMot: 'Riječ po riječ',
  styleReseaux: 'Društveno',
  styleMinimal: 'Minimalno',
  styleBandeau: 'Traka',
  positionHaut: 'Gore',
  positionMilieu: 'Sredina',
  positionBas: 'Dolje',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Još nema titlova',
  transcriptionLocale:
    'Transkripcija se izvodi na vašem računalu. Zatim možete ispraviti svaki redak i izvesti ga u .srt.',
  transcription: 'Transkripcija',
  enAttenteModele: 'Čeka se model…',
  enAttente: 'Čekanje…',
  transcriptionPourcentage: 'Transkripcija… {percent} %',
  genererSousTitres: 'Generiraj titlove',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripcija uključena',
  activerTranscription: 'Uključi transkripciju',
  activerTranscriptionDescription:
    'Titlovi se izrađuju na vašem računalu. Vaši se videozapisi nikad ne šalju na internet.',
  continuerArrierePlan: 'Nastavi u pozadini',
  annulerTelechargement: 'Otkaži preuzimanje',
  plusTard: 'Kasnije',
  telechargerTaille: 'Preuzmi ({size})',
  modeleUneFois:
    'Model za prepoznavanje govora Whisper (OpenAI, otvorenog koda) preuzima se samo jednom, a zatim sve radi izvanmrežno.',
  modeleLangue: 'Jezik se prepoznaje automatski, a titlove možete uređivati i izvesti u .srt.',
  modeleDuree: 'Videozapis od 5 minuta transkribira se za nekoliko minuta, ovisno o računalu.',
  telechargementModele: 'Preuzimanje modela',
  telechargementAvancement: 'Preuzimanje… {received} od {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: '{count} videozapis arhiviran',
    few: '{count} videozapisa arhivirana',
    other: '{count} videozapisa arhivirano',
  },
  videosDesarchivees: {
    one: '{count} videozapis vraćen iz arhive',
    few: '{count} videozapisa vraćena iz arhive',
    other: '{count} videozapisa vraćeno iz arhive',
  },
  videosSupprimees: {
    one: '{count} videozapis izbrisan',
    few: '{count} videozapisa izbrisana',
    other: '{count} videozapisa izbrisano',
  },
  videoRenommee: 'Videozapis preimenovan',
  videoDupliquee: 'Videozapis dupliciran',
  fermer: 'Zatvori',
  enregistrer: 'Spremi',
  renommerVideo: 'Preimenuj videozapis',
  titre: 'Naslov',
  deplacerVersDossier: 'Premjesti u mapu',
  nbVideosADeplacer: {
    one: '{count} videozapis',
    few: '{count} videozapisa',
    other: '{count} videozapisa',
  },
  deplaceVers: 'Premješteno u „{name}“',
  retireDuDossier: 'Uklonjeno iz mape',
  deplacer: 'Premjesti',
  dossier: 'Mapa',
  aucunDossier: 'Nema mape',
  creerDossierDabord: 'Najprije izradite mapu pomoću „Nova mapa“.',
  supprimerVideo: 'Izbrisati „{title}“?',
  supprimerVideos: {
    one: 'Izbrisati {count} videozapis?',
    few: 'Izbrisati {count} videozapisa?',
    other: 'Izbrisati {count} videozapisa?',
  },
  supprimerDescription: 'Videozapis ostaje u smeću 30 dana prije trajnog brisanja.',
  nouveauDossier: 'Nova mapa',
  nomDossier: 'Naziv mape',
  creer: 'Izradi',
  dossierCree: 'Mapa izrađena',
} satisfies Catalog['composants']
