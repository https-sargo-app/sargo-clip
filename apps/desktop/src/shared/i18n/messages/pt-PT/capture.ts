import type { Catalog } from '../../types'

export default {
  nbCaptures: { one: '{count} captura', many: '{count} capturas', other: '{count} capturas' },
  nbAnnotations: {
    one: '{count} anotação',
    many: '{count} anotações',
    other: '{count} anotações',
  },
  captureSupprimee: 'Captura enviada para o lixo',
  aucuneCapture: 'Nenhuma captura de ecrã',
  aucuneCaptureTexte: 'Capture uma área do ecrã, faça anotações e partilhe a imagem com um clique.',
  prendreCapture: 'Fazer uma captura',
  ouRaccourci: 'ou {keys}',
  supprimerCapture: 'Eliminar «{title}»',
  supprimerCaptureTitre: 'Eliminar esta captura?',
  supprimerCaptureTexte: 'A imagem é enviada para o lixo do computador, com as anotações.',
  annuler: 'Cancelar',
  supprimer: 'Eliminar',

  choisirZone: 'Escolher a área da captura',
  glisserZone: 'Arraste para escolher uma área',
  toutEcran: 'Ecrã inteiro',

  retourCaptures: 'Voltar às capturas',
  imageCopiee: 'Imagem copiada para a área de transferência',
  imageTelechargee: 'Imagem transferida',
  telechargementEchoue: 'Não foi possível transferir.',
  echapRevenir: 'Esc para voltar ao editor',
  quitter: 'Sair',
  retourBibliotheque: 'Voltar à biblioteca',
  enregistrementEnCours: 'A guardar…',
  enregistree: 'Guardada',
  afficherDossier: 'Mostrar na pasta',
  telechargerPng: 'Transferir .png',
  copierImage: 'Copiar imagem',
  outilsAnnotation: 'Ferramentas de anotação',
  couleur: 'Cor {name}',
  annotations: 'Anotações',
  aucuneAnnotation:
    'Escolha uma ferramenta à esquerda e desenhe na imagem. A desfocagem oculta informações confidenciais.',
  supprimerAnnotation: 'Eliminar a anotação «{title}»',
  transformerVideo: 'Transformar em vídeo',
  transformerVideoTexte:
    'Explique esta captura em voz alta: o Sargo Clip mostra a imagem em ecrã inteiro e abre o gravador.',
  commenterVideo: 'Comentar em vídeo',
  nouvelleCapture: 'Nova captura',
  texteAnnotation: 'Texto da anotação',
  votreTexte: 'O seu texto',

  lectureImpossible: 'Não foi possível ler a imagem',
  canevasIndisponible: 'Área de desenho indisponível',
  exportImpossible: 'Não foi possível exportar',
  bandeauInvitation: 'Transfira o seu gratuitamente: {url}',

  enregistrementNonDemarre: 'Não foi possível iniciar a gravação.',
  enregistrementInterrompu: 'A gravação foi interrompida.',
} satisfies Catalog['capture']
