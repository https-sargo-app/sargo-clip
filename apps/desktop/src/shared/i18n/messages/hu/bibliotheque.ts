import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Saját könyvtár',
  nouveauDossier: 'Új mappa',
  nouvelleVideo: 'Új videó',
  contenus: 'Tartalom',
  videos: 'Videók',
  archives: 'Archívum',
  capturesEcran: 'Képernyőképek',
  corbeille: 'Kuka',
  nbVideos: { one: '{count} videó', other: '{count} videó' },
  videosImportees: { one: 'Videó importálva', other: '{count} videó importálva' },
  formatNonPrisEnCharge: 'Nem támogatott formátum: {fichiers}',
  dossiers: 'Mappák',
  filtrerParTag: 'Szűrés címke szerint',
  toutesMesVideos: 'Összes videóm',
  videArchivesTitre: 'Nincs archivált videó',
  videArchivesTexte:
    'Az archivált videók a hivatkozásukon keresztül elérhetők maradnak, de nem zsúfolják a könyvtárat.',
  videFiltreTitre: 'Nem található videó',
  videFiltreTexte: 'Próbáljon másik szűrőt vagy keresést.',
  videTitre: 'Még nincs videó',
  videTexte:
    'A felvételek itt jelennek meg, amint elkészülnek. Videófájlt is húzhat erre az oldalra.',
  actionsGroupees: 'Csoportos műveletek',
  selectionnees: { one: '{count} kijelölve', other: '{count} kijelölve' },
  deplacer: 'Áthelyezés',
  archiver: 'Archiválás',
  supprimer: 'Törlés',
  annulerSelection: 'Kijelölés megszüntetése',
} satisfies Catalog['bibliotheque']
