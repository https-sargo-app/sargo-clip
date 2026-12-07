import type { Catalog } from '../../types'

export default {
  titre: 'Crea tu cuenta gratuita',
  description:
    'Ya has grabado tus primeros vídeos. Para seguir grabando, crea tu cuenta: es gratis y solo lleva un minuto.',
  email: 'Dirección de correo electrónico',
  nom: 'Nombre',
  profil: 'Usas Sargo Clip',
  profilEntreprise: 'Para una empresa',
  profilPersonnel: 'A título personal',
  entreprise: 'Empresa',
  consentement: 'Recibir las novedades de Sargo Digital por correo electrónico',
  confidentialite:
    'Tus vídeos se quedan en tu ordenador. Solo se envían estos datos a Sargo Digital.',
  recevoirCode: 'Recibir mi código',
  codeTitre: 'Introduce tu código',
  codeDescription: 'Hemos enviado un código de 6 dígitos a {email}. Es válido durante 10 minutos.',
  code: 'Código',
  activer: 'Activar mi cuenta',
  renvoyer: 'Reenviar el código',
  modifier: 'Cambiar la dirección',
  active: 'Cuenta activada',
  codeEnvoye: 'Código enviado',
  erreurEmail: 'Dirección de correo electrónico no válida.',
  erreurNom: 'Indica tu nombre.',
  erreurEntreprise: 'Indica el nombre de tu empresa.',
  erreurPatientez: 'Se acaba de enviar un código: espera un minuto antes de pedir otro.',
  erreurTropDeDemandes: 'Demasiadas solicitudes: inténtalo de nuevo más tarde.',
  erreurCodeFaux: 'Código incorrecto.',
  erreurCodeExpire: 'Este código ya no es válido: pide uno nuevo.',
  erreurTropEssais: 'Demasiados intentos: pide un código nuevo.',
  erreurReseau: 'No se ha podido conectar: comprueba tu acceso a internet e inténtalo de nuevo.',
  erreurService: 'El servicio no está disponible en este momento: inténtalo de nuevo más tarde.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Sin estadísticas de uso. Tus vídeos, transcripciones y ajustes se quedan en este ordenador. Internet solo se usa para crear tu cuenta (correo electrónico, nombre, empresa), para descargar el modelo de transcripción (si lo aceptas) y para buscar actualizaciones (se puede desactivar).',
} satisfies Catalog['compte']
