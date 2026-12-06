import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Vaizdo įrašas',
  formatVerticale: 'Vertikalus 9:16',
  formatCarree: 'Kvadratas',
  formatGif: 'GIF',
  formatAudio: 'Garsas',
  cadrageCentre: 'Centras',
  cadrageGauche: 'Kairė',
  cadrageDroite: 'Dešinė',
  cadrageImageEntiere: 'Visas kadras',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Failo paruošti nepavyko. {message}',
  partageEchoue: 'Bendrinti nepavyko.',
  copieDansDossier: 'Nukopijuota į „{folder}“: nuorodą nukopijuokite iš savo saugyklos paslaugos.',
  videoCopiee: 'Vaizdo įrašas nukopijuotas: įklijuokite jį į el. laišką arba pokalbį.',
  gifCopie: 'GIF nukopijuotas: įklijuokite jį į el. laišką arba pokalbį.',
  audioCopie: 'Garso failas nukopijuotas: įklijuokite jį į el. laišką arba pokalbį.',
  videoExportee: 'Vaizdo įrašas eksportuotas į „{folder}“',
  gifExporte: 'GIF eksportuotas į „{folder}“',
  audioExporte: 'Garso failas eksportuotas į „{folder}“',

  // ShareDialog.tsx — dialog
  titre: 'Bendrinti vaizdo įrašą',
  fermer: 'Uždaryti',
  glisserVers: 'Nuvilkite į el. laišką arba pokalbį',
  glisserMiniature: 'Nuvilkite miniatiūrą į el. laišką arba pokalbį.',
  format: 'Formatas',
  qualite: 'Kokybė',
  qualiteOriginale: 'Originali',
  qualiteOriginaleTaille: 'Originali · {size}',
  qualiteOptimisee: 'Optimizuota · 720p',
  qualiteOptimiseeTaille: 'Optimizuota · 720p · {size}',
  aideOptimisee:
    '„Optimizuota“: lengvesnė 720p versija, skirta el. paštui ir pokalbių programoms.',
  cadrage: 'Kadravimas',
  aideVerticaleEntiere: 'Istorijoms ir trumpiems vaizdo įrašams: visas kadras ant sulieto fono.',
  aideVerticaleRecadree:
    'Istorijoms ir trumpiems vaizdo įrašams: kadras apkarpomas, pasirinkite, kurią dalį palikti.',
  aideCarreeEntiere: 'Naujienų srautams: visas kadras ant sulieto fono.',
  aideCarreeRecadree: 'Naujienų srautams: kadras apkarpomas, pasirinkite, kurią dalį palikti.',
  aideGif:
    '{seconds} s ištrauka nuo {position} (atkūrimo vieta), be garso. Įterpti į el. laišką arba užklausą.',
  pasDeSon: 'Šis vaizdo įrašas neturi garso.',
  sonSeul: 'Tik garsas, M4A (AAC) formatu.',
  sousTitresIncrustes: 'Įterpti subtitrai',
  sousTitresIncrustesAide: 'Ekrano „Subtitrai“ stiliumi, visada matomi.',
  mention: 'Prie bendrinamo failo pridedamas užrašas „{credit}“.',
  preparationVideo: 'Ruošiamas vaizdo įrašas',
  preparationGif: 'Ruošiamas GIF',
  preparationAudio: 'Ruošiamas garsas',
  preparationVideoPourcentage: 'Ruošiamas vaizdo įrašas… {percent} %',
  preparationGifPourcentage: 'Ruošiamas GIF… {percent} %',
  preparationAudioPourcentage: 'Ruošiamas garsas… {percent} %',
  tropLourde:
    'Per didelis daugumai el. laiškų (riba – apie 25 MB). Pasirinkite „Optimizuota“ arba naudokite bendrinimo aplanką.',
  depasseLimite: 'Failas viršija 25 MB: nuorodai gauti geriau naudokite bendrinimo aplanką.',

  // ShareDialog.tsx — actions
  copierVideo: 'Kopijuoti vaizdo įrašą',
  copierGif: 'Kopijuoti GIF',
  copierAudio: 'Kopijuoti garsą',
  copierVideoAide: 'Tada įklijuokite jį į el. laišką arba pokalbių programą',
  copierGifAide: 'Tada įklijuokite jį į el. laišką arba pokalbių programą',
  copierAudioAide: 'Tada įklijuokite jį į el. laišką arba pokalbių programą',
  partager: 'Bendrinti…',
  partagerAide: 'AirDrop, Mail, Messages ir kitos jūsų programos',
  afficherDansDossier: 'Rodyti aplanke',
  afficherDansDossierAide: 'Kad galėtumėte pridėti arba nuvilkti iš failų naršyklės',
  exporter: 'Eksportuoti…',
  exporterAide: 'Išsaugoti kopiją bet kur',
  envoyerDossierPartage: 'Siųsti į mano bendrinimo aplanką',
  envoyerDossierPartageAide: '{folder} · tada nukopijuokite nuorodą iš savo paslaugos',
  choisirDossierPartage: 'Pasirinkti bendrinimo aplanką…',
  choisirDossierPartageAide:
    'Sinchronizuojamas aplankas (OneDrive, Google Drive, Dropbox, iCloud) nuorodai gauti',
  changerDossier: 'Keisti aplanką',
} satisfies Catalog['partage']
