import type { Catalog } from '../../types'

export default {
  infoBulleEnregistrement: 'Sargo Clip — a gravar',
  menuNouvelEnregistrement: 'Nova gravação',
  menuCapture: 'Captura de ecrã',
  menuBibliotheque: 'Biblioteca',
  menuQuitter: 'Sair do Sargo Clip',

  captureEcranImpossible: 'Não foi possível capturar o ecrã.',
  fenetreSansNom: 'Janela',
  choisirZone: 'Escolha a área que pretende gravar.',
  aucunEcran: 'Nenhum ecrã para gravar.',
  choisirFenetre: 'Escolha a janela que pretende gravar.',
  expediteurInconnu: 'Remetente desconhecido.',
  operationInconnue: 'Operação desconhecida.',
  erreurInterne: 'Ocorreu um erro. Tente novamente daqui a pouco.',
  formatInconnu: 'Formato desconhecido.',

  choisirImageFond: 'Escolher uma imagem de fundo',
  filtreImages: 'Imagens',
  telechargerCapture: 'Transferir a captura',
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
  choisirDossierPartage: 'Escolher uma pasta partilhada',
  choisirDossierPartageMessage:
    'Escolha uma pasta sincronizada (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Legendas',
  exporterSousTitres: 'Exportar as legendas',
  filtreSousTitres: 'Legendas SubRip',

  ecranIntegre: 'Ecrã integrado',
  ecranNumero: 'Ecrã {n}',
  sourcePleinEcran: 'Ecrã inteiro · {name}',
  sourceFenetre: 'Janela · {name}',

  videoIntrouvable: 'Vídeo não encontrado.',
  dossierIntrouvable: 'Pasta não encontrada.',
  titreVide: 'O título não pode ficar vazio.',
  chapitresInvalides: 'Capítulos inválidos.',
  tagsInvalides: 'Etiquetas inválidas.',
  placerDansCorbeille: 'Primeiro, mova o vídeo para o lixo.',
  copieDe: 'Cópia de {title}',
  nomDossierVide: 'Dê um nome à pasta.',
  nomDossierTropLong: 'Nome demasiado longo (no máximo {max} caracteres).',

  captureIntrouvable: 'Esta captura já não existe.',
  identifiantInvalide: 'Identificador inválido.',
  texteInvalide: 'Texto inválido.',

  majServeurInjoignable:
    'Não foi possível aceder ao servidor de atualizações. Verifique a ligação.',
  majEchec: 'A verificação de atualizações falhou.',

  transcriptionAnnulee: 'Transcrição cancelada.',
  modeleOccupe: 'Aguarde o fim da transcrição em curso antes de eliminar o modelo.',
  modeleAbsent: 'Primeiro, transfira o modelo de transcrição.',
  transcriptionEchouee: 'A transcrição falhou.',
  telechargementModeleImpossible:
    'Não foi possível transferir. Verifique a sua ligação à internet e tente novamente.',

  modeleErreurHttp: 'Não foi possível transferir (erro {status}).',
  modeleReponseVide: 'Não foi possível transferir (resposta vazia).',
  modeleFichierInattendu: 'Ficheiro do modelo inesperado.',
  modeleInterrompu: 'Transferência interrompida. Tente novamente.',
  modeleAltere: 'O ficheiro {file} do modelo está corrompido. Tente novamente.',

  moteurArrete: 'O motor de transcrição parou.',
  transcriptionEchoueeDetail: 'A transcrição falhou: {detail}',

  ffmpegIndisponible: 'O ffmpeg não está disponível para esta plataforma.',
  ffmpegEchec: 'O ffmpeg falhou (código {code}): {detail}',
  miniatureImpossible: 'Não foi possível criar a miniatura: {detail}',
  pasDeSon: 'Este vídeo não tem som.',
  extractionSonImpossible: 'Não foi possível extrair o som: {detail}',

  dimensionsIllisibles: 'Não foi possível ler as dimensões do vídeo.',
  pasDeSousTitres: 'Este vídeo ainda não tem legendas.',
  policeIntrouvable: 'Tipo de letra das legendas não encontrado.',
  sousTitresInvalides: 'Legendas inválidas.',

  montageInvalide: 'Edição inválida.',
  garderUnClip: 'Mantenha pelo menos um clip.',
  tropDeClips: 'Demasiados clips.',
  clipInvalide: 'Clip inválido.',
  choisirAutreVideo: 'Escolha outro vídeo.',
  montageEnCours: 'Já existe uma edição em curso.',
  montageVide: 'A edição está vazia.',
  clipIntrouvable: 'Um clip da edição não foi encontrado.',
  montageEchec: 'A edição falhou: {detail}',

  conversionEchouee: 'A conversão do vídeo falhou.',
  conversionEchoueeDetail: 'A conversão do vídeo falhou. {detail}',
  enregistrementInacheve: 'A gravação não terminou corretamente.',
} satisfies Catalog['principal']
