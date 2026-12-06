import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Καμία',
  flouZones: { one: '{count} περιοχή', other: '{count} περιοχές' },

  // shared/share.ts
  nomVideoDefaut: 'Βίντεο',
  fichierExtrait: 'απόσπασμα',
  fichierCarre: 'τετράγωνο',
  fichierSousTitres: 'υπότιτλοι',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Επιλογή',
  outilFleche: 'Βέλος',
  outilCadre: 'Πλαίσιο',
  outilTexte: 'Κείμενο',
  outilNumero: 'Αριθμός',
  outilFlou: 'Θάμπωμα',
  outilSurligner: 'Επισήμανση',
  couleurCaptureRouge: 'κόκκινο',
  couleurCaptureBleu: 'μπλε',
  couleurCaptureJaune: 'κίτρινο',
  couleurCaptureNoir: 'μαύρο',
  annotationFleche: 'Βέλος',
  annotationCadre: 'Πλαίσιο',
  annotationRectangle: 'Ορθογώνιο',
  annotationSurlignage: 'Επισήμανση',
  annotationSurligneur: 'Μαρκαδόρος',
  annotationZoneMasquee: 'Κρυφή περιοχή',
  annotationFlouDetail: 'Θάμπωμα · δυσανάγνωστο στην εξαγόμενη εικόνα',
  annotationTexteVide: 'Κενό κείμενο',
  annotationTexte: 'Κείμενο',
  annotationNumeroTitre: 'Αριθμός {n}',
  annotationNumero: 'Αριθμός',
  titreCapture: 'Στιγμιότυπο {date} στις {time}',

  // shared/drawing.ts
  dessinStylo: 'Στυλό',
  dessinFleche: 'Βέλος',
  dessinGomme: 'Γόμα',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Κόκκινο',
  couleurNoir: 'Μαύρο',
  couleurBlanc: 'Λευκό',
  couleurGris: 'Γκρι',
  couleurGrisClair: 'Ανοιχτό γκρι',

  // shared/backdrop.ts
  fondCraie: 'Κιμωλία',
  fondPapier: 'Χαρτί',
  fondArdoise: 'Σχιστόλιθος',
  fondBraise: 'Θράκα',
  fondTrame: 'Ύφανση',
  fondCiel: 'Ουρανός',
  fondAcier: 'Ατσάλι',
  fondPeche: 'Ροδάκινο',
  fondNuit: 'Νύχτα',

  // shared/bubble.ts
  formeRond: 'Στρογγυλό',
  formeCarre: 'Τετράγωνο',
  formePaysage: 'Οριζόντιο',
  formePortrait: 'Κατακόρυφο',
  filtreAucun: 'Κανένα',
  filtreLumineux: 'Φωτεινό',
  filtreChaud: 'Θερμό',
  filtreFroid: 'Ψυχρό',
  filtreNoirEtBlanc: 'Ασπρόμαυρο',

  // shared/titles.ts
  titreEnregistrement: 'Εγγραφή {date} στις {time}',

  // shared/brand.ts
  mentionCredit: 'Δημιουργήθηκε από τη Sargo Digital',
  mentionAppel: 'Κατεβάστε το δικό σας δωρεάν',

  // shared/chapters.ts
  repere: 'Σημάδι {n}',
  chapitreSansTitre: 'Χωρίς τίτλο',
  chapitreIntroduction: 'Εισαγωγή',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Γαλλικά',
  langueEn: 'Αγγλικά',
  langueEs: 'Ισπανικά',
  langueDe: 'Γερμανικά',
  langueIt: 'Ιταλικά',
  languePt: 'Πορτογαλικά',
  langueNl: 'Ολλανδικά',
  langueAr: 'Αραβικά',
} satisfies Catalog['commun']
