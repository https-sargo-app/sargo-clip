import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Vertikāls 9:16',
  formatCarree: 'Kvadrāts',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Centrs',
  cadrageGauche: 'Pa kreisi',
  cadrageDroite: 'Pa labi',
  cadrageImageEntiere: 'Viss kadrs',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Failu neizdevās sagatavot. {message}',
  partageEchoue: 'Kopīgošana neizdevās.',
  copieDansDossier: 'Nokopēts mapē „{folder}”: nokopējiet saiti no sava krātuves pakalpojuma.',
  videoCopiee: 'Video nokopēts: ielīmējiet to e-pastā vai sarunā.',
  gifCopie: 'GIF nokopēts: ielīmējiet to e-pastā vai sarunā.',
  audioCopie: 'Audio fails nokopēts: ielīmējiet to e-pastā vai sarunā.',
  videoExportee: 'Video eksportēts mapē „{folder}”',
  gifExporte: 'GIF eksportēts mapē „{folder}”',
  audioExporte: 'Audio fails eksportēts mapē „{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Kopīgot video',
  fermer: 'Aizvērt',
  glisserVers: 'Ievelciet e-pastā vai sarunā',
  glisserMiniature: 'Ievelciet sīktēlu e-pastā vai sarunā.',
  format: 'Formāts',
  qualite: 'Kvalitāte',
  qualiteOriginale: 'Oriģināls',
  qualiteOriginaleTaille: 'Oriģināls · {size}',
  qualiteOptimisee: 'Optimizēts · 720p',
  qualiteOptimiseeTaille: 'Optimizēts · 720p · {size}',
  aideOptimisee:
    '„Optimizēts”: vieglāka 720p versija, paredzēta e-pastam un ziņojumapmaiņas lietotnēm.',
  cadrage: 'Kadrējums',
  aideVerticaleEntiere: 'Stāstiem un īsiem video: viss kadrs uz izpludināta fona.',
  aideVerticaleRecadree:
    'Stāstiem un īsiem video: kadrs tiek apgriezts, izvēlieties saglabājamo daļu.',
  aideCarreeEntiere: 'Plūsmām: viss kadrs uz izpludināta fona.',
  aideCarreeRecadree: 'Plūsmām: kadrs tiek apgriezts, izvēlieties saglabājamo daļu.',
  aideGif:
    '{seconds} s fragments no {position} (atskaņošanas pozīcija), bez skaņas. Ievietošanai e-pastā vai pieteikumā.',
  pasDeSon: 'Šim video nav skaņas.',
  sonSeul: 'Tikai skaņa M4A formātā (AAC).',
  sousTitresIncrustes: 'Iededzināti subtitri',
  sousTitresIncrustesAide: 'Ar ekrāna „Subtitri” stilu, vienmēr redzami.',
  mention: 'Kopīgotajam failam tiek pievienota norāde „{credit}”.',
  preparationVideo: 'Sagatavo video',
  preparationGif: 'Sagatavo GIF',
  preparationAudio: 'Sagatavo audio',
  preparationVideoPourcentage: 'Sagatavo video… {percent}%',
  preparationGifPourcentage: 'Sagatavo GIF… {percent}%',
  preparationAudioPourcentage: 'Sagatavo audio… {percent}%',
  tropLourde:
    'Pārāk liels lielākajai daļai e-pastu (ierobežojums ap 25 MB). Izvēlieties „Optimizēts” vai izmantojiet savu kopīgošanas mapi.',
  depasseLimite:
    'Fails pārsniedz 25 MB: lai iegūtu saiti, labāk izmantojiet savu kopīgošanas mapi.',

  // ShareDialog.tsx — actions
  copierVideo: 'Kopēt video',
  copierGif: 'Kopēt GIF',
  copierAudio: 'Kopēt audio',
  copierVideoAide: 'Pēc tam ielīmējiet to e-pastā vai ziņojumapmaiņas lietotnē',
  copierGifAide: 'Pēc tam ielīmējiet to e-pastā vai ziņojumapmaiņas lietotnē',
  copierAudioAide: 'Pēc tam ielīmējiet to e-pastā vai ziņojumapmaiņas lietotnē',
  partager: 'Kopīgot…',
  partagerAide: 'AirDrop, Mail, Ziņas un citas jūsu lietotnes',
  afficherDansDossier: 'Rādīt mapē',
  afficherDansDossierAide: 'Lai to pievienotu vai ievilktu no failu pārvaldnieka',
  exporter: 'Eksportēt…',
  exporterAide: 'Saglabāt kopiju jebkurā vietā',
  envoyerDossierPartage: 'Sūtīt uz manu kopīgošanas mapi',
  envoyerDossierPartageAide: '{folder} · pēc tam nokopējiet saiti no sava pakalpojuma',
  choisirDossierPartage: 'Izvēlēties kopīgošanas mapi…',
  choisirDossierPartageAide:
    'Sinhronizēta mape (OneDrive, Google Drive, Dropbox, iCloud), lai iegūtu saiti',
  changerDossier: 'Mainīt mapi',
} satisfies Catalog['partage']
