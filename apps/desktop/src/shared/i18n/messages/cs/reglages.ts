import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Nastavení',
  ongletGeneral: 'Obecné',
  ongletEnregistrement: 'Nahrávání',
  ongletSousTitres: 'Titulky',
  ongletDonnees: 'Data',
  ongletAPropos: 'O aplikaci',
  enregistrer: 'Uložit',
  annuler: 'Zrušit',
  supprimer: 'Smazat',
  modificationsEnregistrees: 'Změny uloženy',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Jazyk',
  langueOrdinateur: 'Jazyk počítače',
  langueRedemarrage: 'Nový jazyk se použije po restartu Sargo Clip.',
  redemarrerMaintenant: 'Restartovat nyní',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Složka pro sdílení',
  partageLead:
    'Synchronizovaná složka (OneDrive, Google Drive, Dropbox, iCloud…), do které „Odeslat do mé složky pro sdílení“ kopíruje vaše videa.',
  aucunDossier: 'Není vybrána žádná složka.',
  changerDossier: 'Změnit složku…',
  choisirDossier: 'Vybrat složku…',
  retirer: 'Odebrat',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Aktualizace',
  majLead: 'Nové verze se zveřejňují na stránce projektu na GitHubu.',
  majAuDemarrage: 'Hledat při spuštění',
  majAuDemarrageAide: 'Zjišťuje se jen číslo nejnovější verze; žádná data se neodesílají.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Nahrávání',
  recLead: 'Nastavení použitá pro každou novou nahrávku.',
  qualiteVideo: 'Kvalita videa',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: rozlišení obrazovky, nejvýše 1440p. 4K vytváří větší soubory.',
  compteARebours: 'Odpočet',
  compteAReboursAide: 'Tři sekundy před začátkem',
  inverserCamera: 'Zrcadlit kameru',
  inverserCameraAide: 'Zrcadlový obraz v bublině',
  sonOrdinateur: 'Zvuk počítače',
  sonOrdinateurAide: 'Nahrává se spolu s mikrofonem (videa, hudba, oznámení)',
  surlignerClics: 'Zvýraznit kliknutí',
  surlignerClicsAideMac:
    'V režimu Obrazovka nebo Oblast. macOS požádá o oprávnění „Sledování vstupu“.',
  surlignerClicsAide: 'V režimu Obrazovka nebo Oblast: červený kroužek při každém kliknutí',
  zoomClics: 'Přiblížení na kliknutí',
  zoomClicsAide: 'V režimu Obrazovka nebo Oblast: přiblížení navržená při střihu',
  masquerIcones: 'Skrýt ikony na ploše',
  masquerIconesAide: 'Během nahrávání; po zastavení se vrátí',
  raccourcisTitre: 'Klávesové zkratky',
  raccourciDemarrer: 'Spustit / zastavit',
  raccourciRepere: 'Přidat značku (během nahrávání)',
  raccourciCapture: 'Snímek obrazovky',
  raccourciRechercher: 'Hledat',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Titulky',
  sousTitresLead: 'Přepis v tomto počítači, bez odesílání zvuku.',
  genererAuto: 'Vytvářet automaticky',
  genererAutoAide: 'Hned po skončení nahrávání, jakmile je model nainstalován',
  langueParlee: 'Mluvený jazyk',
  detecter: 'Rozpoznat',
  langueFr: 'Francouzština',
  langueEn: 'Angličtina',
  langueEs: 'Španělština',
  langueDe: 'Němčina',
  langueIt: 'Italština',
  languePt: 'Portugalština',
  langueNl: 'Nizozemština',
  langueAr: 'Arabština',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Model pro přepis smazán',
  modeleTitre: 'Model pro přepis',
  modeleLead: 'Whisper, stažený jen jednou a pak používaný offline.',
  modeleTelechargement: 'Stahování: {received} z {total}',
  modeleProgression: 'Stahování modelu',
  annulerTelechargement: 'Zrušit stahování',
  modeleInstalle: 'Nainstalováno · {size}',
  supprimerModele: 'Smazat model…',
  modeleNonInstalle: 'Nenainstalováno · ke stažení {size}',
  telechargerModele: 'Stáhnout model',
  supprimerModeleTitre: 'Smazat model pro přepis?',
  supprimerModeleTexte:
    'Už vytvořené titulky zůstanou zachovány. K přepisu nových videí bude nutné model znovu stáhnout ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Úložiště',
  stockageLead: 'Vaše videa zůstávají v tomto počítači.',
  stockageUtilise: {
    one: 'Využito {size} · {count} video',
    few: 'Využito {size} · {count} videa',
    many: 'Využito {size} · {count} videa',
    other: 'Využito {size} · {count} videí',
  },
  ouvrirDossier: 'Otevřít složku',
  conservationTitre: 'Uchovávání',
  conservationLead:
    'Archivovaná videa se po této době přesunou do koše a o 30 dní později se smažou.',
  conservationLabel: 'Uchovávání archivovaných videí',
  conservation6Mois: '6 měsíců',
  conservation1An: '1 rok',
  conservation2Ans: '2 roky',
  conservationJamais: 'Nikdy',

  // screens/reglages/Reglages.tsx — About
  version: 'Verze {version}',
  licenceTexte:
    'Svobodná a bezplatná aplikace, kterou vydává Sargo Digital pod licencí Apache 2.0.',
  redemarrerInstaller: 'Restartovat a nainstalovat',
  ouvrirPageProjet: 'Otevřít stránku projektu',
  rechercherMaj: 'Vyhledat aktualizace',
  licencesTitre: 'Licence a zdrojový kód',
  licencesLead:
    'Sargo Clip využívá svobodný software, mimo jiné Electron, FFmpeg (licence GPL) a ONNX Runtime. Zdrojový kód aplikace i FFmpeg je k dispozici.',
  voirLicences: 'Zobrazit licence',
  codeSource: 'Zdrojový kód',
  confidentialiteTitre: 'Soukromí',
  confidentialiteLead:
    'Žádný účet, žádné statistiky používání. Vaše videa, přepisy a nastavení zůstávají v tomto počítači. Internet slouží jen ke stažení modelu pro přepis (pokud souhlasíte) a k hledání aktualizací (lze vypnout).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Od spuštění se aktualizace nehledaly.',
  majEtatRecherche: 'Hledání nové verze…',
  majEtatAJour: 'Máte nejnovější verzi.',
  majEtatDisponible: 'K dispozici je verze {version}, stahování…',
  majEtatTelechargement: 'Stahování verze {version}: {percent} %',
  majEtatPrete: 'Verze {version} je připravena. Nainstalujete ji restartem.',
  majEtatNonPrisEnCharge:
    'Automatické aktualizace jsou k dispozici v nainstalované aplikaci. Nové verze si můžete stáhnout ze stránky projektu.',
} satisfies Catalog['reglages']
