import type { Catalog } from '../../types'

export default {
  titre: 'Creați-vă contul gratuit',
  description:
    'Ați înregistrat primele videoclipuri. Pentru a continua să înregistrați, creați-vă contul: este gratuit și durează un minut.',
  email: 'Adresă de e-mail',
  nom: 'Nume',
  profil: 'Folosiți Sargo Clip',
  profilEntreprise: 'Pentru o companie',
  profilPersonnel: 'În scop personal',
  entreprise: 'Companie',
  consentement: 'Doresc să primesc noutăți de la Sargo Digital prin e-mail',
  confidentialite:
    'Videoclipurile rămân pe computerul dvs. Către Sargo Digital sunt trimise doar aceste informații.',
  recevoirCode: 'Trimite-mi codul',
  codeTitre: 'Introduceți codul',
  codeDescription: 'Am trimis un cod din 6 cifre la adresa {email}. Este valabil 10 minute.',
  code: 'Cod',
  activer: 'Activează contul',
  renvoyer: 'Retrimite codul',
  modifier: 'Modifică adresa',
  active: 'Cont activat',
  codeEnvoye: 'Cod trimis',
  erreurEmail: 'Adresă de e-mail nevalidă.',
  erreurNom: 'Introduceți numele.',
  erreurEntreprise: 'Introduceți numele companiei.',
  erreurPatientez: 'Tocmai a fost trimis un cod: așteptați un minut înainte de a cere altul.',
  erreurTropDeDemandes: 'Prea multe solicitări: încercați din nou mai târziu.',
  erreurCodeFaux: 'Cod incorect.',
  erreurCodeExpire: 'Acest cod nu mai este valabil: cereți unul nou.',
  erreurTropEssais: 'Prea multe încercări: cereți un cod nou.',
  erreurReseau: 'Conectare imposibilă: verificați accesul la internet și încercați din nou.',
  erreurService: 'Serviciul este temporar indisponibil: încercați din nou mai târziu.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Fără statistici de utilizare. Videoclipurile, transcrierile și setările dvs. rămân pe acest computer. Internetul este folosit doar pentru a vă crea contul (e-mail, nume, companie), pentru a descărca modelul de transcriere (dacă acceptați) și pentru a căuta actualizări (se poate dezactiva).',
} satisfies Catalog['compte']
