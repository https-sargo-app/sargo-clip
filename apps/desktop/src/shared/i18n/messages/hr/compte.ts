import type { Catalog } from '../../types'

export default {
  titre: 'Izradite besplatan račun',
  description:
    'Snimili ste svoje prve videozapise. Da biste nastavili snimati, izradite račun: besplatno je i traje jednu minutu.',
  email: 'Adresa e-pošte',
  nom: 'Ime i prezime',
  profil: 'Sargo Clip koristite',
  profilEntreprise: 'Za tvrtku',
  profilPersonnel: 'U osobne svrhe',
  entreprise: 'Tvrtka',
  consentement: 'Želim da mi Sargo Digital šalje novosti e-poštom',
  confidentialite:
    'Vaši videozapisi ostaju na vašem računalu. Sargo Digital dobiva samo ove podatke.',
  recevoirCode: 'Pošalji mi kod',
  codeTitre: 'Unesite kod',
  codeDescription: 'Poslali smo kod od 6 znamenki na adresu {email}. Vrijedi 10 minuta.',
  code: 'Kod',
  activer: 'Aktiviraj račun',
  renvoyer: 'Ponovno pošalji kod',
  modifier: 'Promijeni adresu',
  active: 'Račun aktiviran',
  codeEnvoye: 'Kod poslan',
  erreurEmail: 'Nevaljana adresa e-pošte.',
  erreurNom: 'Unesite ime i prezime.',
  erreurEntreprise: 'Unesite naziv tvrtke.',
  erreurPatientez: 'Kod je upravo poslan: pričekajte minutu prije nego što zatražite novi.',
  erreurTropDeDemandes: 'Previše zahtjeva: pokušajte ponovno kasnije.',
  erreurCodeFaux: 'Netočan kod.',
  erreurCodeExpire: 'Ovaj kod više ne vrijedi: zatražite novi.',
  erreurTropEssais: 'Previše pokušaja: zatražite novi kod.',
  erreurReseau: 'Povezivanje nije moguće: provjerite pristup internetu i pokušajte ponovno.',
  erreurService: 'Usluga trenutačno nije dostupna: pokušajte ponovno kasnije.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Bez statistike korištenja. Vaši videozapisi, transkripcije i postavke ostaju na ovom računalu. Internet se koristi samo za izradu vašeg računa (e-pošta, ime i prezime, tvrtka), za preuzimanje modela za transkripciju (ako to prihvatite) i za traženje ažuriranja (može se isključiti).',
} satisfies Catalog['compte']
