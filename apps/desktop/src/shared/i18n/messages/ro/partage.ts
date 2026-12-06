import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Vertical 9:16',
  formatCarree: 'Pătrat',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Centru',
  cadrageGauche: 'Stânga',
  cadrageDroite: 'Dreapta',
  cadrageImageEntiere: 'Imagine întreagă',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Fișierul nu a putut fi pregătit. {message}',
  partageEchoue: 'Partajarea a eșuat.',
  copieDansDossier: 'Copiat în „{folder}”: copiați linkul din serviciul de stocare.',
  videoCopiee: 'Videoclip copiat: lipiți-l într-un e-mail sau într-o conversație.',
  gifCopie: 'GIF copiat: lipiți-l într-un e-mail sau într-o conversație.',
  audioCopie: 'Fișier audio copiat: lipiți-l într-un e-mail sau într-o conversație.',
  videoExportee: 'Videoclip exportat în „{folder}”',
  gifExporte: 'GIF exportat în „{folder}”',
  audioExporte: 'Fișier audio exportat în „{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Partajează videoclipul',
  fermer: 'Închide',
  glisserVers: 'Trageți într-un e-mail sau într-o conversație',
  glisserMiniature: 'Trageți miniatura într-un e-mail sau într-o conversație.',
  format: 'Format',
  qualite: 'Calitate',
  qualiteOriginale: 'Originală',
  qualiteOriginaleTaille: 'Originală · {size}',
  qualiteOptimisee: 'Optimizată · 720p',
  qualiteOptimiseeTaille: 'Optimizată · 720p · {size}',
  aideOptimisee:
    '„Optimizată”: versiune 720p mai ușoară, gândită pentru e-mail și aplicații de mesagerie.',
  cadrage: 'Încadrare',
  aideVerticaleEntiere:
    'Pentru povești și videoclipuri scurte: toată imaginea, pe un fundal estompat.',
  aideVerticaleRecadree:
    'Pentru povești și videoclipuri scurte: imaginea este reîncadrată, alegeți partea păstrată.',
  aideCarreeEntiere: 'Pentru fluxuri de știri: toată imaginea, pe un fundal estompat.',
  aideCarreeRecadree:
    'Pentru fluxuri de știri: imaginea este reîncadrată, alegeți partea păstrată.',
  aideGif:
    'Extras de {seconds} s începând de la {position} (poziția de redare), fără sunet. Pentru a-l insera într-un e-mail sau un tichet.',
  pasDeSon: 'Acest videoclip nu are sunet.',
  sonSeul: 'Doar sunetul, în format M4A (AAC).',
  sousTitresIncrustes: 'Subtitrări încorporate',
  sousTitresIncrustesAide: 'Cu stilul din ecranul Subtitrări, mereu vizibile.',
  mention: 'Mențiunea „{credit}” este adăugată în fișierul partajat.',
  preparationVideo: 'Se pregătește videoclipul',
  preparationGif: 'Se pregătește GIF-ul',
  preparationAudio: 'Se pregătește fișierul audio',
  preparationVideoPourcentage: 'Se pregătește videoclipul… {percent}%',
  preparationGifPourcentage: 'Se pregătește GIF-ul… {percent}%',
  preparationAudioPourcentage: 'Se pregătește fișierul audio… {percent}%',
  tropLourde:
    'Prea mare pentru majoritatea e-mailurilor (limită de circa 25 MB). Alegeți „Optimizată” sau folosiți dosarul de partajare.',
  depasseLimite:
    'Fișierul depășește 25 MB: folosiți mai bine dosarul de partajare pentru a obține un link.',

  // ShareDialog.tsx — actions
  copierVideo: 'Copiază videoclipul',
  copierGif: 'Copiază GIF-ul',
  copierAudio: 'Copiază audio',
  copierVideoAide: 'Apoi lipiți-l într-un e-mail sau într-o aplicație de mesagerie',
  copierGifAide: 'Apoi lipiți-l într-un e-mail sau într-o aplicație de mesagerie',
  copierAudioAide: 'Apoi lipiți-l într-un e-mail sau într-o aplicație de mesagerie',
  partager: 'Partajează…',
  partagerAide: 'AirDrop, Mail, Mesaje și celelalte aplicații',
  afficherDansDossier: 'Afișează în dosar',
  afficherDansDossierAide: 'Pentru a-l atașa sau a-l trage din managerul de fișiere',
  exporter: 'Exportă…',
  exporterAide: 'Salvați o copie unde doriți',
  envoyerDossierPartage: 'Trimite în dosarul de partajare',
  envoyerDossierPartageAide: '{folder} · apoi copiați linkul din serviciul dvs.',
  choisirDossierPartage: 'Alege un dosar de partajare…',
  choisirDossierPartageAide:
    'Un dosar sincronizat (OneDrive, Google Drive, Dropbox, iCloud) pentru a obține un link',
  changerDossier: 'Schimbă dosarul',
} satisfies Catalog['partage']
