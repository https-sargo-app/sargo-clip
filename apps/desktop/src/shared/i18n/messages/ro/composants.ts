import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Selectează „{title}”',
  actions: 'Acțiuni',
  actionsPour: 'Acțiuni pentru „{title}”',
  partager: 'Partajează…',
  renommer: 'Redenumește',
  deplacerVers: 'Mută în…',
  dupliquer: 'Duplică',
  afficherDansDossier: 'Afișează în dosar',
  desarchiver: 'Dezarhivează',
  archiver: 'Arhivează',
  supprimer: 'Șterge',

  // toast.tsx
  annulerToast: 'Anulează',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Anulează',

  // captions.ts
  styleClassique: 'Clasic',
  styleContour: 'Contur',
  styleMotAMot: 'Cuvânt cu cuvânt',
  styleReseaux: 'Social',
  styleMinimal: 'Minimal',
  styleBandeau: 'Bandă',
  positionHaut: 'Sus',
  positionMilieu: 'Mijloc',
  positionBas: 'Jos',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Încă nu există subtitrări',
  transcriptionLocale:
    'Transcrierea se face pe computerul dvs. Apoi puteți corecta fiecare rând și o puteți exporta ca .srt.',
  transcription: 'Transcriere',
  enAttenteModele: 'Se așteaptă modelul…',
  enAttente: 'În așteptare…',
  transcriptionPourcentage: 'Transcriere… {percent}%',
  genererSousTitres: 'Generează subtitrări',

  // ModelDialog.tsx
  transcriptionActivee: 'Transcriere activată',
  activerTranscription: 'Activează transcrierea',
  activerTranscriptionDescription:
    'Subtitrările sunt create pe computerul dvs. Videoclipurile nu sunt trimise niciodată online.',
  continuerArrierePlan: 'Continuă în fundal',
  annulerTelechargement: 'Anulează descărcarea',
  plusTard: 'Mai târziu',
  telechargerTaille: 'Descarcă ({size})',
  modeleUneFois:
    'Modelul de recunoaștere vocală Whisper (OpenAI, cu sursă deschisă) se descarcă o singură dată, apoi totul funcționează fără conexiune la internet.',
  modeleLangue: 'Limbă detectată automat; subtitrări editabile și exportabile ca .srt.',
  modeleDuree: 'Un videoclip de 5 minute este transcris în câteva minute, în funcție de computer.',
  telechargementModele: 'Descărcarea modelului',
  telechargementAvancement: 'Se descarcă… {received} din {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: 'Videoclip arhivat',
    few: '{count} videoclipuri arhivate',
    other: '{count} de videoclipuri arhivate',
  },
  videosDesarchivees: {
    one: 'Videoclip dezarhivat',
    few: '{count} videoclipuri dezarhivate',
    other: '{count} de videoclipuri dezarhivate',
  },
  videosSupprimees: {
    one: 'Videoclip șters',
    few: '{count} videoclipuri șterse',
    other: '{count} de videoclipuri șterse',
  },
  videoRenommee: 'Videoclip redenumit',
  videoDupliquee: 'Videoclip duplicat',
  fermer: 'Închide',
  enregistrer: 'Salvează',
  renommerVideo: 'Redenumește videoclipul',
  titre: 'Titlu',
  deplacerVersDossier: 'Mută într-un dosar',
  nbVideosADeplacer: {
    one: '{count} videoclip',
    few: '{count} videoclipuri',
    other: '{count} de videoclipuri',
  },
  deplaceVers: 'Mutat în „{name}”',
  retireDuDossier: 'Scos din dosar',
  deplacer: 'Mută',
  dossier: 'Dosar',
  aucunDossier: 'Niciun dosar',
  creerDossierDabord: 'Creați mai întâi un dosar cu „Dosar nou”.',
  supprimerVideo: 'Ștergeți „{title}”?',
  supprimerVideos: {
    one: 'Ștergeți {count} videoclip?',
    few: 'Ștergeți {count} videoclipuri?',
    other: 'Ștergeți {count} de videoclipuri?',
  },
  supprimerDescription: 'Videoclipul rămâne 30 de zile în coș înainte de ștergerea definitivă.',
  nouveauDossier: 'Dosar nou',
  nomDossier: 'Numele dosarului',
  creer: 'Creează',
  dossierCree: 'Dosar creat',
} satisfies Catalog['composants']
