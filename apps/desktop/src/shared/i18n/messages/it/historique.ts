import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Oggi',
  hier: 'Ieri',
  ajouteesRecemment: 'Aggiunti di recente',
  enregistree: 'Registrato {quand}',
  ajoutee: 'Aggiunto {quand}',
  vueEnEntier: 'Visto per intero',
  arreteeA: 'Interrotto a {position} di {duree}',
  pasEncoreVue: 'Non ancora visto',
  reprendre: 'Riprendi',
  revoir: 'Riguarda',
  lire: 'Riproduci',
  retirer: 'Rimuovi «{title}»',
  maBibliotheque: 'La mia libreria',
  historique: 'Cronologia',
  aRegarderPlusTard: 'Guarda più tardi',
  effacerHistorique: 'Cancella cronologia',
  videHistoriqueTitre: 'Nessun video visto di recente',
  videHistoriqueTexte:
    'I video che apri compaiono qui, con il punto in cui hai interrotto la visione.',
  videPlusTardTitre: 'Niente da guardare per ora',
  videPlusTardTexte: 'Aggiungi un video dal suo menu «…» per ritrovarlo qui più tardi.',
} satisfies Catalog['historique']
