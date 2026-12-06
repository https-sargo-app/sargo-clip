import type { Catalog } from '../../types'

export default {
  infoBulleEnregistrement: 'Sargo Clip — gravando',
  menuNouvelEnregistrement: 'Nova gravação',
  menuCapture: 'Captura de tela',
  menuBibliotheque: 'Biblioteca',
  menuQuitter: 'Sair do Sargo Clip',

  captureEcranImpossible: 'Não foi possível capturar a tela.',
  fenetreSansNom: 'Janela',
  choisirZone: 'Escolha a área que deseja gravar.',
  aucunEcran: 'Nenhuma tela para gravar.',
  choisirFenetre: 'Escolha a janela que deseja gravar.',
  expediteurInconnu: 'Remetente desconhecido.',
  operationInconnue: 'Operação desconhecida.',
  erreurInterne: 'Ocorreu um erro. Tente novamente em instantes.',
  formatInconnu: 'Formato desconhecido.',

  choisirImageFond: 'Escolher uma imagem de fundo',
  filtreImages: 'Imagens',
  telechargerCapture: 'Baixar a captura',
  nomCaptureDefaut: 'Captura',
  filtreImagePng: 'Imagem PNG',
  importerVideo: 'Importar um vídeo',
  filtreVideos: 'Vídeos',
  exporterVideo: 'Exportar o vídeo',
  exporterGif: 'Exportar (imagem animada)',
  exporterAudio: 'Exportar (áudio)',
  filtreVideo: 'Vídeo',
  filtreImageAnimee: 'Imagem animada',
  filtreAudio: 'Áudio',
  choisirDossierPartage: 'Escolher uma pasta compartilhada',
  choisirDossierPartageMessage:
    'Escolha uma pasta sincronizada (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Legendas',
  exporterSousTitres: 'Exportar as legendas',
  filtreSousTitres: 'Legendas SubRip',

  ecranIntegre: 'Tela integrada',
  ecranNumero: 'Tela {n}',
  sourcePleinEcran: 'Tela cheia · {name}',
  sourceFenetre: 'Janela · {name}',

  videoIntrouvable: 'Vídeo não encontrado.',
  dossierIntrouvable: 'Pasta não encontrada.',
  titreVide: 'O título não pode ficar vazio.',
  chapitresInvalides: 'Capítulos inválidos.',
  tagsInvalides: 'Etiquetas inválidas.',
  placerDansCorbeille: 'Primeiro, mova o vídeo para a lixeira.',
  copieDe: 'Cópia de {title}',
  nomDossierVide: 'Dê um nome à pasta.',
  nomDossierTropLong: 'Nome longo demais (no máximo {max} caracteres).',

  captureIntrouvable: 'Esta captura não existe mais.',
  identifiantInvalide: 'Identificador inválido.',
  texteInvalide: 'Texto inválido.',

  majServeurInjoignable:
    'Não foi possível acessar o servidor de atualizações. Verifique a conexão.',
  majEchec: 'A verificação de atualizações falhou.',

  transcriptionAnnulee: 'Transcrição cancelada.',
  modeleOccupe: 'Aguarde o fim da transcrição em andamento antes de excluir o modelo.',
  modeleAbsent: 'Primeiro, baixe o modelo de transcrição.',
  transcriptionEchouee: 'A transcrição falhou.',
  telechargementModeleImpossible:
    'Não foi possível baixar. Verifique sua conexão com a internet e tente novamente.',

  modeleErreurHttp: 'Não foi possível baixar (erro {status}).',
  modeleReponseVide: 'Não foi possível baixar (resposta vazia).',
  modeleFichierInattendu: 'Arquivo do modelo inesperado.',
  modeleInterrompu: 'Download interrompido. Tente novamente.',
  modeleAltere: 'O arquivo {file} do modelo está corrompido. Tente novamente.',

  moteurArrete: 'O mecanismo de transcrição parou.',
  transcriptionEchoueeDetail: 'A transcrição falhou: {detail}',

  ffmpegIndisponible: 'O ffmpeg não está disponível para esta plataforma.',
  ffmpegEchec: 'O ffmpeg falhou (código {code}): {detail}',
  miniatureImpossible: 'Não foi possível criar a miniatura: {detail}',
  pasDeSon: 'Este vídeo não tem som.',
  extractionSonImpossible: 'Não foi possível extrair o som: {detail}',

  dimensionsIllisibles: 'Não foi possível ler as dimensões do vídeo.',
  pasDeSousTitres: 'Este vídeo ainda não tem legendas.',
  policeIntrouvable: 'Fonte das legendas não encontrada.',
  sousTitresInvalides: 'Legendas inválidas.',

  montageInvalide: 'Edição inválida.',
  garderUnClip: 'Mantenha pelo menos um clipe.',
  tropDeClips: 'Clipes demais.',
  clipInvalide: 'Clipe inválido.',
  choisirAutreVideo: 'Escolha outro vídeo.',
  montageEnCours: 'Já há uma edição em andamento.',
  montageVide: 'A edição está vazia.',
  clipIntrouvable: 'Um clipe da edição não foi encontrado.',
  montageEchec: 'A edição falhou: {detail}',

  conversionEchouee: 'A conversão do vídeo falhou.',
  conversionEchoueeDetail: 'A conversão do vídeo falhou. {detail}',
  enregistrementInacheve: 'A gravação não terminou corretamente.',
} satisfies Catalog['principal']
