import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Dzisiaj',
  hier: 'Wczoraj',
  ajouteesRecemment: 'Ostatnio dodane',
  enregistree: 'Nagrano {quand}',
  ajoutee: 'Dodano {quand}',
  vueEnEntier: 'Obejrzano w całości',
  arreteeA: 'Zatrzymano na {position} z {duree}',
  pasEncoreVue: 'Jeszcze nieobejrzany',
  reprendre: 'Wznów',
  revoir: 'Obejrzyj ponownie',
  lire: 'Odtwórz',
  retirer: 'Usuń „{title}”',
  maBibliotheque: 'Moja biblioteka',
  historique: 'Historia',
  aRegarderPlusTard: 'Do obejrzenia',
  effacerHistorique: 'Wyczyść historię',
  videHistoriqueTitre: 'Brak ostatnio oglądanych filmów',
  videHistoriqueTexte:
    'Otwierane filmy pojawiają się tutaj wraz z miejscem, w którym przerwano oglądanie.',
  videPlusTardTitre: 'Na razie nic do obejrzenia',
  videPlusTardTexte: 'Dodaj film z jego menu „…”, aby później znaleźć go tutaj.',
} satisfies Catalog['historique']
