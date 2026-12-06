import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Video',
  formatVerticale: 'Hochformat 9:16',
  formatCarree: 'Quadratisch',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Mitte',
  cadrageGauche: 'Links',
  cadrageDroite: 'Rechts',
  cadrageImageEntiere: 'Ganzes Bild',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Die Datei konnte nicht vorbereitet werden. {message}',
  partageEchoue: 'Teilen fehlgeschlagen.',
  copieDansDossier: 'In „{folder}“ kopiert: Kopieren Sie den Link in Ihrem Speicherdienst.',
  videoCopiee: 'Video kopiert: Fügen Sie es in eine E-Mail oder einen Chat ein.',
  gifCopie: 'GIF kopiert: Fügen Sie es in eine E-Mail oder einen Chat ein.',
  audioCopie: 'Audiodatei kopiert: Fügen Sie sie in eine E-Mail oder einen Chat ein.',
  videoExportee: 'Video nach „{folder}“ exportiert',
  gifExporte: 'GIF nach „{folder}“ exportiert',
  audioExporte: 'Audiodatei nach „{folder}“ exportiert',

  // ShareDialog.tsx — dialog
  titre: 'Video teilen',
  fermer: 'Schließen',
  glisserVers: 'In eine E-Mail oder einen Chat ziehen',
  glisserMiniature: 'Ziehen Sie die Miniatur in eine E-Mail oder einen Chat.',
  format: 'Format',
  qualite: 'Qualität',
  qualiteOriginale: 'Original',
  qualiteOriginaleTaille: 'Original · {size}',
  qualiteOptimisee: 'Optimiert · 720p',
  qualiteOptimiseeTaille: 'Optimiert · 720p · {size}',
  aideOptimisee: '„Optimiert“: leichtere 720p-Version für E-Mail und Messenger.',
  cadrage: 'Bildausschnitt',
  aideVerticaleEntiere: 'Für Storys und kurze Videos: das ganze Bild auf unscharfem Hintergrund.',
  aideVerticaleRecadree:
    'Für Storys und kurze Videos: Das Bild wird zugeschnitten, wählen Sie den sichtbaren Teil.',
  aideCarreeEntiere: 'Für Feeds: das ganze Bild auf unscharfem Hintergrund.',
  aideCarreeRecadree: 'Für Feeds: Das Bild wird zugeschnitten, wählen Sie den sichtbaren Teil.',
  aideGif:
    'Ausschnitt von {seconds} s ab {position} (Wiedergabeposition), ohne Ton. Zum Einfügen in eine E-Mail oder ein Ticket.',
  pasDeSon: 'Dieses Video hat keinen Ton.',
  sonSeul: 'Nur der Ton, im Format M4A (AAC).',
  sousTitresIncrustes: 'Eingebrannte Untertitel',
  sousTitresIncrustesAide: 'Im Stil des Bildschirms „Untertitel“, immer sichtbar.',
  mention: 'Der Hinweis „{credit}“ wird der geteilten Datei hinzugefügt.',
  preparationVideo: 'Video wird vorbereitet',
  preparationGif: 'GIF wird vorbereitet',
  preparationAudio: 'Audio wird vorbereitet',
  preparationVideoPourcentage: 'Video wird vorbereitet… {percent} %',
  preparationGifPourcentage: 'GIF wird vorbereitet… {percent} %',
  preparationAudioPourcentage: 'Audio wird vorbereitet… {percent} %',
  tropLourde:
    'Zu groß für die meisten E-Mails (Grenze etwa 25 MB). Wählen Sie „Optimiert“ oder nutzen Sie Ihren Freigabeordner.',
  depasseLimite:
    'Die Datei ist größer als 25 MB: Nutzen Sie lieber Ihren Freigabeordner, um einen Link zu erhalten.',

  // ShareDialog.tsx — actions
  copierVideo: 'Video kopieren',
  copierGif: 'GIF kopieren',
  copierAudio: 'Audio kopieren',
  copierVideoAide: 'Dann in eine E-Mail oder einen Messenger einfügen',
  copierGifAide: 'Dann in eine E-Mail oder einen Messenger einfügen',
  copierAudioAide: 'Dann in eine E-Mail oder einen Messenger einfügen',
  partager: 'Teilen…',
  partagerAide: 'AirDrop, Mail, Nachrichten und Ihre anderen Apps',
  afficherDansDossier: 'Im Ordner zeigen',
  afficherDansDossierAide: 'Zum Anhängen oder Ziehen aus dem Dateimanager',
  exporter: 'Exportieren…',
  exporterAide: 'Eine Kopie an beliebiger Stelle speichern',
  envoyerDossierPartage: 'An meinen Freigabeordner senden',
  envoyerDossierPartageAide: '{folder} · dann den Link in Ihrem Dienst kopieren',
  choisirDossierPartage: 'Freigabeordner wählen…',
  choisirDossierPartageAide:
    'Ein synchronisierter Ordner (OneDrive, Google Drive, Dropbox, iCloud), um einen Link zu erhalten',
  changerDossier: 'Ordner ändern',
} satisfies Catalog['partage']
