import type { Catalog } from '../../types'

export default {
  titre: 'Skapa ditt kostnadsfria konto',
  description:
    'Du har spelat in dina första videor. Skapa ett konto för att fortsätta spela in: det är gratis och tar en minut.',
  email: 'E-postadress',
  nom: 'Namn',
  profil: 'Du använder Sargo Clip',
  profilEntreprise: 'För ett företag',
  profilPersonnel: 'Privat',
  entreprise: 'Företag',
  consentement: 'Få nyheter från Sargo Digital via e-post',
  confidentialite:
    'Dina videor stannar på din dator. Endast de här uppgifterna skickas till Sargo Digital.',
  recevoirCode: 'Få min kod',
  codeTitre: 'Ange din kod',
  codeDescription: 'Vi har skickat en 6-siffrig kod till {email}. Den gäller i 10 minuter.',
  code: 'Kod',
  activer: 'Aktivera mitt konto',
  renvoyer: 'Skicka koden igen',
  modifier: 'Ändra adressen',
  active: 'Kontot har aktiverats',
  codeEnvoye: 'Koden har skickats',
  erreurEmail: 'Ogiltig e-postadress.',
  erreurNom: 'Ange ditt namn.',
  erreurEntreprise: 'Ange namnet på ditt företag.',
  erreurPatientez: 'En kod har precis skickats: vänta en minut innan du begär en ny.',
  erreurTropDeDemandes: 'För många förfrågningar: försök igen senare.',
  erreurCodeFaux: 'Fel kod.',
  erreurCodeExpire: 'Koden gäller inte längre: begär en ny.',
  erreurTropEssais: 'För många försök: begär en ny kod.',
  erreurReseau: 'Det gick inte att ansluta: kontrollera din internetanslutning och försök igen.',
  erreurService: 'Tjänsten är inte tillgänglig just nu: försök igen senare.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Ingen användningsstatistik. Dina videor, transkriptioner och inställningar stannar på den här datorn. Internet används bara för att skapa ditt konto (e-post, namn, företag), för att hämta transkriberingsmodellen (om du godkänner det) och för att söka efter uppdateringar (kan stängas av).',
} satisfies Catalog['compte']
