import type { Catalog } from '../../types'

export default {
  titre: 'Loo tasuta konto',
  description:
    'Oled oma esimesed videod lindistanud. Lindistamise jätkamiseks loo konto: see on tasuta ja võtab vaid minuti.',
  email: 'E-posti aadress',
  nom: 'Nimi',
  profil: 'Kasutad rakendust Sargo Clip',
  profilEntreprise: 'Ettevõtte jaoks',
  profilPersonnel: 'Isiklikuks tarbeks',
  entreprise: 'Ettevõte',
  consentement: 'Soovin saada ettevõtte Sargo Digital uudiseid e-posti teel',
  confidentialite:
    'Sinu videod jäävad sinu arvutisse. Ettevõttele Sargo Digital saadetakse ainult need andmed.',
  recevoirCode: 'Saada mulle kood',
  codeTitre: 'Sisesta kood',
  codeDescription: 'Saatsime 6-kohalise koodi aadressile {email}. See kehtib 10 minutit.',
  code: 'Kood',
  activer: 'Aktiveeri konto',
  renvoyer: 'Saada kood uuesti',
  modifier: 'Muuda aadressi',
  active: 'Konto on aktiveeritud',
  codeEnvoye: 'Kood saadetud',
  erreurEmail: 'Vigane e-posti aadress.',
  erreurNom: 'Sisesta oma nimi.',
  erreurEntreprise: 'Sisesta oma ettevõtte nimi.',
  erreurPatientez: 'Kood saadeti just äsja. Oota minut, enne kui uut küsid.',
  erreurTropDeDemandes: 'Liiga palju päringuid. Proovi hiljem uuesti.',
  erreurCodeFaux: 'Vale kood.',
  erreurCodeExpire: 'See kood ei kehti enam. Küsi uus kood.',
  erreurTropEssais: 'Liiga palju katseid. Küsi uus kood.',
  erreurReseau: 'Ühendus nurjus. Kontrolli internetiühendust ja proovi uuesti.',
  erreurService: 'Teenus pole ajutiselt saadaval. Proovi hiljem uuesti.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Kasutusstatistikat ei koguta. Sinu videod, transkriptsioonid ja seaded jäävad sellesse arvutisse. Internetti kasutatakse ainult konto loomiseks (e-post, nimi, ettevõte), transkribeerimismudeli allalaadimiseks (kui sa nõustud) ja värskenduste otsimiseks (saab välja lülitada).',
} satisfies Catalog['compte']
