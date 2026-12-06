import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Videó',
  formatVerticale: 'Álló 9:16',
  formatCarree: 'Négyzetes',
  formatGif: 'GIF',
  formatAudio: 'Hang',
  cadrageCentre: 'Közép',
  cadrageGauche: 'Bal',
  cadrageDroite: 'Jobb',
  cadrageImageEntiere: 'Teljes kép',

  // ShareDialog.tsx — messages
  preparationEchouee: 'A fájlt nem sikerült előkészíteni. {message}',
  partageEchoue: 'A megosztás sikertelen.',
  copieDansDossier:
    'Átmásolva ide: „{folder}”. A hivatkozást a tárhelyszolgáltatásából másolhatja ki.',
  videoCopiee: 'Videó másolva: illessze be egy e-mailbe vagy beszélgetésbe.',
  gifCopie: 'GIF másolva: illessze be egy e-mailbe vagy beszélgetésbe.',
  audioCopie: 'Hangfájl másolva: illessze be egy e-mailbe vagy beszélgetésbe.',
  videoExportee: 'Videó exportálva ide: „{folder}”',
  gifExporte: 'GIF exportálva ide: „{folder}”',
  audioExporte: 'Hangfájl exportálva ide: „{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Videó megosztása',
  fermer: 'Bezárás',
  glisserVers: 'Húzza egy e-mailbe vagy beszélgetésbe',
  glisserMiniature: 'Húzza a bélyegképet egy e-mailbe vagy beszélgetésbe.',
  format: 'Formátum',
  qualite: 'Minőség',
  qualiteOriginale: 'Eredeti',
  qualiteOriginaleTaille: 'Eredeti · {size}',
  qualiteOptimisee: 'Optimalizált · 720p',
  qualiteOptimiseeTaille: 'Optimalizált · 720p · {size}',
  aideOptimisee: '„Optimalizált”: könnyebb, 720p-s változat e-mailhez és üzenetküldőkhöz.',
  cadrage: 'Képkivágás',
  aideVerticaleEntiere: 'Történetekhez és rövid videókhoz: a teljes kép, elmosott háttér előtt.',
  aideVerticaleRecadree:
    'Történetekhez és rövid videókhoz: a kép körbe van vágva, válassza ki a megtartandó részt.',
  aideCarreeEntiere: 'Hírfolyamokhoz: a teljes kép, elmosott háttér előtt.',
  aideCarreeRecadree: 'Hírfolyamokhoz: a kép körbe van vágva, válassza ki a megtartandó részt.',
  aideGif:
    'Részlet: {seconds} mp, kezdete: {position} (lejátszási pozíció), hang nélkül. E-mailbe vagy hibajegybe illesztéshez.',
  pasDeSon: 'Ennek a videónak nincs hangja.',
  sonSeul: 'Csak a hang, M4A (AAC) formátumban.',
  sousTitresIncrustes: 'Beégetett feliratok',
  sousTitresIncrustesAide: 'A Feliratok képernyőn beállított stílussal, mindig láthatók.',
  mention: 'A megosztott fájlra rákerül ez a szöveg: „{credit}”.',
  preparationVideo: 'Videó előkészítése',
  preparationGif: 'GIF előkészítése',
  preparationAudio: 'Hang előkészítése',
  preparationVideoPourcentage: 'Videó előkészítése… {percent}%',
  preparationGifPourcentage: 'GIF előkészítése… {percent}%',
  preparationAudioPourcentage: 'Hang előkészítése… {percent}%',
  tropLourde:
    'Túl nagy a legtöbb e-mailhez (kb. 25 MB a korlát). Válassza az „Optimalizált” lehetőséget, vagy használja a megosztási mappát.',
  depasseLimite:
    'A fájl nagyobb 25 MB-nál: hivatkozás készítéséhez inkább a megosztási mappát használja.',

  // ShareDialog.tsx — actions
  copierVideo: 'Videó másolása',
  copierGif: 'GIF másolása',
  copierAudio: 'Hang másolása',
  copierVideoAide: 'Majd illessze be egy e-mailbe vagy üzenetbe',
  copierGifAide: 'Majd illessze be egy e-mailbe vagy üzenetbe',
  copierAudioAide: 'Majd illessze be egy e-mailbe vagy üzenetbe',
  partager: 'Megosztás…',
  partagerAide: 'AirDrop, Mail, Üzenetek és más alkalmazások',
  afficherDansDossier: 'Megjelenítés a mappában',
  afficherDansDossierAide: 'Csatoláshoz vagy áthúzáshoz a fájlkezelőből',
  exporter: 'Exportálás…',
  exporterAide: 'Másolat mentése tetszőleges helyre',
  envoyerDossierPartage: 'Küldés a megosztási mappába',
  envoyerDossierPartageAide: '{folder} · majd másolja ki a hivatkozást a szolgáltatásból',
  choisirDossierPartage: 'Megosztási mappa kiválasztása…',
  choisirDossierPartageAide:
    'Szinkronizált mappa (OneDrive, Google Drive, Dropbox, iCloud) hivatkozás készítéséhez',
  changerDossier: 'Másik mappa',
} satisfies Catalog['partage']
