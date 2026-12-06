import type { Catalog } from '../../types'

export default {
  premiereVideoTitre: 'Снимите свој први видео',
  premiereVideoTexte: 'Покажите екран и објасните наглас. Све остаје на вашем рачунару.',
  enregistrerVideo: 'Сними видео',
  importerVideo: 'Увези видео',
  videosImportees: {
    one: 'Увезен {count} видео',
    few: 'Увезена {count} видеа',
    other: 'Увезено {count} видеа',
  },
  formatNonPrisEnCharge: 'Формат није подржан: {fichiers}',
  dernieresVideos: 'Ваши најновији видео снимци',
  lireVideo: 'Пусти „{title}“',
  bienDemarrer: 'Први кораци',
  etapesFaites: '{fait} / {total}',
  progression: 'Напредак',
  etapeFaite: '(урађено)',
  etapeAFaire: '(треба урадити)',
  etapeInstaller: 'Инсталирајте Sargo Clip',
  etapeInstallerAide: 'Готово, добро дошли!',
  etapeEnregistrer: 'Снимите видео',
  etapeEnregistrerAide: 'Минут је довољан за почетак',
  etapeRanger: 'Сместите видео у фасциклу',
  etapeRangerAide: 'Да бисте лако пронашли своје видео снимке',
  etapeRevoir: 'Поново погледајте видео',
  etapeRevoirAide: 'Историја памти где сте стали',
} satisfies Catalog['accueil']
