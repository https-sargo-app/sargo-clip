import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: 'הקלטת הסרטון הראשון שלך',
  premiereVideoTexte: 'מציגים את המסך ומסבירים בקול. הכול נשאר במחשב שלך.',
  enregistrerVideo: 'הקלטת סרטון',
  importerVideo: 'ייבוא סרטון',
  videosImportees: {
    one: '{count} סרטון יובא',
    two: '{count} סרטונים יובאו',
    other: '{count} סרטונים יובאו',
  },
  formatNonPrisEnCharge: 'פורמט לא נתמך: {fichiers}',
  dernieresVideos: 'הסרטונים האחרונים שלך',
  lireVideo: 'הפעלת "{title}"',
  bienDemarrer: 'צעדים ראשונים',
  etapesFaites: '{fait} / {total}',
  progression: 'התקדמות',
  etapeFaite: '(בוצע)',
  etapeAFaire: '(טרם בוצע)',
  etapeInstaller: 'התקנת Sargo Clip',
  etapeInstallerAide: 'זהו, ברוכים הבאים!',
  etapeEnregistrer: 'הקלטת סרטון',
  etapeEnregistrerAide: 'דקה אחת מספיקה כדי להתחיל',
  etapeRanger: 'העברת סרטון לתיקייה',
  etapeRangerAide: 'כדי למצוא את הסרטונים בקלות',
  etapeRevoir: 'צפייה חוזרת בסרטון',
  etapeRevoirAide: 'ההיסטוריה שומרת את המקום שבו עצרת',
} satisfies Catalog['accueil']
