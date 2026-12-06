import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Zrušit',
  termine: 'Hotovo',
  fermer: 'Zavřít',
  camera: 'Kamera',
  apercuCamera: 'Náhled kamery',
  niveauMicro: 'Úroveň mikrofonu',
  notesOrateur: 'Poznámky řečníka',
  couleurLibre: 'Vlastní barva',
  aucuneCamera: 'Nebyla nalezena žádná kamera',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Oblasti k rozmazání',
  flouChoisirZones: 'Vyberte oblasti k rozmazání',
  zoneFloutee: 'Rozmazaná oblast',
  retirerZoneFloutee: 'Odebrat rozmazanou oblast {number}',
  flouMaximum: {
    one: 'Nejvýše {count} oblast',
    few: 'Nejvýše {count} oblasti',
    many: 'Nejvýše {count} oblasti',
    other: 'Nejvýše {count} oblastí',
  },
  flouConsigne: 'Tažením vyberte oblasti k rozmazání',
  toutEffacer: 'Vymazat vše',

  // Bubble.tsx
  bulleTitre: 'Bublina kamery',
  afficherCamera: 'Zobrazit kameru',
  tailleEtFormeBulle: 'Velikost a tvar bubliny',
  tailleBulle: 'Velikost bubliny',
  reglagesCamera: 'Nastavení kamery',
  fermerPanneauCamera: 'Zavřít panel kamery',
  forme: 'Tvar',
  filtre: 'Filtr',
  arrierePlan: 'Pozadí',
  aucunArrierePlan: 'Bez pozadí',
  flouLeger: 'Mírné rozmazání',
  flouFort: 'Silné rozmazání',
  fondGrisClair: 'Světle šedé pozadí',
  fondGris: 'Šedé pozadí',
  fondNoir: 'Černé pozadí',
  imageArrierePlan: 'Obrázek na pozadí…',
  preparationDetourage: 'Příprava odstranění pozadí…',
  arrierePlansIndisponibles:
    'Pozadí nejsou v tomto počítači k dispozici (je nutná grafická akcelerace).',
  effetMiroir: 'Zrcadlení',

  // CameraStage.tsx
  cameraSeule: 'Jen kamera',
  imageCamera: 'Obraz kamery',
  quitterPleinEcran: 'Ukončit celou obrazovku',
  pleinEcran: 'Celá obrazovka',

  // Controls.tsx
  controlesEnregistrement: 'Ovládání nahrávání',
  arreterEtTerminer: 'Zastavit a dokončit',
  reprendre: 'Pokračovat',
  pause: 'Pozastavit',
  revenirEtRogner: 'Vrátit se a oříznout',
  dureeEnregistree: 'Nahraný čas',
  microMuetDetail:
    'Není zachycen žádný zvuk: zkontrolujte, zda mikrofon není ztlumený nebo odpojený.',
  microMuet: 'Ztlumený mikrofon?',
  ajouterRepere: 'Přidat značku',
  ajouterRepereRaccourci: 'Přidat značku ({keys})',
  repereAjoute: 'Značka {number} přidána',
  dessinerEcran: 'Kreslit na obrazovku',
  recommencer: 'Začít znovu',
  annulerEtSupprimer: 'Zrušit a smazat',

  // Draw.tsx
  dessinEcran: 'Kreslení na obrazovku',
  outilsDessin: 'Nástroje kreslení',

  // Notes.tsx
  notes: 'Poznámky',
  terminer: 'Hotovo',
  modifier: 'Upravit',
  fermerNotes: 'Zavřít poznámky',
  texteNotes: 'Text poznámek',
  notesExemple: '# Úvod\nSem napište poznámky. Řádek, který začíná znakem #, se stane nadpisem.',
  aucuneNote: 'Žádné poznámky. Napíšete je pomocí „Upravit“.',
  pauseDefilement: 'Pozastavit posouvání',
  lancerDefilement: 'Spustit posouvání',
  vitesse: 'Rychlost',
  vitesseDefilement: 'Rychlost posouvání',

  // Ready.tsx
  videoPrete: 'Vaše video je připravené',
  enregistreeLocalement: 'Uloženo v tomto počítači ve formátu MP4.',
  afficherDansDossier: 'Zobrazit ve složce',
  ouvrirVideo: 'Otevřít video',
  partager: 'Sdílet',
  refaireEnregistrement: 'Nahrát znovu',
  finalisation: 'Dokončování videa…',
  conversionLocale: 'Převod do MP4 v tomto počítači.',
  conversionVideo: 'Převod videa',

  // RecordZone.tsx
  choisirZone: 'Vyberte oblast k nahrání',
  zoneConsigne: 'Tažením vyberte oblast k nahrání',

  // Studio.tsx
  fondStudio: 'Pozadí studia',
  choisirFenetre: 'Vyberte okno k nahrání',
  choisirFenetreNommee: 'Vybrat „{name}“',
  enregistrerFenetreNommee: 'Nahrát okno „{name}“',
  fenetresOuvertes: 'Otevřená okna',
  rechercheFenetres: 'Hledání oken…',
  fenetreConsigne: 'Najeďte na okno a kliknutím ho začněte nahrávat',
  fenetreChoisie: 'Vybrané okno',

  // Trim.tsx
  secondesRognees: 'Oříznuto {seconds} s',
  retablir: 'Obnovit',
  reprendreEnregistrement: 'Pokračovat v nahrávání',
  rognerFin: 'Oříznout konec nahrávky',
  dureeARogner: 'Délka k oříznutí',
  quitter: 'Zavřít',
  rognerResume: 'bude oříznuto · lze obnovit až do konce nahrávání',
  rogner: 'Oříznout',
} satisfies Catalog['enregistreur']
