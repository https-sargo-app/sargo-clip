import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Wideo',
  formatVerticale: 'Pionowy 9:16',
  formatCarree: 'Kwadrat',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Środek',
  cadrageGauche: 'Lewa',
  cadrageDroite: 'Prawa',
  cadrageImageEntiere: 'Cały kadr',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Nie udało się przygotować pliku. {message}',
  partageEchoue: 'Udostępnianie nie powiodło się.',
  copieDansDossier: 'Skopiowano do „{folder}”: skopiuj link w swojej usłudze przechowywania.',
  videoCopiee: 'Skopiowano film: wklej go do e-maila lub rozmowy.',
  gifCopie: 'Skopiowano GIF: wklej go do e-maila lub rozmowy.',
  audioCopie: 'Skopiowano plik audio: wklej go do e-maila lub rozmowy.',
  videoExportee: 'Wyeksportowano film do „{folder}”',
  gifExporte: 'Wyeksportowano GIF do „{folder}”',
  audioExporte: 'Wyeksportowano plik audio do „{folder}”',

  // ShareDialog.tsx — dialog
  titre: 'Udostępnij film',
  fermer: 'Zamknij',
  glisserVers: 'Przeciągnij do e-maila lub rozmowy',
  glisserMiniature: 'Przeciągnij miniaturę do e-maila lub rozmowy.',
  format: 'Format',
  qualite: 'Jakość',
  qualiteOriginale: 'Oryginalna',
  qualiteOriginaleTaille: 'Oryginalna · {size}',
  qualiteOptimisee: 'Zoptymalizowana · 720p',
  qualiteOptimiseeTaille: 'Zoptymalizowana · 720p · {size}',
  aideOptimisee: '„Zoptymalizowana”: lżejsza wersja 720p do e-maili i komunikatorów.',
  cadrage: 'Kadrowanie',
  aideVerticaleEntiere: 'Do relacji i krótkich filmów: cały kadr na rozmytym tle.',
  aideVerticaleRecadree:
    'Do relacji i krótkich filmów: obraz jest przycięty, wybierz część do zachowania.',
  aideCarreeEntiere: 'Do kanałów społecznościowych: cały kadr na rozmytym tle.',
  aideCarreeRecadree:
    'Do kanałów społecznościowych: obraz jest przycięty, wybierz część do zachowania.',
  aideGif:
    'Fragment {seconds} s od {position} (pozycja odtwarzania), bez dźwięku. Do wstawienia w e-mail lub zgłoszenie.',
  pasDeSon: 'Ten film nie ma dźwięku.',
  sonSeul: 'Sam dźwięk w formacie M4A (AAC).',
  sousTitresIncrustes: 'Wtopione napisy',
  sousTitresIncrustesAide: 'W stylu z ekranu Napisy, zawsze widoczne.',
  mention: 'Do udostępnianego pliku zostanie dodany dopisek „{credit}”.',
  preparationVideo: 'Przygotowywanie filmu',
  preparationGif: 'Przygotowywanie GIF-a',
  preparationAudio: 'Przygotowywanie dźwięku',
  preparationVideoPourcentage: 'Przygotowywanie filmu… {percent}%',
  preparationGifPourcentage: 'Przygotowywanie GIF-a… {percent}%',
  preparationAudioPourcentage: 'Przygotowywanie dźwięku… {percent}%',
  tropLourde:
    'Za duży dla większości poczty e-mail (limit ok. 25 MB). Wybierz „Zoptymalizowana” lub użyj folderu udostępniania.',
  depasseLimite: 'Plik przekracza 25 MB: lepiej użyj folderu udostępniania, aby uzyskać link.',

  // ShareDialog.tsx — actions
  copierVideo: 'Kopiuj film',
  copierGif: 'Kopiuj GIF',
  copierAudio: 'Kopiuj audio',
  copierVideoAide: 'Potem wklej go do e-maila lub komunikatora',
  copierGifAide: 'Potem wklej go do e-maila lub komunikatora',
  copierAudioAide: 'Potem wklej je do e-maila lub komunikatora',
  partager: 'Udostępnij…',
  partagerAide: 'AirDrop, Mail, Wiadomości i inne aplikacje',
  afficherDansDossier: 'Pokaż w folderze',
  afficherDansDossierAide: 'Aby go załączyć lub przeciągnąć z menedżera plików',
  exporter: 'Eksportuj…',
  exporterAide: 'Zapisz kopię w dowolnym miejscu',
  envoyerDossierPartage: 'Wyślij do mojego folderu udostępniania',
  envoyerDossierPartageAide: '{folder} · potem skopiuj link w swojej usłudze',
  choisirDossierPartage: 'Wybierz folder udostępniania…',
  choisirDossierPartageAide:
    'Synchronizowany folder (OneDrive, Google Drive, Dropbox, iCloud), aby uzyskać link',
  changerDossier: 'Zmień folder',
} satisfies Catalog['partage']
