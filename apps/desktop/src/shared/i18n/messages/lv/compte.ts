import type { Catalog } from '../../types'

export default {
  titre: 'Izveidojiet bezmaksas kontu',
  description:
    'Jūsu pirmie video ir ierakstīti. Lai turpinātu ierakstīt, izveidojiet kontu: tas ir bez maksas un aizņem vienu minūti.',
  email: 'E-pasta adrese',
  nom: 'Vārds',
  profil: 'Jūs izmantojat Sargo Clip',
  profilEntreprise: 'Uzņēmuma vajadzībām',
  profilPersonnel: 'Personīgām vajadzībām',
  entreprise: 'Uzņēmums',
  consentement: 'Saņemt Sargo Digital jaunumus e-pastā',
  confidentialite:
    'Jūsu video paliek jūsu datorā. Uzņēmumam Sargo Digital tiek nosūtīta tikai šī informācija.',
  recevoirCode: 'Saņemt kodu',
  codeTitre: 'Ievadiet kodu',
  codeDescription: 'Mēs nosūtījām 6 ciparu kodu uz adresi {email}. Tas ir derīgs 10 minūtes.',
  code: 'Kods',
  activer: 'Aktivizēt kontu',
  renvoyer: 'Nosūtīt kodu vēlreiz',
  modifier: 'Mainīt adresi',
  active: 'Konts aktivizēts',
  codeEnvoye: 'Kods nosūtīts',
  erreurEmail: 'Nederīga e-pasta adrese.',
  erreurNom: 'Ievadiet savu vārdu.',
  erreurEntreprise: 'Ievadiet sava uzņēmuma nosaukumu.',
  erreurPatientez: 'Kods tikko nosūtīts. Uzgaidiet minūti, pirms pieprasāt jaunu.',
  erreurTropDeDemandes: 'Pārāk daudz pieprasījumu. Mēģiniet vēlreiz vēlāk.',
  erreurCodeFaux: 'Nepareizs kods.',
  erreurCodeExpire: 'Šis kods vairs nav derīgs. Pieprasiet jaunu.',
  erreurTropEssais: 'Pārāk daudz mēģinājumu. Pieprasiet jaunu kodu.',
  erreurReseau:
    'Neizdevās izveidot savienojumu. Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.',
  erreurService: 'Pakalpojums īslaicīgi nav pieejams. Mēģiniet vēlreiz vēlāk.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Nav lietojuma statistikas. Jūsu video, transkripcijas un iestatījumi paliek šajā datorā. Internets tiek izmantots tikai konta izveidei (e-pasts, vārds, uzņēmums), transkripcijas modeļa lejupielādei (ja piekrītat) un atjauninājumu meklēšanai (var izslēgt).',
} satisfies Catalog['compte']
