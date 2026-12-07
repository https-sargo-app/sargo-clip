import type { Catalog } from '../../types'

export default {
  titre: 'Vytvorte si bezplatný účet',
  description:
    'Máte za sebou prvé nahrané videá. Ak chcete nahrávať ďalej, vytvorte si účet: je zadarmo a zaberie to minútu.',
  email: 'E-mailová adresa',
  nom: 'Meno a priezvisko',
  profil: 'Sargo Clip používate',
  profilEntreprise: 'Vo firme',
  profilPersonnel: 'Súkromne',
  entreprise: 'Firma',
  consentement: 'Chcem dostávať novinky od Sargo Digital e-mailom',
  confidentialite: 'Vaše videá zostávajú vo vašom počítači. Sargo Digital dostane iba tieto údaje.',
  recevoirCode: 'Poslať mi kód',
  codeTitre: 'Zadajte kód',
  codeDescription: 'Na adresu {email} sme vám poslali šesťmiestny kód. Platí 10 minút.',
  code: 'Kód',
  activer: 'Aktivovať účet',
  renvoyer: 'Poslať kód znova',
  modifier: 'Zmeniť adresu',
  active: 'Účet aktivovaný',
  codeEnvoye: 'Kód odoslaný',
  erreurEmail: 'Neplatná e-mailová adresa.',
  erreurNom: 'Zadajte meno a priezvisko.',
  erreurEntreprise: 'Zadajte názov firmy.',
  erreurPatientez: 'Kód bol práve odoslaný: skôr než požiadate o ďalší, počkajte minútu.',
  erreurTropDeDemandes: 'Príliš veľa požiadaviek: skúste to neskôr.',
  erreurCodeFaux: 'Nesprávny kód.',
  erreurCodeExpire: 'Tento kód už neplatí: požiadajte o nový.',
  erreurTropEssais: 'Príliš veľa pokusov: požiadajte o nový kód.',
  erreurReseau: 'Nedá sa pripojiť: skontrolujte pripojenie k internetu a skúste to znova.',
  erreurService: 'Služba je dočasne nedostupná: skúste to neskôr.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Žiadne štatistiky používania. Vaše videá, prepisy a nastavenia zostávajú v tomto počítači. Internet slúži iba na vytvorenie účtu (e-mail, meno a priezvisko, firma), na stiahnutie modelu na prepis (ak súhlasíte) a na hľadanie aktualizácií (dá sa vypnúť).',
} satisfies Catalog['compte']
