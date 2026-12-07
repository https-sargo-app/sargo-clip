import type { Catalog } from '../../types'

export default {
  titre: 'Crea il tuo account gratuito',
  description:
    'Hai registrato i tuoi primi video. Per continuare a registrare, crea il tuo account: è gratuito e richiede un minuto.',
  email: 'Indirizzo email',
  nom: 'Nome',
  profil: 'Usi Sargo Clip',
  profilEntreprise: 'Per un’azienda',
  profilPersonnel: 'A titolo personale',
  entreprise: 'Azienda',
  consentement: 'Ricevi le novità di Sargo Digital via email',
  confidentialite:
    'I tuoi video restano sul tuo computer. Solo queste informazioni vengono inviate a Sargo Digital.',
  recevoirCode: 'Inviami il codice',
  codeTitre: 'Inserisci il tuo codice',
  codeDescription: 'Abbiamo inviato un codice di 6 cifre a {email}. È valido per 10 minuti.',
  code: 'Codice',
  activer: 'Attiva il mio account',
  renvoyer: 'Invia di nuovo il codice',
  modifier: 'Modifica l’indirizzo',
  active: 'Account attivato',
  codeEnvoye: 'Codice inviato',
  erreurEmail: 'Indirizzo email non valido.',
  erreurNom: 'Inserisci il tuo nome.',
  erreurEntreprise: 'Inserisci il nome della tua azienda.',
  erreurPatientez:
    'Un codice è appena stato inviato: attendi un minuto prima di richiederne un altro.',
  erreurTropDeDemandes: 'Troppe richieste: riprova più tardi.',
  erreurCodeFaux: 'Codice errato.',
  erreurCodeExpire: 'Questo codice non è più valido: richiedine uno nuovo.',
  erreurTropEssais: 'Troppi tentativi: richiedi un nuovo codice.',
  erreurReseau: 'Connessione non riuscita: controlla l’accesso a Internet e riprova.',
  erreurService: 'Il servizio è momentaneamente non disponibile: riprova più tardi.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Nessuna statistica d’uso. I tuoi video, le trascrizioni e le impostazioni restano su questo computer. Internet serve solo a creare il tuo account (email, nome, azienda), a scaricare il modello di trascrizione (se lo accetti) e a cercare gli aggiornamenti (disattivabile).',
} satisfies Catalog['compte']
