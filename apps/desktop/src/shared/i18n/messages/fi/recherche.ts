import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'otsikko',
  trouveTag: 'tunniste',
  trouveChapitre: 'luku',
  trouveTranscription: 'litterointi',

  // SearchDialog.tsx — dialog
  rechercher: 'Hae',
  placeholder: 'Hae videoita, kansioita ja litterointeja',
  effacer: 'Tyhjennä',
  fermer: 'Sulje',
  filtreTout: 'Kaikki',
  filtreVideos: 'Videot',
  filtreDossiers: 'Kansiot',
  resultats: 'Tulokset',
  videos: 'Videot',
  recentes: 'Viimeisimmät',
  dossiers: 'Kansiot',
  dossierNbVideos: { one: 'Kansio · {count} video', other: 'Kansio · {count} videota' },
  aucunResultat: 'Ei tuloksia haulla ”{query}”',
  aucunResultatAide:
    'Haku kattaa otsikot, kansiot, luvut, #tunnisteet ja videoissa puhutun tekstin.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'liiku',
  ouvrir: 'avaa',
  lireAuMoment: 'toista osumakohdasta',
  fermerRaccourci: 'sulje',
} satisfies Catalog['recherche']
