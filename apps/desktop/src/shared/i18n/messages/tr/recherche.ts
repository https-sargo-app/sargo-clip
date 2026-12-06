import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'başlık',
  trouveTag: 'etiket',
  trouveChapitre: 'bölüm',
  trouveTranscription: 'transkript',

  // SearchDialog.tsx — dialog
  rechercher: 'Ara',
  placeholder: 'Video, klasör ve transkript ara',
  effacer: 'Temizle',
  fermer: 'Kapat',
  filtreTout: 'Tümü',
  filtreVideos: 'Videolar',
  filtreDossiers: 'Klasörler',
  resultats: 'Sonuçlar',
  videos: 'Videolar',
  recentes: 'Son kullanılanlar',
  dossiers: 'Klasörler',
  dossierNbVideos: { one: 'Klasör · {count} video', other: 'Klasör · {count} video' },
  aucunResultat: 'Sonuç bulunamadı: “{query}”',
  aucunResultatAide:
    'Arama; başlıkları, klasörleri, bölümleri, #etiketleri ve videolarda söylenen sözleri kapsar.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'gezin',
  ouvrir: 'aç',
  lireAuMoment: 'bulunan yerden oynat',
  fermerRaccourci: 'kapat',
} satisfies Catalog['recherche']
