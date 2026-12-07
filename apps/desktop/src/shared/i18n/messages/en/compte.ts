import type { Catalog } from '../../types'

export default {
  titre: 'Create your free account',
  description:
    'You have recorded your first videos. To keep recording, create your account: it is free and takes a minute.',
  email: 'Email address',
  nom: 'Name',
  profil: 'You use Sargo Clip',
  profilEntreprise: 'For a company',
  profilPersonnel: 'For personal use',
  entreprise: 'Company',
  consentement: 'Receive news from Sargo Digital by email',
  confidentialite:
    'Your videos stay on your computer. Only this information is sent to Sargo Digital.',
  recevoirCode: 'Send me my code',
  codeTitre: 'Enter your code',
  codeDescription: 'We sent a 6-digit code to {email}. It is valid for 10 minutes.',
  code: 'Code',
  activer: 'Activate my account',
  renvoyer: 'Resend the code',
  modifier: 'Change the address',
  active: 'Account activated',
  codeEnvoye: 'Code sent',
  erreurEmail: 'Invalid email address.',
  erreurNom: 'Enter your name.',
  erreurEntreprise: 'Enter your company name.',
  erreurPatientez: 'A code was just sent: wait a minute before asking for another one.',
  erreurTropDeDemandes: 'Too many requests: try again later.',
  erreurCodeFaux: 'Incorrect code.',
  erreurCodeExpire: 'This code is no longer valid: ask for a new one.',
  erreurTropEssais: 'Too many attempts: ask for a new code.',
  erreurReseau: 'Could not connect: check your Internet access and try again.',
  erreurService: 'The service is temporarily unavailable: try again later.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'No usage statistics. Your videos, transcripts, and settings stay on this computer. The internet is only used to create your account (email, name, company), to download the transcription model (if you agree), and to check for updates (can be turned off).',
} satisfies Catalog['compte']
