import type { Catalog } from '../../types'

export default {
  titre: 'Załóż bezpłatne konto',
  description:
    'Twoje pierwsze filmy są już nagrane. Aby nagrywać dalej, załóż konto: to nic nie kosztuje i zajmuje minutę.',
  email: 'Adres e-mail',
  nom: 'Imię i nazwisko',
  profil: 'Używasz Sargo Clip',
  profilEntreprise: 'W firmie',
  profilPersonnel: 'Prywatnie',
  entreprise: 'Firma',
  consentement: 'Chcę otrzymywać nowości od Sargo Digital e-mailem',
  confidentialite:
    'Filmy pozostają na twoim komputerze. Do Sargo Digital wysyłane są tylko te informacje.',
  recevoirCode: 'Wyślij mi kod',
  codeTitre: 'Wpisz kod',
  codeDescription: 'Wysłaliśmy 6-cyfrowy kod na adres {email}. Jest ważny przez 10 minut.',
  code: 'Kod',
  activer: 'Aktywuj konto',
  renvoyer: 'Wyślij kod ponownie',
  modifier: 'Zmień adres',
  active: 'Aktywowano konto',
  codeEnvoye: 'Wysłano kod',
  erreurEmail: 'Nieprawidłowy adres e-mail.',
  erreurNom: 'Podaj imię i nazwisko.',
  erreurEntreprise: 'Podaj nazwę firmy.',
  erreurPatientez: 'Kod został właśnie wysłany: odczekaj minutę, zanim poprosisz o kolejny.',
  erreurTropDeDemandes: 'Zbyt wiele żądań: spróbuj ponownie później.',
  erreurCodeFaux: 'Nieprawidłowy kod.',
  erreurCodeExpire: 'Ten kod stracił ważność: poproś o nowy.',
  erreurTropEssais: 'Zbyt wiele prób: poproś o nowy kod.',
  erreurReseau: 'Brak połączenia: sprawdź dostęp do internetu i spróbuj ponownie.',
  erreurService: 'Usługa jest chwilowo niedostępna: spróbuj ponownie później.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Bez statystyk użycia. Filmy, transkrypcje i ustawienia pozostają na tym komputerze. Internet służy tylko do założenia konta (e-mail, imię i nazwisko, firma), do pobrania modelu transkrypcji (jeśli się zgodzisz) i do sprawdzania aktualizacji (można to wyłączyć).',
} satisfies Catalog['compte']
