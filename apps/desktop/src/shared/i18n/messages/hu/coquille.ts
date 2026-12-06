import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Fő navigáció',
  accueil: 'Kezdőlap',
  maBibliotheque: 'Saját könyvtár',
  aRegarderPlusTard: 'Megnézés később',
  historique: 'Előzmények',
  reglages: 'Beállítások',
  miseAJourPrete: 'A frissítés kész',
  version: 'Verzió: {version}',
  redemarrer: 'Újraindítás',
  enregistrerVideo: 'Videó rögzítése',
  rechercher: 'Videók, mappák és átiratok keresése',
  aLInstant: 'épp most',
  erreurAutorisations:
    'A Sargo Clip nem fér hozzá a képernyőhöz, a kamerához vagy a mikrofonhoz. Ellenőrizze az engedélyeket.',
  erreurIntrouvable: 'A kiválasztott kamera vagy mikrofon nem található. Válasszon másikat.',
  erreurOccupe: 'A kamerát vagy a mikrofont már egy másik alkalmazás használja.',
  erreurDemarrage: 'A felvétel nem indult el.',
  erreurInconnue: 'Hiba történt. Próbálja újra egy kis idő múlva.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
