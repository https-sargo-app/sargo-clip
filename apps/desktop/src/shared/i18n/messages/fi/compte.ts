import type { Catalog } from '../../types'

export default {
  titre: 'Luo ilmainen tili',
  description:
    'Olet nauhoittanut ensimmäiset videosi. Jatka nauhoittamista luomalla tili: se on ilmainen ja vie vain minuutin.',
  email: 'Sähköpostiosoite',
  nom: 'Nimi',
  profil: 'Käytät Sargo Clip -sovellusta',
  profilEntreprise: 'Yrityksessä',
  profilPersonnel: 'Yksityishenkilönä',
  entreprise: 'Yritys',
  consentement: 'Sargo Digital saa lähettää minulle uutisia sähköpostitse',
  confidentialite:
    'Videosi pysyvät tietokoneellasi. Vain nämä tiedot lähetetään Sargo Digitalille.',
  recevoirCode: 'Lähetä minulle koodi',
  codeTitre: 'Syötä koodi',
  codeDescription:
    'Lähetimme 6-numeroisen koodin osoitteeseen {email}. Se on voimassa 10 minuuttia.',
  code: 'Koodi',
  activer: 'Aktivoi tilini',
  renvoyer: 'Lähetä koodi uudelleen',
  modifier: 'Muuta osoitetta',
  active: 'Tili aktivoitu',
  codeEnvoye: 'Koodi lähetetty',
  erreurEmail: 'Virheellinen sähköpostiosoite.',
  erreurNom: 'Anna nimesi.',
  erreurEntreprise: 'Anna yrityksesi nimi.',
  erreurPatientez: 'Koodi on juuri lähetetty: odota minuutti ennen kuin pyydät uutta.',
  erreurTropDeDemandes: 'Liian monta pyyntöä: yritä myöhemmin uudelleen.',
  erreurCodeFaux: 'Väärä koodi.',
  erreurCodeExpire: 'Tämä koodi ei ole enää voimassa: pyydä uusi.',
  erreurTropEssais: 'Liian monta yritystä: pyydä uusi koodi.',
  erreurReseau:
    'Yhteyden muodostaminen epäonnistui: tarkista internetyhteytesi ja yritä uudelleen.',
  erreurService: 'Palvelu ei ole tällä hetkellä käytettävissä: yritä myöhemmin uudelleen.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Ei käyttötilastoja. Videosi, litterointisi ja asetuksesi pysyvät tällä tietokoneella. Internetiä käytetään vain tilin luomiseen (sähköposti, nimi, yritys), litterointimallin lataamiseen (jos hyväksyt sen) ja päivitysten tarkistamiseen (voidaan poistaa käytöstä).',
} satisfies Catalog['compte']
