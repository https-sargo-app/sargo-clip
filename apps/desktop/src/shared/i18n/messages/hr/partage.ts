import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Videozapis',
  formatVerticale: 'Okomito 9:16',
  formatCarree: 'Kvadrat',
  formatGif: 'GIF',
  formatAudio: 'Zvuk',
  cadrageCentre: 'Sredina',
  cadrageGauche: 'Lijevo',
  cadrageDroite: 'Desno',
  cadrageImageEntiere: 'Cijela slika',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Datoteka se nije mogla pripremiti. {message}',
  partageEchoue: 'Dijeljenje nije uspjelo.',
  copieDansDossier: 'Kopirano u „{folder}“: kopirajte poveznicu iz svoje usluge za pohranu.',
  videoCopiee: 'Videozapis kopiran: zalijepite ga u e-poruku ili razgovor.',
  gifCopie: 'GIF kopiran: zalijepite ga u e-poruku ili razgovor.',
  audioCopie: 'Zvučna datoteka kopirana: zalijepite je u e-poruku ili razgovor.',
  videoExportee: 'Videozapis izvezen u „{folder}“',
  gifExporte: 'GIF izvezen u „{folder}“',
  audioExporte: 'Zvučna datoteka izvezena u „{folder}“',

  // ShareDialog.tsx — dialog
  titre: 'Dijeli videozapis',
  fermer: 'Zatvori',
  glisserVers: 'Povucite u e-poruku ili razgovor',
  glisserMiniature: 'Povucite minijaturu u e-poruku ili razgovor.',
  format: 'Format',
  qualite: 'Kvaliteta',
  qualiteOriginale: 'Izvorna',
  qualiteOriginaleTaille: 'Izvorna · {size}',
  qualiteOptimisee: 'Optimizirana · 720p',
  qualiteOptimiseeTaille: 'Optimizirana · 720p · {size}',
  aideOptimisee:
    '„Optimizirana“: lakša verzija u 720p, namijenjena e-pošti i aplikacijama za poruke.',
  cadrage: 'Kadriranje',
  aideVerticaleEntiere: 'Za priče i kratke videozapise: cijela slika na zamućenoj pozadini.',
  aideVerticaleRecadree:
    'Za priče i kratke videozapise: slika se obrezuje, odaberite dio koji ostaje.',
  aideCarreeEntiere: 'Za objave u feedu: cijela slika na zamućenoj pozadini.',
  aideCarreeRecadree: 'Za objave u feedu: slika se obrezuje, odaberite dio koji ostaje.',
  aideGif:
    'Isječak od {seconds} s od {position} (položaj reprodukcije), bez zvuka. Za umetanje u e-poruku ili zahtjev za podršku.',
  pasDeSon: 'Ovaj videozapis nema zvuk.',
  sonSeul: 'Samo zvuk, u formatu M4A (AAC).',
  sousTitresIncrustes: 'Ugrađeni titlovi',
  sousTitresIncrustesAide: 'U stilu sa zaslona Titlovi, uvijek vidljivi.',
  mention: 'Dijeljenoj datoteci dodaje se oznaka „{credit}“.',
  preparationVideo: 'Priprema videozapisa',
  preparationGif: 'Priprema GIF-a',
  preparationAudio: 'Priprema zvuka',
  preparationVideoPourcentage: 'Priprema videozapisa… {percent} %',
  preparationGifPourcentage: 'Priprema GIF-a… {percent} %',
  preparationAudioPourcentage: 'Priprema zvuka… {percent} %',
  tropLourde:
    'Prevelik za većinu e-pošte (ograničenje oko 25 MB). Odaberite „Optimizirana“ ili upotrijebite mapu za dijeljenje.',
  depasseLimite:
    'Datoteka je veća od 25 MB: radije upotrijebite mapu za dijeljenje da biste dobili poveznicu.',

  // ShareDialog.tsx — actions
  copierVideo: 'Kopiraj videozapis',
  copierGif: 'Kopiraj GIF',
  copierAudio: 'Kopiraj zvuk',
  copierVideoAide: 'Zatim ga zalijepite u e-poruku ili aplikaciju za poruke',
  copierGifAide: 'Zatim ga zalijepite u e-poruku ili aplikaciju za poruke',
  copierAudioAide: 'Zatim ga zalijepite u e-poruku ili aplikaciju za poruke',
  partager: 'Dijeli…',
  partagerAide: 'AirDrop, Mail, Poruke i vaše druge aplikacije',
  afficherDansDossier: 'Prikaži u mapi',
  afficherDansDossierAide: 'Da biste ga priložili ili povukli iz upravitelja datoteka',
  exporter: 'Izvezi…',
  exporterAide: 'Spremite kopiju gdje god želite',
  envoyerDossierPartage: 'Pošalji u moju mapu za dijeljenje',
  envoyerDossierPartageAide: '{folder} · zatim kopirajte poveznicu iz svoje usluge',
  choisirDossierPartage: 'Odaberi mapu za dijeljenje…',
  choisirDossierPartageAide:
    'Sinkronizirana mapa (OneDrive, Google Drive, Dropbox, iCloud) za dobivanje poveznice',
  changerDossier: 'Promijeni mapu',
} satisfies Catalog['partage']
