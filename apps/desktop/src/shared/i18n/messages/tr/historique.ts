import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Bugün',
  hier: 'Dün',
  ajouteesRecemment: 'Son eklenenler',
  enregistree: '{quand} kaydedildi',
  ajoutee: '{quand} eklendi',
  vueEnEntier: 'Sonuna kadar izlendi',
  arreteeA: '{position} / {duree} noktasında durduruldu',
  pasEncoreVue: 'Henüz izlenmedi',
  reprendre: 'Sürdür',
  revoir: 'Yeniden izle',
  lire: 'Oynat',
  retirer: 'Kaldır: “{title}”',
  maBibliotheque: 'Kitaplığım',
  historique: 'Geçmiş',
  aRegarderPlusTard: 'Daha sonra izle',
  effacerHistorique: 'Geçmişi temizle',
  videHistoriqueTitre: 'Yakın zamanda izlenen video yok',
  videHistoriqueTexte: 'Açtığınız videolar, kaldığınız yerle birlikte burada görünür.',
  videPlusTardTitre: 'Şimdilik izlenecek bir şey yok',
  videPlusTardTexte: 'Bir videoyu daha sonra burada bulmak için “…” menüsünden ekleyin.',
} satisfies Catalog['historique']
