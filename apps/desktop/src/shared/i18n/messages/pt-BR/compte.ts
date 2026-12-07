import type { Catalog } from '../../types'

export default {
  titre: 'Crie sua conta gratuita',
  description:
    'Você gravou seus primeiros vídeos. Para continuar gravando, crie sua conta: é grátis e leva um minuto.',
  email: 'Endereço de e-mail',
  nom: 'Nome',
  profil: 'Você usa o Sargo Clip',
  profilEntreprise: 'Para uma empresa',
  profilPersonnel: 'Para uso pessoal',
  entreprise: 'Empresa',
  consentement: 'Receber as novidades da Sargo Digital por e-mail',
  confidentialite:
    'Seus vídeos ficam no seu computador. Somente estas informações são enviadas à Sargo Digital.',
  recevoirCode: 'Receber meu código',
  codeTitre: 'Digite seu código',
  codeDescription: 'Enviamos um código de 6 dígitos para {email}. Ele é válido por 10 minutos.',
  code: 'Código',
  activer: 'Ativar minha conta',
  renvoyer: 'Reenviar o código',
  modifier: 'Alterar o endereço',
  active: 'Conta ativada',
  codeEnvoye: 'Código enviado',
  erreurEmail: 'Endereço de e-mail inválido.',
  erreurNom: 'Informe seu nome.',
  erreurEntreprise: 'Informe o nome da sua empresa.',
  erreurPatientez: 'Um código acabou de ser enviado: aguarde um minuto antes de pedir outro.',
  erreurTropDeDemandes: 'Muitas solicitações: tente novamente mais tarde.',
  erreurCodeFaux: 'Código incorreto.',
  erreurCodeExpire: 'Este código não é mais válido: peça um novo.',
  erreurTropEssais: 'Muitas tentativas: peça um novo código.',
  erreurReseau: 'Não foi possível conectar: verifique seu acesso à internet e tente novamente.',
  erreurService: 'O serviço está temporariamente indisponível: tente novamente mais tarde.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Sem estatísticas de uso. Seus vídeos, transcrições e ajustes ficam neste computador. A internet só é usada para criar sua conta (e-mail, nome, empresa), baixar o modelo de transcrição (se você aceitar) e verificar atualizações (pode ser desativado).',
} satisfies Catalog['compte']
