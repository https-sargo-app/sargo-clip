import type { Catalog } from '../../types'

export default {
  titre: 'Erstellen Sie Ihr kostenloses Konto',
  description:
    'Sie haben Ihre ersten Videos aufgenommen. Um weiter aufzunehmen, erstellen Sie Ihr Konto: Es ist kostenlos und dauert nur eine Minute.',
  email: 'E-Mail-Adresse',
  nom: 'Name',
  profil: 'Sie nutzen Sargo Clip',
  profilEntreprise: 'Für ein Unternehmen',
  profilPersonnel: 'Privat',
  entreprise: 'Unternehmen',
  consentement: 'Neuigkeiten von Sargo Digital per E-Mail erhalten',
  confidentialite:
    'Ihre Videos bleiben auf Ihrem Computer. Nur diese Angaben werden an Sargo Digital gesendet.',
  recevoirCode: 'Code anfordern',
  codeTitre: 'Geben Sie Ihren Code ein',
  codeDescription:
    'Wir haben einen 6-stelligen Code an {email} gesendet. Er ist 10 Minuten gültig.',
  code: 'Code',
  activer: 'Mein Konto aktivieren',
  renvoyer: 'Code erneut senden',
  modifier: 'Adresse ändern',
  active: 'Konto aktiviert',
  codeEnvoye: 'Code gesendet',
  erreurEmail: 'Ungültige E-Mail-Adresse.',
  erreurNom: 'Geben Sie Ihren Namen an.',
  erreurEntreprise: 'Geben Sie den Namen Ihres Unternehmens an.',
  erreurPatientez:
    'Es wurde gerade ein Code gesendet: Warten Sie eine Minute, bevor Sie einen neuen anfordern.',
  erreurTropDeDemandes: 'Zu viele Anfragen: Versuchen Sie es später erneut.',
  erreurCodeFaux: 'Falscher Code.',
  erreurCodeExpire: 'Dieser Code ist nicht mehr gültig: Fordern Sie einen neuen an.',
  erreurTropEssais: 'Zu viele Versuche: Fordern Sie einen neuen Code an.',
  erreurReseau:
    'Verbindung nicht möglich: Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',
  erreurService: 'Der Dienst ist vorübergehend nicht verfügbar: Versuchen Sie es später erneut.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Keine Nutzungsstatistiken. Ihre Videos, Transkripte und Einstellungen bleiben auf diesem Computer. Das Internet wird nur genutzt, um Ihr Konto zu erstellen (E-Mail, Name, Unternehmen), das Transkriptionsmodell herunterzuladen (wenn Sie zustimmen) und nach Updates zu suchen (abschaltbar).',
} satisfies Catalog['compte']
