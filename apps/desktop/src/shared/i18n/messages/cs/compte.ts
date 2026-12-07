import type { Catalog } from '../../types'

export default {
  titre: 'Vytvořte si bezplatný účet',
  description:
    'Máte za sebou první nahraná videa. Chcete-li nahrávat dál, vytvořte si účet: je zdarma a zabere to minutu.',
  email: 'E-mailová adresa',
  nom: 'Jméno a příjmení',
  profil: 'Sargo Clip používáte',
  profilEntreprise: 'Ve firmě',
  profilPersonnel: 'Soukromě',
  entreprise: 'Firma',
  consentement: 'Chci dostávat novinky od Sargo Digital e-mailem',
  confidentialite: 'Vaše videa zůstávají ve vašem počítači. Sargo Digital dostane jen tyto údaje.',
  recevoirCode: 'Poslat mi kód',
  codeTitre: 'Zadejte kód',
  codeDescription: 'Na adresu {email} jsme vám poslali šestimístný kód. Platí 10 minut.',
  code: 'Kód',
  activer: 'Aktivovat účet',
  renvoyer: 'Poslat kód znovu',
  modifier: 'Změnit adresu',
  active: 'Účet aktivován',
  codeEnvoye: 'Kód odeslán',
  erreurEmail: 'Neplatná e-mailová adresa.',
  erreurNom: 'Zadejte jméno a příjmení.',
  erreurEntreprise: 'Zadejte název firmy.',
  erreurPatientez: 'Kód byl právě odeslán: než požádáte o další, počkejte minutu.',
  erreurTropDeDemandes: 'Příliš mnoho požadavků: zkuste to později.',
  erreurCodeFaux: 'Nesprávný kód.',
  erreurCodeExpire: 'Tento kód už neplatí: požádejte o nový.',
  erreurTropEssais: 'Příliš mnoho pokusů: požádejte o nový kód.',
  erreurReseau: 'Nelze se připojit: zkontrolujte připojení k internetu a zkuste to znovu.',
  erreurService: 'Služba je dočasně nedostupná: zkuste to později.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Žádné statistiky používání. Vaše videa, přepisy a nastavení zůstávají v tomto počítači. Internet slouží jen k vytvoření účtu (e-mail, jméno a příjmení, firma), ke stažení modelu pro přepis (pokud souhlasíte) a k hledání aktualizací (lze vypnout).',
} satisfies Catalog['compte']
