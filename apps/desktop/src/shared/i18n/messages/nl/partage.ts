import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Staand 9:16',
  formatCarree: 'Vierkant',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Midden',
  cadrageGauche: 'Links',
  cadrageDroite: 'Rechts',
  cadrageImageEntiere: 'Volledig beeld',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Het bestand kon niet worden voorbereid. {message}',
  partageEchoue: 'Delen is mislukt.',
  copieDansDossier: 'Gekopieerd naar “{folder}”: kopieer de link via je opslagdienst.',
  videoCopiee: 'Video gekopieerd: plak hem in een e-mail of gesprek.',
  gifCopie: 'GIF gekopieerd: plak hem in een e-mail of gesprek.',
  audioCopie: 'Audiobestand gekopieerd: plak het in een e-mail of gesprek.',
  videoExportee: 'Video geëxporteerd naar “{folder}”',
  gifExporte: 'GIF geëxporteerd naar “{folder}”',
  audioExporte: 'Audiobestand geëxporteerd naar “{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Video delen',
  fermer: 'Sluiten',
  glisserVers: 'Sleep naar een e-mail of gesprek',
  glisserMiniature: 'Sleep de miniatuur naar een e-mail of gesprek.',
  format: 'Formaat',
  qualite: 'Kwaliteit',
  qualiteOriginale: 'Origineel',
  qualiteOriginaleTaille: 'Origineel · {size}',
  qualiteOptimisee: 'Geoptimaliseerd · 720p',
  qualiteOptimiseeTaille: 'Geoptimaliseerd · 720p · {size}',
  aideOptimisee: '“Geoptimaliseerd”: lichtere 720p-versie, bedoeld voor e-mail en chat-apps.',
  cadrage: 'Kadrering',
  aideVerticaleEntiere:
    'Voor stories en korte video’s: het hele beeld, op een vervaagde achtergrond.',
  aideVerticaleRecadree:
    'Voor stories en korte video’s: het beeld wordt bijgesneden; kies welk deel je houdt.',
  aideCarreeEntiere: 'Voor feeds: het hele beeld, op een vervaagde achtergrond.',
  aideCarreeRecadree: 'Voor feeds: het beeld wordt bijgesneden; kies welk deel je houdt.',
  aideGif:
    'Fragment van {seconds} s vanaf {position} (afspeelpositie), zonder geluid. Om in een e-mail of ticket te plaatsen.',
  pasDeSon: 'Deze video heeft geen geluid.',
  sonSeul: 'Alleen het geluid, in M4A-indeling (AAC).',
  sousTitresIncrustes: 'Ingebrande ondertitels',
  sousTitresIncrustesAide: 'Met de stijl van het scherm Ondertitels, altijd zichtbaar.',
  mention: 'De vermelding “{credit}” wordt aan het gedeelde bestand toegevoegd.',
  preparationVideo: 'Video voorbereiden',
  preparationGif: 'GIF voorbereiden',
  preparationAudio: 'Audio voorbereiden',
  preparationVideoPourcentage: 'Video voorbereiden… {percent}%',
  preparationGifPourcentage: 'GIF voorbereiden… {percent}%',
  preparationAudioPourcentage: 'Audio voorbereiden… {percent}%',
  tropLourde:
    'Te groot voor de meeste e-mail (limiet van ongeveer 25 MB). Kies “Geoptimaliseerd” of gebruik je deelmap.',
  depasseLimite:
    'Het bestand is groter dan 25 MB: gebruik liever je deelmap om een link te krijgen.',

  // ShareDialog.tsx — actions
  copierVideo: 'Video kopiëren',
  copierGif: 'GIF kopiëren',
  copierAudio: 'Audio kopiëren',
  copierVideoAide: 'Plak hem daarna in een e-mail of chat-app',
  copierGifAide: 'Plak hem daarna in een e-mail of chat-app',
  copierAudioAide: 'Plak het daarna in een e-mail of chat-app',
  partager: 'Delen…',
  partagerAide: 'AirDrop, Mail, Berichten en je andere apps',
  afficherDansDossier: 'Tonen in map',
  afficherDansDossierAide: 'Om hem bij te voegen of vanuit je bestandsbeheer te slepen',
  exporter: 'Exporteren…',
  exporterAide: 'Een kopie bewaren waar je wilt',
  envoyerDossierPartage: 'Naar mijn deelmap sturen',
  envoyerDossierPartageAide: '{folder} · kopieer daarna de link via je dienst',
  choisirDossierPartage: 'Deelmap kiezen…',
  choisirDossierPartageAide:
    'Een gesynchroniseerde map (OneDrive, Google Drive, Dropbox, iCloud) om een link te krijgen',
  changerDossier: 'Andere map kiezen',
} satisfies Catalog['partage']
