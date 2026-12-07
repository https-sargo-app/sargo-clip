import type { Catalog } from '../../types'

export default {
  titre: 'Susikurkite nemokamą paskyrą',
  description:
    'Įrašėte pirmuosius vaizdo įrašus. Norėdami įrašinėti toliau, susikurkite paskyrą: tai nemokama ir užtruks minutę.',
  email: 'El. pašto adresas',
  nom: 'Vardas',
  profil: 'Sargo Clip naudojate',
  profilEntreprise: 'Įmonės reikmėms',
  profilPersonnel: 'Asmeniniais tikslais',
  entreprise: 'Įmonė',
  consentement: 'Gauti Sargo Digital naujienas el. paštu',
  confidentialite:
    'Jūsų vaizdo įrašai lieka jūsų kompiuteryje. Bendrovei Sargo Digital siunčiama tik ši informacija.',
  recevoirCode: 'Gauti kodą',
  codeTitre: 'Įveskite kodą',
  codeDescription: 'Adresu {email} išsiuntėme 6 skaitmenų kodą. Jis galioja 10 minučių.',
  code: 'Kodas',
  activer: 'Aktyvinti paskyrą',
  renvoyer: 'Siųsti kodą dar kartą',
  modifier: 'Keisti adresą',
  active: 'Paskyra aktyvinta',
  codeEnvoye: 'Kodas išsiųstas',
  erreurEmail: 'Netinkamas el. pašto adresas.',
  erreurNom: 'Įveskite savo vardą.',
  erreurEntreprise: 'Įveskite savo įmonės pavadinimą.',
  erreurPatientez: 'Kodas ką tik išsiųstas. Palaukite minutę ir tik tada prašykite naujo.',
  erreurTropDeDemandes: 'Per daug užklausų. Bandykite vėliau.',
  erreurCodeFaux: 'Neteisingas kodas.',
  erreurCodeExpire: 'Šis kodas nebegalioja. Paprašykite naujo.',
  erreurTropEssais: 'Per daug bandymų. Paprašykite naujo kodo.',
  erreurReseau: 'Prisijungti nepavyko. Patikrinkite interneto ryšį ir bandykite dar kartą.',
  erreurService: 'Paslauga laikinai nepasiekiama. Bandykite vėliau.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Jokios naudojimo statistikos. Jūsų vaizdo įrašai, transkripcijos ir nustatymai lieka šiame kompiuteryje. Internetas naudojamas tik paskyrai sukurti (el. paštas, vardas, įmonė), transkripcijos modeliui atsisiųsti (jei sutinkate) ir naujinimų ieškoti (galima išjungti).',
} satisfies Catalog['compte']
