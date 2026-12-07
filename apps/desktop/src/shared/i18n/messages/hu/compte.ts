import type { Catalog } from '../../types'

export default {
  titre: 'Hozza létre ingyenes fiókját',
  description:
    'Elkészültek az első videói. Ha folytatni szeretné a felvételt, hozzon létre egy fiókot: ingyenes, és csak egy percig tart.',
  email: 'E-mail-cím',
  nom: 'Név',
  profil: 'A Sargo Clip használata',
  profilEntreprise: 'Céges célra',
  profilPersonnel: 'Magáncélra',
  entreprise: 'Cég',
  consentement: 'Kérem a Sargo Digital híreit e-mailben',
  confidentialite:
    'Videói a számítógépén maradnak. A Sargo Digital csak ezeket az adatokat kapja meg.',
  recevoirCode: 'Kód kérése',
  codeTitre: 'Adja meg a kódot',
  codeDescription: 'Hatjegyű kódot küldtünk erre a címre: {email}. A kód 10 percig érvényes.',
  code: 'Kód',
  activer: 'Fiók aktiválása',
  renvoyer: 'Kód újraküldése',
  modifier: 'Cím módosítása',
  active: 'Fiók aktiválva',
  codeEnvoye: 'Kód elküldve',
  erreurEmail: 'Érvénytelen e-mail-cím.',
  erreurNom: 'Adja meg a nevét.',
  erreurEntreprise: 'Adja meg a cége nevét.',
  erreurPatientez: 'Az imént küldtünk egy kódot: várjon egy percet, mielőtt újat kér.',
  erreurTropDeDemandes: 'Túl sok kérés: próbálja újra később.',
  erreurCodeFaux: 'Hibás kód.',
  erreurCodeExpire: 'Ez a kód már nem érvényes: kérjen újat.',
  erreurTropEssais: 'Túl sok próbálkozás: kérjen új kódot.',
  erreurReseau: 'Nem sikerült csatlakozni: ellenőrizze az internetkapcsolatot, majd próbálja újra.',
  erreurService: 'A szolgáltatás átmenetileg nem érhető el: próbálja újra később.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Nincs használati statisztika. A videói, átiratai és beállításai ezen a számítógépen maradnak. Az internetet csak a fiókja létrehozására (e-mail-cím, név, cég), az átírási modell letöltésére (ha elfogadja) és a frissítések keresésére (kikapcsolható) használjuk.',
} satisfies Catalog['compte']
