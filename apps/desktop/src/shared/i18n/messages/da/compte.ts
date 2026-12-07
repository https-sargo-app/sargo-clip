import type { Catalog } from '../../types'

export default {
  titre: 'Opret din gratis konto',
  description:
    'Du har optaget dine første videoer. Opret en konto for at fortsætte med at optage: Det er gratis og tager et minut.',
  email: 'E-mailadresse',
  nom: 'Navn',
  profil: 'Du bruger Sargo Clip',
  profilEntreprise: 'For en virksomhed',
  profilPersonnel: 'Privat',
  entreprise: 'Virksomhed',
  consentement: 'Få nyheder fra Sargo Digital på e-mail',
  confidentialite:
    'Dine videoer bliver på din computer. Kun disse oplysninger sendes til Sargo Digital.',
  recevoirCode: 'Få min kode',
  codeTitre: 'Indtast din kode',
  codeDescription: 'Vi har sendt en 6-cifret kode til {email}. Den gælder i 10 minutter.',
  code: 'Kode',
  activer: 'Aktivér min konto',
  renvoyer: 'Send koden igen',
  modifier: 'Skift adresse',
  active: 'Kontoen er aktiveret',
  codeEnvoye: 'Koden er sendt',
  erreurEmail: 'Ugyldig e-mailadresse.',
  erreurNom: 'Angiv dit navn.',
  erreurEntreprise: 'Angiv navnet på din virksomhed.',
  erreurPatientez: 'Der er lige sendt en kode: Vent et minut, før du beder om en ny.',
  erreurTropDeDemandes: 'For mange anmodninger: Prøv igen senere.',
  erreurCodeFaux: 'Forkert kode.',
  erreurCodeExpire: 'Koden gælder ikke længere: Bed om en ny.',
  erreurTropEssais: 'For mange forsøg: Bed om en ny kode.',
  erreurReseau: 'Der kunne ikke oprettes forbindelse: Tjek din internetforbindelse, og prøv igen.',
  erreurService: 'Tjenesten er midlertidigt utilgængelig: Prøv igen senere.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Ingen brugsstatistik. Dine videoer, transskriptioner og indstillinger bliver på denne computer. Internettet bruges kun til at oprette din konto (e-mail, navn, virksomhed), til at hente transskriptionsmodellen (hvis du accepterer det) og til at søge efter opdateringer (kan slås fra).',
} satisfies Catalog['compte']
