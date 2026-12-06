import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Valitse ”{title}”',
  actions: 'Toiminnot',
  actionsPour: 'Toiminnot: ”{title}”',
  partager: 'Jaa…',
  renommer: 'Nimeä uudelleen',
  deplacerVers: 'Siirrä…',
  dupliquer: 'Monista',
  afficherDansDossier: 'Näytä kansiossa',
  desarchiver: 'Palauta arkistosta',
  archiver: 'Arkistoi',
  supprimer: 'Poista',

  // toast.tsx
  annulerToast: 'Kumoa',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Peruuta',

  // captions.ts
  styleClassique: 'Klassinen',
  styleContour: 'Ääriviiva',
  styleMotAMot: 'Sana kerrallaan',
  styleReseaux: 'Some',
  styleMinimal: 'Minimaalinen',
  styleBandeau: 'Palkki',
  positionHaut: 'Ylhäällä',
  positionMilieu: 'Keskellä',
  positionBas: 'Alhaalla',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Ei vielä tekstitystä',
  transcriptionLocale:
    'Litterointi tehdään tietokoneellasi. Sen jälkeen voit korjata jokaisen rivin ja viedä tekstityksen .srt-muodossa.',
  transcription: 'Litterointi',
  enAttenteModele: 'Odotetaan mallia…',
  enAttente: 'Odotetaan…',
  transcriptionPourcentage: 'Litteroidaan… {percent} %',
  genererSousTitres: 'Luo tekstitys',

  // ModelDialog.tsx
  transcriptionActivee: 'Litterointi otettu käyttöön',
  activerTranscription: 'Ota litterointi käyttöön',
  activerTranscriptionDescription:
    'Tekstitys luodaan tietokoneellasi. Videoitasi ei koskaan lähetetä verkkoon.',
  continuerArrierePlan: 'Jatka taustalla',
  annulerTelechargement: 'Peruuta lataus',
  plusTard: 'Myöhemmin',
  telechargerTaille: 'Lataa ({size})',
  modeleUneFois:
    'Whisper-puheentunnistusmalli (OpenAI, avoin lähdekoodi) ladataan vain kerran, minkä jälkeen kaikki toimii ilman verkkoyhteyttä.',
  modeleLangue:
    'Kieli tunnistetaan automaattisesti, ja tekstitystä voi muokata ja viedä .srt-muodossa.',
  modeleDuree: '5 minuutin video litteroidaan muutamassa minuutissa tietokoneesta riippuen.',
  telechargementModele: 'Ladataan mallia',
  telechargementAvancement: 'Ladataan… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video arkistoitu', other: '{count} videota arkistoitu' },
  videosDesarchivees: {
    one: 'Video palautettu arkistosta',
    other: '{count} videota palautettu arkistosta',
  },
  videosSupprimees: { one: 'Video poistettu', other: '{count} videota poistettu' },
  videoRenommee: 'Video nimetty uudelleen',
  videoDupliquee: 'Video monistettu',
  fermer: 'Sulje',
  enregistrer: 'Tallenna',
  renommerVideo: 'Nimeä video uudelleen',
  titre: 'Otsikko',
  deplacerVersDossier: 'Siirrä kansioon',
  nbVideosADeplacer: { one: '{count} video', other: '{count} videota' },
  deplaceVers: 'Siirretty kansioon ”{name}”',
  retireDuDossier: 'Poistettu kansiosta',
  deplacer: 'Siirrä',
  dossier: 'Kansio',
  aucunDossier: 'Ei kansiota',
  creerDossierDabord: 'Luo ensin kansio valitsemalla ”Uusi kansio”.',
  supprimerVideo: 'Poistetaanko ”{title}”?',
  supprimerVideos: { one: 'Poistetaanko {count} video?', other: 'Poistetaanko {count} videota?' },
  supprimerDescription: 'Video pysyy roskakorissa 30 päivää ennen pysyvää poistoa.',
  nouveauDossier: 'Uusi kansio',
  nomDossier: 'Kansion nimi',
  creer: 'Luo',
  dossierCree: 'Kansio luotu',
} satisfies Catalog['composants']
