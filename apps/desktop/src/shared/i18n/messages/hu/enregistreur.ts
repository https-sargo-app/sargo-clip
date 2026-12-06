import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Mégse',
  termine: 'Kész',
  fermer: 'Bezárás',
  camera: 'Kamera',
  apercuCamera: 'Kamera előnézete',
  niveauMicro: 'Mikrofonszint',
  notesOrateur: 'Előadói jegyzetek',
  couleurLibre: 'Egyéni szín',
  aucuneCamera: 'Nem található kamera',
  pourcentage: '{value}%',
  secondes: '{seconds} mp',

  // Blur.tsx
  flouTitre: 'Elmosandó területek',
  flouChoisirZones: 'Elmosandó területek kiválasztása',
  zoneFloutee: 'Elmosott terület',
  retirerZoneFloutee: '{number}. elmosott terület eltávolítása',
  flouMaximum: { one: 'Legfeljebb {count} terület', other: 'Legfeljebb {count} terület' },
  flouConsigne: 'Húzással jelölje ki az elmosandó területeket',
  toutEffacer: 'Összes törlése',

  // Bubble.tsx
  bulleTitre: 'Kamerabuborék',
  afficherCamera: 'Kamera megjelenítése',
  tailleEtFormeBulle: 'Buborék mérete és alakja',
  tailleBulle: 'Buborék mérete',
  reglagesCamera: 'Kamerabeállítások',
  fermerPanneauCamera: 'Kamerapanel bezárása',
  forme: 'Alak',
  filtre: 'Szűrő',
  arrierePlan: 'Háttér',
  aucunArrierePlan: 'Nincs háttér',
  flouLeger: 'Enyhe elmosás',
  flouFort: 'Erős elmosás',
  fondGrisClair: 'Világosszürke háttér',
  fondGris: 'Szürke háttér',
  fondNoir: 'Fekete háttér',
  imageArrierePlan: 'Háttérkép…',
  preparationDetourage: 'Háttérleválasztás előkészítése…',
  arrierePlansIndisponibles:
    'A hátterek nem érhetők el ezen a számítógépen (grafikus gyorsítás szükséges).',
  effetMiroir: 'Tükrözés',

  // CameraStage.tsx
  cameraSeule: 'Csak kamera',
  imageCamera: 'Kamerakép',
  quitterPleinEcran: 'Kilépés a teljes képernyőből',
  pleinEcran: 'Teljes képernyő',

  // Controls.tsx
  controlesEnregistrement: 'Felvételvezérlők',
  arreterEtTerminer: 'Leállítás és befejezés',
  reprendre: 'Folytatás',
  pause: 'Szünet',
  revenirEtRogner: 'Visszalépés és levágás',
  dureeEnregistree: 'Rögzített időtartam',
  microMuetDetail: 'Nincs hang: ellenőrizze, hogy a mikrofon nincs-e lenémítva vagy kihúzva.',
  microMuet: 'Néma a mikrofon?',
  ajouterRepere: 'Jelölő hozzáadása',
  ajouterRepereRaccourci: 'Jelölő hozzáadása ({keys})',
  repereAjoute: '{number}. jelölő hozzáadva',
  dessinerEcran: 'Rajzolás a képernyőre',
  recommencer: 'Újrakezdés',
  annulerEtSupprimer: 'Megszakítás és törlés',

  // Draw.tsx
  dessinEcran: 'Rajzolás a képernyőn',
  outilsDessin: 'Rajzeszközök',

  // Notes.tsx
  notes: 'Jegyzetek',
  terminer: 'Kész',
  modifier: 'Szerkesztés',
  fermerNotes: 'Jegyzetek bezárása',
  texteNotes: 'Jegyzetek szövege',
  notesExemple: '# Bevezetés\nÍrja ide a jegyzeteit. A # jellel kezdődő sorból címsor lesz.',
  aucuneNote: 'Nincsenek jegyzetek. A megírásukhoz válassza a „Szerkesztés” lehetőséget.',
  pauseDefilement: 'Görgetés szüneteltetése',
  lancerDefilement: 'Görgetés indítása',
  vitesse: 'Sebesség',
  vitesseDefilement: 'Görgetési sebesség',

  // Ready.tsx
  videoPrete: 'Elkészült a videó',
  enregistreeLocalement: 'Mentve erre a számítógépre, MP4 formátumban.',
  afficherDansDossier: 'Megjelenítés a mappában',
  ouvrirVideo: 'Videó megnyitása',
  partager: 'Megosztás',
  refaireEnregistrement: 'Új felvétel',
  finalisation: 'Videó véglegesítése…',
  conversionLocale: 'Konvertálás MP4 formátumba ezen a számítógépen.',
  conversionVideo: 'Videó konvertálása',

  // RecordZone.tsx
  choisirZone: 'A rögzítendő terület kiválasztása',
  zoneConsigne: 'Húzással jelölje ki a rögzítendő területet',

  // Studio.tsx
  fondStudio: 'Stúdióháttér',
  choisirFenetre: 'A rögzítendő ablak kiválasztása',
  choisirFenetreNommee: '„{name}” kiválasztása',
  enregistrerFenetreNommee: '„{name}” ablak rögzítése',
  fenetresOuvertes: 'Megnyitott ablakok',
  rechercheFenetres: 'Ablakok keresése…',
  fenetreConsigne: 'Vigye az egeret egy ablak fölé, majd kattintson a rögzítéséhez',
  fenetreChoisie: 'Kiválasztott ablak',

  // Trim.tsx
  secondesRognees: '{seconds} mp levágva',
  retablir: 'Visszaállítás',
  reprendreEnregistrement: 'Felvétel folytatása',
  rognerFin: 'A felvétel végének levágása',
  dureeARogner: 'Levágandó időtartam',
  quitter: 'Kilépés',
  rognerResume: 'levágásra kerül · a felvétel végéig visszaállítható',
  rogner: 'Levágás',
} satisfies Catalog['enregistreur']
