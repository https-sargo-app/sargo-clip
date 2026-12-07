import type { Catalog } from '../../types'

export default {
  titre: 'Crie a sua conta gratuita',
  description:
    'Já gravou os seus primeiros vídeos. Para continuar a gravar, crie a sua conta: é gratuito e demora um minuto.',
  email: 'Endereço de e-mail',
  nom: 'Nome',
  profil: 'Utiliza o Sargo Clip',
  profilEntreprise: 'Para uma empresa',
  profilPersonnel: 'A título pessoal',
  entreprise: 'Empresa',
  consentement: 'Receber as novidades da Sargo Digital por e-mail',
  confidentialite:
    'Os seus vídeos ficam no seu computador. Apenas estas informações são enviadas à Sargo Digital.',
  recevoirCode: 'Receber o meu código',
  codeTitre: 'Introduza o seu código',
  codeDescription: 'Enviámos um código de 6 dígitos para {email}. É válido durante 10 minutos.',
  code: 'Código',
  activer: 'Ativar a minha conta',
  renvoyer: 'Reenviar o código',
  modifier: 'Alterar o endereço',
  active: 'Conta ativada',
  codeEnvoye: 'Código enviado',
  erreurEmail: 'Endereço de e-mail inválido.',
  erreurNom: 'Indique o seu nome.',
  erreurEntreprise: 'Indique o nome da sua empresa.',
  erreurPatientez: 'Acabou de ser enviado um código: aguarde um minuto antes de pedir outro.',
  erreurTropDeDemandes: 'Demasiados pedidos: tente novamente mais tarde.',
  erreurCodeFaux: 'Código incorreto.',
  erreurCodeExpire: 'Este código já não é válido: peça um novo.',
  erreurTropEssais: 'Demasiadas tentativas: peça um novo código.',
  erreurReseau:
    'Não foi possível estabelecer ligação: verifique o seu acesso à internet e tente novamente.',
  erreurService: 'O serviço está temporariamente indisponível: tente novamente mais tarde.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Sem estatísticas de uso. Os seus vídeos, transcrições e definições ficam neste computador. A internet só é usada para criar a sua conta (e-mail, nome, empresa), transferir o modelo de transcrição (se aceitar) e verificar atualizações (pode ser desativado).',
} satisfies Catalog['compte']
