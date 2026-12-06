import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    one: '{count} snímek',
    few: '{count} snímky',
    many: '{count} snímku',
    other: '{count} snímků',
  },
  nbAnnotations: {
    one: '{count} anotace',
    few: '{count} anotace',
    many: '{count} anotace',
    other: '{count} anotací',
  },
  captureSupprimee: 'Snímek přesunut do koše',
  aucuneCapture: 'Žádné snímky obrazovky',
  aucuneCaptureTexte:
    'Zachyťte část obrazovky, přidejte anotace a sdílejte obrázek jedním kliknutím.',
  prendreCapture: 'Pořídit snímek',
  ouRaccourci: 'nebo {keys}',
  supprimerCapture: 'Smazat „{title}“',
  supprimerCaptureTitre: 'Smazat tento snímek?',
  supprimerCaptureTexte: 'Obrázek se i s anotacemi přesune do koše v počítači.',
  annuler: 'Zrušit',
  supprimer: 'Smazat',

  // screens/capture/Zone.tsx
  choisirZone: 'Vyberte oblast k zachycení',
  glisserZone: 'Tažením vyberte oblast',
  toutEcran: 'Celá obrazovka',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Zpět na snímky',
  imageCopiee: 'Obrázek zkopírován do schránky',
  imageTelechargee: 'Obrázek stažen',
  telechargementEchoue: 'Stahování se nezdařilo.',
  echapRevenir: 'Esc – návrat do editoru',
  quitter: 'Ukončit',
  retourBibliotheque: 'Zpět do knihovny',
  enregistrementEnCours: 'Ukládání…',
  enregistree: 'Uloženo',
  afficherDossier: 'Zobrazit ve složce',
  telechargerPng: 'Stáhnout .png',
  copierImage: 'Kopírovat obrázek',
  outilsAnnotation: 'Nástroje anotací',
  couleur: 'Barva: {name}',
  annotations: 'Anotace',
  aucuneAnnotation: 'Vlevo vyberte nástroj a kreslete do obrázku. Rozmazání skryje citlivé údaje.',
  supprimerAnnotation: 'Smazat anotaci „{title}“',
  transformerVideo: 'Převést na video',
  transformerVideoTexte:
    'Okomentujte tento snímek nahlas: Sargo Clip zobrazí obrázek na celou obrazovku a otevře nahrávání.',
  commenterVideo: 'Okomentovat ve videu',
  nouvelleCapture: 'Nový snímek',
  texteAnnotation: 'Text anotace',
  votreTexte: 'Váš text',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Obrázek nelze načíst',
  canevasIndisponible: 'Plátno není k dispozici',
  exportImpossible: 'Obrázek nelze exportovat',
  bandeauInvitation: 'Stáhněte si ho zdarma: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Nahrávání se nepodařilo spustit.',
  enregistrementInterrompu: 'Nahrávání bylo přerušeno.',
} satisfies Catalog['capture']
