import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Yok',
  flouZones: { one: '{count} alan', other: '{count} alan' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'kesit',
  fichierCarre: 'kare',
  fichierSousTitres: 'altyazılar',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Seçim',
  outilFleche: 'Ok',
  outilCadre: 'Çerçeve',
  outilTexte: 'Metin',
  outilNumero: 'Numara',
  outilFlou: 'Bulanıklık',
  outilSurligner: 'Vurgula',
  couleurCaptureRouge: 'kırmızı',
  couleurCaptureBleu: 'mavi',
  couleurCaptureJaune: 'sarı',
  couleurCaptureNoir: 'siyah',
  annotationFleche: 'Ok',
  annotationCadre: 'Çerçeve',
  annotationRectangle: 'Dikdörtgen',
  annotationSurlignage: 'Vurgu',
  annotationSurligneur: 'Fosforlu kalem',
  annotationZoneMasquee: 'Gizlenen alan',
  annotationFlouDetail: 'Bulanıklık · dışa aktarılan görüntüde okunamaz',
  annotationTexteVide: 'Boş metin',
  annotationTexte: 'Metin',
  annotationNumeroTitre: 'Numara {n}',
  annotationNumero: 'Numara',
  titreCapture: 'Ekran görüntüsü {date} {time}',

  // shared/drawing.ts
  dessinStylo: 'Kalem',
  dessinFleche: 'Ok',
  dessinGomme: 'Silgi',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Kırmızı',
  couleurNoir: 'Siyah',
  couleurBlanc: 'Beyaz',
  couleurGris: 'Gri',
  couleurGrisClair: 'Açık gri',

  // shared/backdrop.ts
  fondCraie: 'Tebeşir',
  fondPapier: 'Kâğıt',
  fondArdoise: 'Arduvaz',
  fondBraise: 'Köz',
  fondTrame: 'Doku',
  fondCiel: 'Gökyüzü',
  fondAcier: 'Çelik',
  fondPeche: 'Şeftali',
  fondNuit: 'Gece',

  // shared/bubble.ts
  formeRond: 'Yuvarlak',
  formeCarre: 'Kare',
  formePaysage: 'Yatay',
  formePortrait: 'Dikey',
  filtreAucun: 'Yok',
  filtreLumineux: 'Parlak',
  filtreChaud: 'Sıcak',
  filtreFroid: 'Soğuk',
  filtreNoirEtBlanc: 'Siyah beyaz',

  // shared/titles.ts
  titreEnregistrement: 'Kayıt {date} {time}',

  // shared/brand.ts
  mentionCredit: 'Sargo Digital tarafından oluşturuldu',
  mentionAppel: 'Siz de ücretsiz indirin',

  // shared/chapters.ts
  repere: 'İşaret {n}',
  chapitreSansTitre: 'Başlıksız',
  chapitreIntroduction: 'Giriş',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Fransızca',
  langueEn: 'İngilizce',
  langueEs: 'İspanyolca',
  langueDe: 'Almanca',
  langueIt: 'İtalyanca',
  languePt: 'Portekizce',
  langueNl: 'Felemenkçe',
  langueAr: 'Arapça',
} satisfies Catalog['commun']
