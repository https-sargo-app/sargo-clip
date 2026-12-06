import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    one: '{count} snimka zaslona',
    few: '{count} snimke zaslona',
    other: '{count} snimaka zaslona',
  },
  nbAnnotations: { one: '{count} anotacija', few: '{count} anotacije', other: '{count} anotacija' },
  captureSupprimee: 'Snimka zaslona premještena u smeće',
  aucuneCapture: 'Nema snimaka zaslona',
  aucuneCaptureTexte: 'Snimite dio zaslona, dodajte anotacije i podijelite sliku jednim klikom.',
  prendreCapture: 'Snimi zaslon',
  ouRaccourci: 'ili {keys}',
  supprimerCapture: 'Izbriši „{title}“',
  supprimerCaptureTitre: 'Izbrisati ovu snimku zaslona?',
  supprimerCaptureTexte: 'Slika se premješta u smeće računala, zajedno s anotacijama.',
  annuler: 'Odustani',
  supprimer: 'Izbriši',

  // screens/capture/Zone.tsx
  choisirZone: 'Odaberite područje za snimanje',
  glisserZone: 'Povucite da biste odabrali područje',
  toutEcran: 'Cijeli zaslon',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Natrag na snimke zaslona',
  imageCopiee: 'Slika kopirana u međuspremnik',
  imageTelechargee: 'Slika preuzeta',
  telechargementEchoue: 'Preuzimanje nije uspjelo.',
  echapRevenir: 'Esc za povratak u uređivač',
  quitter: 'Izađi',
  retourBibliotheque: 'Natrag u biblioteku',
  enregistrementEnCours: 'Spremanje…',
  enregistree: 'Spremljeno',
  afficherDossier: 'Prikaži u mapi',
  telechargerPng: 'Preuzmi .png',
  copierImage: 'Kopiraj sliku',
  outilsAnnotation: 'Alati za anotacije',
  couleur: 'Boja: {name}',
  annotations: 'Anotacije',
  aucuneAnnotation:
    'Odaberite alat slijeva, a zatim crtajte po slici. Zamućenje skriva osjetljive podatke.',
  supprimerAnnotation: 'Izbriši anotaciju „{title}“',
  transformerVideo: 'Pretvori u videozapis',
  transformerVideoTexte:
    'Objasnite ovu snimku zaslona naglas: Sargo Clip prikazuje sliku preko cijelog zaslona i otvara snimač.',
  commenterVideo: 'Komentiraj u videozapisu',
  nouvelleCapture: 'Nova snimka zaslona',
  texteAnnotation: 'Tekst anotacije',
  votreTexte: 'Vaš tekst',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Čitanje nije moguće',
  canevasIndisponible: 'Platno nije dostupno',
  exportImpossible: 'Izvoz nije moguć',
  bandeauInvitation: 'Preuzmite svoj besplatno: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Snimanje se nije moglo pokrenuti.',
  enregistrementInterrompu: 'Snimanje je prekinuto.',
} satisfies Catalog['capture']
