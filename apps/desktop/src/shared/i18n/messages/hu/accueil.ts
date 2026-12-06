import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: 'Rögzítse első videóját',
  premiereVideoTexte:
    'Mutassa meg a képernyőjét, és magyarázzon hangosan. Minden a számítógépén marad.',
  enregistrerVideo: 'Videó rögzítése',
  importerVideo: 'Videó importálása',
  videosImportees: { one: 'Videó importálva', other: '{count} videó importálva' },
  formatNonPrisEnCharge: 'Nem támogatott formátum: {fichiers}',
  dernieresVideos: 'Legutóbbi videók',
  lireVideo: '„{title}” lejátszása',
  bienDemarrer: 'Első lépések',
  etapesFaites: '{fait} / {total}',
  progression: 'Haladás',
  etapeFaite: '(kész)',
  etapeAFaire: '(teendő)',
  etapeInstaller: 'A Sargo Clip telepítése',
  etapeInstallerAide: 'Kész, üdvözöljük!',
  etapeEnregistrer: 'Videó rögzítése',
  etapeEnregistrerAide: 'Egy perc elég a kezdéshez',
  etapeRanger: 'Videó mappába helyezése',
  etapeRangerAide: 'Hogy könnyen megtalálja a videóit',
  etapeRevoir: 'Videó újranézése',
  etapeRevoirAide: 'Az előzmények megjegyzik, hol hagyta abba',
} satisfies Catalog['accueil']
