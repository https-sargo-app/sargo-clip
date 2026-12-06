import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Zrušiť',
  termine: 'Hotovo',
  fermer: 'Zavrieť',
  camera: 'Kamera',
  apercuCamera: 'Náhľad kamery',
  niveauMicro: 'Úroveň mikrofónu',
  notesOrateur: 'Poznámky rečníka',
  couleurLibre: 'Vlastná farba',
  aucuneCamera: 'Nenašla sa žiadna kamera',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Oblasti na rozmazanie',
  flouChoisirZones: 'Vyberte oblasti na rozmazanie',
  zoneFloutee: 'Rozmazaná oblasť',
  retirerZoneFloutee: 'Odstrániť rozmazanú oblasť {number}',
  flouMaximum: {
    one: 'Najviac {count} oblasť',
    few: 'Najviac {count} oblasti',
    many: 'Najviac {count} oblasti',
    other: 'Najviac {count} oblastí',
  },
  flouConsigne: 'Ťahaním vyberte oblasti na rozmazanie',
  toutEffacer: 'Vymazať všetko',

  // Bubble.tsx
  bulleTitre: 'Bublina kamery',
  afficherCamera: 'Zobraziť kameru',
  tailleEtFormeBulle: 'Veľkosť a tvar bubliny',
  tailleBulle: 'Veľkosť bubliny',
  reglagesCamera: 'Nastavenia kamery',
  fermerPanneauCamera: 'Zavrieť panel kamery',
  forme: 'Tvar',
  filtre: 'Filter',
  arrierePlan: 'Pozadie',
  aucunArrierePlan: 'Bez pozadia',
  flouLeger: 'Mierne rozmazanie',
  flouFort: 'Silné rozmazanie',
  fondGrisClair: 'Svetlosivé pozadie',
  fondGris: 'Sivé pozadie',
  fondNoir: 'Čierne pozadie',
  imageArrierePlan: 'Obrázok na pozadí…',
  preparationDetourage: 'Príprava odstránenia pozadia…',
  arrierePlansIndisponibles:
    'Pozadia nie sú v tomto počítači k dispozícii (vyžaduje sa grafická akcelerácia).',
  effetMiroir: 'Zrkadlenie',

  // CameraStage.tsx
  cameraSeule: 'Iba kamera',
  imageCamera: 'Obraz kamery',
  quitterPleinEcran: 'Ukončiť celú obrazovku',
  pleinEcran: 'Celá obrazovka',

  // Controls.tsx
  controlesEnregistrement: 'Ovládanie nahrávania',
  arreterEtTerminer: 'Zastaviť a dokončiť',
  reprendre: 'Pokračovať',
  pause: 'Pozastaviť',
  revenirEtRogner: 'Vrátiť sa a orezať',
  dureeEnregistree: 'Nahraný čas',
  microMuetDetail:
    'Nezachytáva sa žiadny zvuk: skontrolujte, či mikrofón nie je stlmený alebo odpojený.',
  microMuet: 'Stlmený mikrofón?',
  ajouterRepere: 'Pridať značku',
  ajouterRepereRaccourci: 'Pridať značku ({keys})',
  repereAjoute: 'Značka {number} pridaná',
  dessinerEcran: 'Kresliť na obrazovku',
  recommencer: 'Začať odznova',
  annulerEtSupprimer: 'Zrušiť a odstrániť',

  // Draw.tsx
  dessinEcran: 'Kreslenie na obrazovku',
  outilsDessin: 'Nástroje kreslenia',

  // Notes.tsx
  notes: 'Poznámky',
  terminer: 'Hotovo',
  modifier: 'Upraviť',
  fermerNotes: 'Zavrieť poznámky',
  texteNotes: 'Text poznámok',
  notesExemple: '# Úvod\nSem napíšte poznámky. Riadok, ktorý začína znakom #, sa stane nadpisom.',
  aucuneNote: 'Žiadne poznámky. Napíšete ich cez „Upraviť“.',
  pauseDefilement: 'Pozastaviť posúvanie',
  lancerDefilement: 'Spustiť posúvanie',
  vitesse: 'Rýchlosť',
  vitesseDefilement: 'Rýchlosť posúvania',

  // Ready.tsx
  videoPrete: 'Vaše video je pripravené',
  enregistreeLocalement: 'Uložené v tomto počítači vo formáte MP4.',
  afficherDansDossier: 'Zobraziť v priečinku',
  ouvrirVideo: 'Otvoriť video',
  partager: 'Zdieľať',
  refaireEnregistrement: 'Nahrať znova',
  finalisation: 'Dokončuje sa video…',
  conversionLocale: 'Konverzia do MP4 v tomto počítači.',
  conversionVideo: 'Konverzia videa',

  // RecordZone.tsx
  choisirZone: 'Vyberte oblasť na nahrávanie',
  zoneConsigne: 'Ťahaním vyberte oblasť na nahrávanie',

  // Studio.tsx
  fondStudio: 'Pozadie štúdia',
  choisirFenetre: 'Vyberte okno na nahrávanie',
  choisirFenetreNommee: 'Vybrať „{name}“',
  enregistrerFenetreNommee: 'Nahrávať okno „{name}“',
  fenetresOuvertes: 'Otvorené okná',
  rechercheFenetres: 'Hľadajú sa okná…',
  fenetreConsigne: 'Podržte kurzor nad oknom a kliknutím ho začnite nahrávať',
  fenetreChoisie: 'Vybrané okno',

  // Trim.tsx
  secondesRognees: 'Orezané: {seconds} s',
  retablir: 'Obnoviť',
  reprendreEnregistrement: 'Pokračovať v nahrávaní',
  rognerFin: 'Orezať koniec nahrávky',
  dureeARogner: 'Dĺžka na orezanie',
  quitter: 'Zavrieť',
  rognerResume: 'sa oreže · obnoviť to môžete až do konca nahrávania',
  rogner: 'Orezať',
} satisfies Catalog['enregistreur']
