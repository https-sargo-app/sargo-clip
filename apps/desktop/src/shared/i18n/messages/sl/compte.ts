import type { Catalog } from '../../types'

export default {
  titre: 'Ustvarite brezplačen račun',
  description:
    'Posneli ste svoje prve videe. Če želite snemati naprej, ustvarite račun: brezplačno je in traja eno minuto.',
  email: 'E-poštni naslov',
  nom: 'Ime in priimek',
  profil: 'Sargo Clip uporabljate',
  profilEntreprise: 'Za podjetje',
  profilPersonnel: 'Za osebno rabo',
  entreprise: 'Podjetje',
  consentement: 'Želim, da mi Sargo Digital pošilja novice po e-pošti',
  confidentialite: 'Vaši videi ostanejo v vašem računalniku. Sargo Digital prejme samo te podatke.',
  recevoirCode: 'Pošlji mi kodo',
  codeTitre: 'Vnesite kodo',
  codeDescription: 'Na naslov {email} smo poslali 6-mestno kodo. Velja 10 minut.',
  code: 'Koda',
  activer: 'Aktiviraj račun',
  renvoyer: 'Znova pošlji kodo',
  modifier: 'Spremeni naslov',
  active: 'Račun aktiviran',
  codeEnvoye: 'Koda poslana',
  erreurEmail: 'Neveljaven e-poštni naslov.',
  erreurNom: 'Vnesite ime in priimek.',
  erreurEntreprise: 'Vnesite ime podjetja.',
  erreurPatientez: 'Koda je bila pravkar poslana: počakajte minuto, preden zahtevate novo.',
  erreurTropDeDemandes: 'Preveč zahtev: poskusite znova pozneje.',
  erreurCodeFaux: 'Napačna koda.',
  erreurCodeExpire: 'Ta koda ne velja več: zahtevajte novo.',
  erreurTropEssais: 'Preveč poskusov: zahtevajte novo kodo.',
  erreurReseau: 'Povezava ni mogoča: preverite dostop do interneta in poskusite znova.',
  erreurService: 'Storitev trenutno ni na voljo: poskusite znova pozneje.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Brez statistike uporabe. Vaši videi, prepisi in nastavitve ostanejo v tem računalniku. Internet se uporablja samo za ustvarjanje vašega računa (e-pošta, ime in priimek, podjetje), za prenos modela za prepis (če se strinjate) in za iskanje posodobitev (to lahko izklopite).',
} satisfies Catalog['compte']
