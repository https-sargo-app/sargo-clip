import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Vybrat „{title}“',
  actions: 'Akce',
  actionsPour: 'Akce pro „{title}“',
  partager: 'Sdílet…',
  renommer: 'Přejmenovat',
  deplacerVers: 'Přesunout do…',
  dupliquer: 'Duplikovat',
  afficherDansDossier: 'Zobrazit ve složce',
  desarchiver: 'Vrátit z archivu',
  archiver: 'Archivovat',
  supprimer: 'Smazat',

  // toast.tsx
  annulerToast: 'Zpět',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Zrušit',

  // captions.ts
  styleClassique: 'Klasický',
  styleContour: 'Obrys',
  styleMotAMot: 'Slovo po slově',
  styleReseaux: 'Sociální sítě',
  styleMinimal: 'Minimální',
  styleBandeau: 'Pruh',
  positionHaut: 'Nahoře',
  positionMilieu: 'Uprostřed',
  positionBas: 'Dole',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Zatím žádné titulky',
  transcriptionLocale:
    'Přepis probíhá ve vašem počítači. Potom můžete opravit každý řádek a exportovat titulky do .srt.',
  transcription: 'Přepis',
  enAttenteModele: 'Čeká se na model…',
  enAttente: 'Čeká se…',
  transcriptionPourcentage: 'Přepis… {percent} %',
  genererSousTitres: 'Vytvořit titulky',

  // ModelDialog.tsx
  transcriptionActivee: 'Přepis zapnut',
  activerTranscription: 'Zapnout přepis',
  activerTranscriptionDescription:
    'Titulky se vytvářejí ve vašem počítači. Vaše videa se nikdy neodesílají na internet.',
  continuerArrierePlan: 'Pokračovat na pozadí',
  annulerTelechargement: 'Zrušit stahování',
  plusTard: 'Později',
  telechargerTaille: 'Stáhnout ({size})',
  modeleUneFois:
    'Model rozpoznávání řeči Whisper (OpenAI, open source) se stáhne jen jednou, pak vše funguje offline.',
  modeleLangue: 'Jazyk se rozpozná automaticky, titulky lze upravit a exportovat do .srt.',
  modeleDuree: 'Pětiminutové video se přepíše za několik minut podle výkonu počítače.',
  telechargementModele: 'Stahování modelu',
  telechargementAvancement: 'Stahování… {received} z {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: 'Video archivováno',
    few: '{count} videa archivována',
    many: '{count} videa archivováno',
    other: '{count} videí archivováno',
  },
  videosDesarchivees: {
    one: 'Video vráceno z archivu',
    few: '{count} videa vrácena z archivu',
    many: '{count} videa vráceno z archivu',
    other: '{count} videí vráceno z archivu',
  },
  videosSupprimees: {
    one: 'Video smazáno',
    few: '{count} videa smazána',
    many: '{count} videa smazáno',
    other: '{count} videí smazáno',
  },
  videoRenommee: 'Video přejmenováno',
  videoDupliquee: 'Video duplikováno',
  fermer: 'Zavřít',
  enregistrer: 'Uložit',
  renommerVideo: 'Přejmenovat video',
  titre: 'Název',
  deplacerVersDossier: 'Přesunout do složky',
  nbVideosADeplacer: {
    one: '{count} video',
    few: '{count} videa',
    many: '{count} videa',
    other: '{count} videí',
  },
  deplaceVers: 'Přesunuto do „{name}“',
  retireDuDossier: 'Odebráno ze složky',
  deplacer: 'Přesunout',
  dossier: 'Složka',
  aucunDossier: 'Žádná složka',
  creerDossierDabord: 'Nejdřív vytvořte složku pomocí „Nová složka“.',
  supprimerVideo: 'Smazat „{title}“?',
  supprimerVideos: {
    one: 'Smazat {count} video?',
    few: 'Smazat {count} videa?',
    many: 'Smazat {count} videa?',
    other: 'Smazat {count} videí?',
  },
  supprimerDescription: 'Video zůstane 30 dní v koši, než se trvale smaže.',
  nouveauDossier: 'Nová složka',
  nomDossier: 'Název složky',
  creer: 'Vytvořit',
  dossierCree: 'Složka vytvořena',
} satisfies Catalog['composants']
