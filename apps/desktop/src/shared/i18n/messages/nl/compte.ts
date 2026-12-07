import type { Catalog } from '../../types'

export default {
  titre: 'Maak je gratis account aan',
  description:
    'Je hebt je eerste video’s opgenomen. Maak een account aan om te blijven opnemen: het is gratis en duurt maar een minuut.',
  email: 'E-mailadres',
  nom: 'Naam',
  profil: 'Je gebruikt Sargo Clip',
  profilEntreprise: 'Voor een bedrijf',
  profilPersonnel: 'Voor persoonlijk gebruik',
  entreprise: 'Bedrijf',
  consentement: 'Nieuws van Sargo Digital per e-mail ontvangen',
  confidentialite:
    'Je video’s blijven op je computer. Alleen deze gegevens worden naar Sargo Digital verstuurd.',
  recevoirCode: 'Mijn code ontvangen',
  codeTitre: 'Voer je code in',
  codeDescription:
    'We hebben een code van 6 cijfers naar {email} gestuurd. Die is 10 minuten geldig.',
  code: 'Code',
  activer: 'Mijn account activeren',
  renvoyer: 'Code opnieuw versturen',
  modifier: 'Adres wijzigen',
  active: 'Account geactiveerd',
  codeEnvoye: 'Code verstuurd',
  erreurEmail: 'Ongeldig e-mailadres.',
  erreurNom: 'Vul je naam in.',
  erreurEntreprise: 'Vul de naam van je bedrijf in.',
  erreurPatientez:
    'Er is net een code verstuurd: wacht een minuut voordat je een nieuwe aanvraagt.',
  erreurTropDeDemandes: 'Te veel aanvragen: probeer het later opnieuw.',
  erreurCodeFaux: 'Onjuiste code.',
  erreurCodeExpire: 'Deze code is niet meer geldig: vraag een nieuwe aan.',
  erreurTropEssais: 'Te veel pogingen: vraag een nieuwe code aan.',
  erreurReseau: 'Geen verbinding: controleer je internetverbinding en probeer het opnieuw.',
  erreurService: 'De dienst is tijdelijk niet beschikbaar: probeer het later opnieuw.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Geen gebruiksstatistieken. Je video’s, transcripties en instellingen blijven op deze computer. Internet wordt alleen gebruikt om je account aan te maken (e-mail, naam, bedrijf), om het transcriptiemodel te downloaden (als je dat wilt) en om naar updates te zoeken (kan worden uitgeschakeld).',
} satisfies Catalog['compte']
