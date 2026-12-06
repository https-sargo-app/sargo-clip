import type { Catalog } from '../../types'

export default {
  aujourdhui: 'היום',
  hier: 'אתמול',
  ajouteesRecemment: 'נוספו לאחרונה',
  enregistree: 'הוקלט {quand}',
  ajoutee: 'נוסף {quand}',
  vueEnEntier: 'נצפה במלואו',
  arreteeA: 'נעצר ב-{position} מתוך {duree}',
  pasEncoreVue: 'טרם נצפה',
  reprendre: 'המשך',
  revoir: 'צפייה חוזרת',
  lire: 'הפעלה',
  retirer: 'הסרת "{title}"',
  maBibliotheque: 'הספרייה שלי',
  historique: 'היסטוריה',
  aRegarderPlusTard: 'לצפייה בהמשך',
  effacerHistorique: 'ניקוי ההיסטוריה',
  videHistoriqueTitre: 'לא נצפו סרטונים לאחרונה',
  videHistoriqueTexte: 'הסרטונים שפתחת מופיעים כאן, עם המקום שבו עצרת.',
  videPlusTardTitre: 'אין כרגע מה לצפות',
  videPlusTardTexte: 'אפשר להוסיף סרטון מהתפריט "…" שלו כדי למצוא אותו כאן בהמשך.',
} satisfies Catalog['historique']
