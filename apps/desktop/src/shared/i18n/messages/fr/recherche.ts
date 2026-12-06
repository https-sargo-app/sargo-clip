/** Recherche globale ⌘K / Ctrl+K (SearchDialog.tsx). */
export default {
  // SearchDialog.tsx — où la vidéo a été trouvée (assemblés en liste : « Titre et tag »)
  trouveTitre: 'titre',
  trouveTag: 'tag',
  trouveChapitre: 'chapitre',
  trouveTranscription: 'transcription',

  // SearchDialog.tsx — dialogue
  rechercher: 'Rechercher',
  placeholder: 'Rechercher des vidéos, dossiers et transcriptions',
  effacer: 'Effacer',
  fermer: 'Fermer',
  filtreTout: 'Tout',
  filtreVideos: 'Vidéos',
  filtreDossiers: 'Dossiers',
  resultats: 'Résultats',
  videos: 'Vidéos',
  recentes: 'Récentes',
  dossiers: 'Dossiers',
  dossierNbVideos: { one: 'Dossier · {count} vidéo', other: 'Dossier · {count} vidéos' },
  aucunResultat: 'Aucun résultat pour « {query} »',
  aucunResultatAide:
    'La recherche porte sur les titres, les dossiers, les chapitres, les #tags et le texte prononcé dans les vidéos.',

  // SearchDialog.tsx — raccourcis clavier en pied de dialogue
  naviguer: 'naviguer',
  ouvrir: 'ouvrir',
  lireAuMoment: 'lire au moment trouvé',
  fermerRaccourci: 'fermer',
}
