import type { Catalog } from '../../types'

export default {
  nbCaptures: { one: '{count} captura', many: '{count} capturas', other: '{count} capturas' },
  nbAnnotations: {
    one: '{count} anotação',
    many: '{count} anotações',
    other: '{count} anotações',
  },
  captureSupprimee: 'Captura enviada para a lixeira',
  aucuneCapture: 'Nenhuma captura de tela',
  aucuneCaptureTexte:
    'Capture uma área da tela, faça anotações e compartilhe a imagem com um clique.',
  prendreCapture: 'Fazer uma captura',
  ouRaccourci: 'ou {keys}',
  supprimerCapture: 'Excluir “{title}”',
  supprimerCaptureTitre: 'Excluir esta captura?',
  supprimerCaptureTexte: 'A imagem é enviada para a lixeira do computador, com as anotações.',
  annuler: 'Cancelar',
  supprimer: 'Excluir',

  choisirZone: 'Escolher a área da captura',
  glisserZone: 'Arraste para escolher uma área',
  toutEcran: 'Tela inteira',

  retourCaptures: 'Voltar às capturas',
  imageCopiee: 'Imagem copiada para a área de transferência',
  imageTelechargee: 'Imagem baixada',
  telechargementEchoue: 'Não foi possível baixar.',
  echapRevenir: 'Esc para voltar ao editor',
  quitter: 'Sair',
  retourBibliotheque: 'Voltar à biblioteca',
  enregistrementEnCours: 'Salvando…',
  enregistree: 'Salva',
  afficherDossier: 'Mostrar na pasta',
  telechargerPng: 'Baixar .png',
  copierImage: 'Copiar imagem',
  outilsAnnotation: 'Ferramentas de anotação',
  couleur: 'Cor {name}',
  annotations: 'Anotações',
  aucuneAnnotation:
    'Escolha uma ferramenta à esquerda e desenhe na imagem. O desfoque oculta informações confidenciais.',
  supprimerAnnotation: 'Excluir a anotação “{title}”',
  transformerVideo: 'Transformar em vídeo',
  transformerVideoTexte:
    'Explique esta captura em voz alta: o Sargo Clip mostra a imagem em tela cheia e abre o gravador.',
  commenterVideo: 'Comentar em vídeo',
  nouvelleCapture: 'Nova captura',
  texteAnnotation: 'Texto da anotação',
  votreTexte: 'Seu texto',

  lectureImpossible: 'Não foi possível ler a imagem',
  canevasIndisponible: 'Área de desenho indisponível',
  exportImpossible: 'Não foi possível exportar',
  bandeauInvitation: 'Baixe o seu grátis: {url}',

  enregistrementNonDemarre: 'Não foi possível iniciar a gravação.',
  enregistrementInterrompu: 'A gravação foi interrompida.',
} satisfies Catalog['capture']
