import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Peruuta',
  termine: 'Valmis',
  fermer: 'Sulje',
  camera: 'Kamera',
  apercuCamera: 'Kameran esikatselu',
  niveauMicro: 'Mikrofonin taso',
  notesOrateur: 'Puhujan muistiinpanot',
  couleurLibre: 'Mukautettu väri',
  aucuneCamera: 'Kameraa ei löytynyt',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Sumennettavat alueet',
  flouChoisirZones: 'Valitse sumennettavat alueet',
  zoneFloutee: 'Sumennettu alue',
  retirerZoneFloutee: 'Poista sumennettu alue {number}',
  flouMaximum: { one: 'Enintään {count} alue', other: 'Enintään {count} aluetta' },
  flouConsigne: 'Valitse sumennettavat alueet vetämällä',
  toutEffacer: 'Tyhjennä kaikki',

  // Bubble.tsx
  bulleTitre: 'Kamerakupla',
  afficherCamera: 'Näytä kamera',
  tailleEtFormeBulle: 'Kuplan koko ja muoto',
  tailleBulle: 'Kuplan koko',
  reglagesCamera: 'Kameran asetukset',
  fermerPanneauCamera: 'Sulje kamerapaneeli',
  forme: 'Muoto',
  filtre: 'Suodatin',
  arrierePlan: 'Tausta',
  aucunArrierePlan: 'Ei taustaa',
  flouLeger: 'Kevyt sumennus',
  flouFort: 'Voimakas sumennus',
  fondGrisClair: 'Vaaleanharmaa tausta',
  fondGris: 'Harmaa tausta',
  fondNoir: 'Musta tausta',
  imageArrierePlan: 'Taustakuva…',
  preparationDetourage: 'Valmistellaan taustan poistoa…',
  arrierePlansIndisponibles:
    'Taustat eivät ole käytettävissä tällä tietokoneella (vaatii grafiikkakiihdytyksen).',
  effetMiroir: 'Peilikuva',

  // CameraStage.tsx
  cameraSeule: 'Vain kamera',
  imageCamera: 'Kamerakuva',
  quitterPleinEcran: 'Poistu koko näytön tilasta',
  pleinEcran: 'Koko näyttö',

  // Controls.tsx
  controlesEnregistrement: 'Nauhoituksen säätimet',
  arreterEtTerminer: 'Pysäytä ja lopeta',
  reprendre: 'Jatka',
  pause: 'Tauko',
  revenirEtRogner: 'Palaa taaksepäin ja lyhennä',
  dureeEnregistree: 'Nauhoitettu aika',
  microMuetDetail: 'Ääntä ei havaittu: tarkista, ettei mikrofonia ole mykistetty tai irrotettu.',
  microMuet: 'Mikrofoni mykistetty?',
  ajouterRepere: 'Lisää merkki',
  ajouterRepereRaccourci: 'Lisää merkki ({keys})',
  repereAjoute: 'Merkki {number} lisätty',
  dessinerEcran: 'Piirrä näytölle',
  recommencer: 'Aloita alusta',
  annulerEtSupprimer: 'Peruuta ja poista',

  // Draw.tsx
  dessinEcran: 'Piirtäminen näytölle',
  outilsDessin: 'Piirtotyökalut',

  // Notes.tsx
  notes: 'Muistiinpanot',
  terminer: 'Valmis',
  modifier: 'Muokkaa',
  fermerNotes: 'Sulje muistiinpanot',
  texteNotes: 'Muistiinpanojen teksti',
  notesExemple:
    '# Johdanto\nKirjoita muistiinpanosi tähän. Rivistä, joka alkaa merkillä #, tulee otsikko.',
  aucuneNote: 'Ei muistiinpanoja. Kirjoita ne valitsemalla ”Muokkaa”.',
  pauseDefilement: 'Keskeytä vieritys',
  lancerDefilement: 'Aloita vieritys',
  vitesse: 'Nopeus',
  vitesseDefilement: 'Vieritysnopeus',

  // Ready.tsx
  videoPrete: 'Videosi on valmis',
  enregistreeLocalement: 'Tallennettu tälle tietokoneelle MP4-muodossa.',
  afficherDansDossier: 'Näytä kansiossa',
  ouvrirVideo: 'Avaa video',
  partager: 'Jaa',
  refaireEnregistrement: 'Nauhoita uudelleen',
  finalisation: 'Viimeistellään videota…',
  conversionLocale: 'Muunnetaan MP4-muotoon tällä tietokoneella.',
  conversionVideo: 'Videon muunnos',

  // RecordZone.tsx
  choisirZone: 'Valitse nauhoitettava alue',
  zoneConsigne: 'Valitse nauhoitettava alue vetämällä',

  // Studio.tsx
  fondStudio: 'Studion tausta',
  choisirFenetre: 'Valitse nauhoitettava ikkuna',
  choisirFenetreNommee: 'Valitse ”{name}”',
  enregistrerFenetreNommee: 'Nauhoita ikkuna ”{name}”',
  fenetresOuvertes: 'Avoimet ikkunat',
  rechercheFenetres: 'Etsitään ikkunoita…',
  fenetreConsigne: 'Vie osoitin ikkunan päälle ja nauhoita se napsauttamalla',
  fenetreChoisie: 'Valittu ikkuna',

  // Trim.tsx
  secondesRognees: '{seconds} s lyhennetty',
  retablir: 'Palauta',
  reprendreEnregistrement: 'Jatka nauhoitusta',
  rognerFin: 'Lyhennä nauhoituksen loppua',
  dureeARogner: 'Lyhennettävä kesto',
  quitter: 'Sulje',
  rognerResume: 'lyhennetään · palautettavissa nauhoituksen loppuun asti',
  rogner: 'Lyhennä',
} satisfies Catalog['enregistreur']
