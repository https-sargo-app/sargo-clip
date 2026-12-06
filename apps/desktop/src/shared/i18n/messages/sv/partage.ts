import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Stående 9:16',
  formatCarree: 'Kvadratisk',
  formatGif: 'GIF',
  formatAudio: 'Ljud',
  cadrageCentre: 'Mitten',
  cadrageGauche: 'Vänster',
  cadrageDroite: 'Höger',
  cadrageImageEntiere: 'Hela bilden',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Filen kunde inte förberedas. {message}',
  partageEchoue: 'Delningen misslyckades.',
  copieDansDossier: 'Kopierad till ”{folder}”: kopiera länken från din lagringstjänst.',
  videoCopiee: 'Videon har kopierats: klistra in den i e-post eller en chatt.',
  gifCopie: 'GIF:en har kopierats: klistra in den i e-post eller en chatt.',
  audioCopie: 'Ljudfilen har kopierats: klistra in den i e-post eller en chatt.',
  videoExportee: 'Videon har exporterats till ”{folder}”',
  gifExporte: 'GIF:en har exporterats till ”{folder}”',
  audioExporte: 'Ljudfilen har exporterats till ”{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Dela video',
  fermer: 'Stäng',
  glisserVers: 'Dra till e-post eller en chatt',
  glisserMiniature: 'Dra miniatyren till e-post eller en chatt.',
  format: 'Format',
  qualite: 'Kvalitet',
  qualiteOriginale: 'Original',
  qualiteOriginaleTaille: 'Original · {size}',
  qualiteOptimisee: 'Optimerad · 720p',
  qualiteOptimiseeTaille: 'Optimerad · 720p · {size}',
  aideOptimisee: '”Optimerad”: en lättare 720p-version, gjord för e-post och chattappar.',
  cadrage: 'Beskärning',
  aideVerticaleEntiere: 'För stories och korta videor: hela bilden, på en oskarp bakgrund.',
  aideVerticaleRecadree:
    'För stories och korta videor: bilden beskärs, välj vilken del som ska behållas.',
  aideCarreeEntiere: 'För flöden: hela bilden, på en oskarp bakgrund.',
  aideCarreeRecadree: 'För flöden: bilden beskärs, välj vilken del som ska behållas.',
  aideGif:
    'Klipp på {seconds} s från {position} (uppspelningsposition), utan ljud. För att infoga i e-post eller ett ärende.',
  pasDeSon: 'Den här videon har inget ljud.',
  sonSeul: 'Endast ljudet, i formatet M4A (AAC).',
  sousTitresIncrustes: 'Inbrända undertexter',
  sousTitresIncrustesAide: 'Med stilen från skärmen Undertexter, alltid synliga.',
  mention: 'Texten ”{credit}” läggs till i den delade filen.',
  preparationVideo: 'Förbereder videon',
  preparationGif: 'Förbereder GIF:en',
  preparationAudio: 'Förbereder ljudet',
  preparationVideoPourcentage: 'Förbereder videon… {percent} %',
  preparationGifPourcentage: 'Förbereder GIF:en… {percent} %',
  preparationAudioPourcentage: 'Förbereder ljudet… {percent} %',
  tropLourde:
    'För stor för de flesta e-posttjänster (gräns på cirka 25 MB). Välj ”Optimerad” eller använd din delningsmapp.',
  depasseLimite:
    'Filen är större än 25 MB: använd hellre din delningsmapp för att få en länk.',

  // ShareDialog.tsx — actions
  copierVideo: 'Kopiera video',
  copierGif: 'Kopiera GIF',
  copierAudio: 'Kopiera ljud',
  copierVideoAide: 'Klistra sedan in den i e-post eller en chattapp',
  copierGifAide: 'Klistra sedan in den i e-post eller en chattapp',
  copierAudioAide: 'Klistra sedan in det i e-post eller en chattapp',
  partager: 'Dela…',
  partagerAide: 'AirDrop, Mail, Meddelanden och dina andra appar',
  afficherDansDossier: 'Visa i mapp',
  afficherDansDossierAide: 'För att bifoga den eller dra den från filhanteraren',
  exporter: 'Exportera…',
  exporterAide: 'Spara en kopia var du vill',
  envoyerDossierPartage: 'Skicka till min delningsmapp',
  envoyerDossierPartageAide: '{folder} · kopiera sedan länken från din tjänst',
  choisirDossierPartage: 'Välj en delningsmapp…',
  choisirDossierPartageAide:
    'En synkroniserad mapp (OneDrive, Google Drive, Dropbox, iCloud) för att få en länk',
  changerDossier: 'Byt mapp',
} satisfies Catalog['partage']
