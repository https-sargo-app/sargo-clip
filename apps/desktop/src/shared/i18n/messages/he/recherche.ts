import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'כותרת',
  trouveTag: 'תגית',
  trouveChapitre: 'פרק',
  trouveTranscription: 'תמליל',

  // SearchDialog.tsx — dialog
  rechercher: 'חיפוש',
  placeholder: 'חיפוש סרטונים, תיקיות ותמלילים',
  effacer: 'ניקוי',
  fermer: 'סגירה',
  filtreTout: 'הכול',
  filtreVideos: 'סרטונים',
  filtreDossiers: 'תיקיות',
  resultats: 'תוצאות',
  videos: 'סרטונים',
  recentes: 'אחרונים',
  dossiers: 'תיקיות',
  dossierNbVideos: {
    one: 'תיקייה · {count} סרטון',
    two: 'תיקייה · {count} סרטונים',
    other: 'תיקייה · {count} סרטונים',
  },
  aucunResultat: 'אין תוצאות עבור "{query}"',
  aucunResultatAide: 'החיפוש כולל כותרות, תיקיות, פרקים, #תגיות והטקסט המדובר בסרטונים.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'ניווט',
  ouvrir: 'פתיחה',
  lireAuMoment: 'הפעלה מהרגע שנמצא',
  fermerRaccourci: 'סגירה',
} satisfies Catalog['recherche']
