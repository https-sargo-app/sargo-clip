import type { Catalog } from '../../types'

export default {
  titre: 'Opprett en gratis konto',
  description:
    'Du har tatt opp de første videoene dine. Opprett en konto for å fortsette å ta opp: det er gratis og tar ett minutt.',
  email: 'E-postadresse',
  nom: 'Navn',
  profil: 'Du bruker Sargo Clip',
  profilEntreprise: 'For en bedrift',
  profilPersonnel: 'Privat',
  entreprise: 'Bedrift',
  consentement: 'Få nyheter fra Sargo Digital på e-post',
  confidentialite:
    'Videoene dine blir på datamaskinen din. Bare disse opplysningene sendes til Sargo Digital.',
  recevoirCode: 'Få koden min',
  codeTitre: 'Skriv inn koden din',
  codeDescription: 'Vi har sendt en 6-sifret kode til {email}. Den er gyldig i 10 minutter.',
  code: 'Kode',
  activer: 'Aktiver kontoen min',
  renvoyer: 'Send koden på nytt',
  modifier: 'Endre adressen',
  active: 'Kontoen er aktivert',
  codeEnvoye: 'Koden er sendt',
  erreurEmail: 'Ugyldig e-postadresse.',
  erreurNom: 'Oppgi navnet ditt.',
  erreurEntreprise: 'Oppgi navnet på bedriften din.',
  erreurPatientez: 'En kode er nettopp sendt: vent ett minutt før du ber om en ny.',
  erreurTropDeDemandes: 'For mange forespørsler: prøv igjen senere.',
  erreurCodeFaux: 'Feil kode.',
  erreurCodeExpire: 'Denne koden er ikke lenger gyldig: be om en ny.',
  erreurTropEssais: 'For mange forsøk: be om en ny kode.',
  erreurReseau: 'Kunne ikke koble til: sjekk internettforbindelsen din og prøv igjen.',
  erreurService: 'Tjenesten er midlertidig utilgjengelig: prøv igjen senere.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Ingen bruksstatistikk. Videoene, transkripsjonene og innstillingene dine blir på denne datamaskinen. Internett brukes bare til å opprette kontoen din (e-post, navn, bedrift), til å laste ned transkripsjonsmodellen (hvis du godtar det) og til å se etter oppdateringer (kan slås av).',
} satisfies Catalog['compte']
