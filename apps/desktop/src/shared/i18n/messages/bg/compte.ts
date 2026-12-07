import type { Catalog } from '../../types'

export default {
  titre: 'Създайте си безплатен акаунт',
  description:
    'Записахте първите си видеа. За да продължите да записвате, създайте си акаунт: безплатно е и отнема една минута.',
  email: 'Имейл адрес',
  nom: 'Име и фамилия',
  profil: 'Използвате Sargo Clip',
  profilEntreprise: 'За фирма',
  profilPersonnel: 'За лични цели',
  entreprise: 'Фирма',
  consentement: 'Искам да получавам новини от Sargo Digital по имейл',
  confidentialite:
    'Видеата ви остават на вашия компютър. Към Sargo Digital се изпраща само тази информация.',
  recevoirCode: 'Получаване на кода',
  codeTitre: 'Въведете кода',
  codeDescription: 'Изпратихме 6-цифрен код на {email}. Валиден е 10 минути.',
  code: 'Код',
  activer: 'Активиране на акаунта',
  renvoyer: 'Повторно изпращане на кода',
  modifier: 'Промяна на адреса',
  active: 'Акаунтът е активиран',
  codeEnvoye: 'Кодът е изпратен',
  erreurEmail: 'Невалиден имейл адрес.',
  erreurNom: 'Въведете име и фамилия.',
  erreurEntreprise: 'Въведете името на фирмата си.',
  erreurPatientez: 'Току-що беше изпратен код: изчакайте една минута, преди да поискате нов.',
  erreurTropDeDemandes: 'Твърде много заявки: опитайте отново по-късно.',
  erreurCodeFaux: 'Грешен код.',
  erreurCodeExpire: 'Този код вече не е валиден: поискайте нов.',
  erreurTropEssais: 'Твърде много опити: поискайте нов код.',
  erreurReseau: 'Няма връзка: проверете достъпа си до интернет и опитайте отново.',
  erreurService: 'Услугата временно не е достъпна: опитайте отново по-късно.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Без статистика за използването. Видеата, транскрипциите и настройките ви остават на този компютър. Интернет се използва само за създаване на акаунта ви (имейл, име и фамилия, фирма), за изтегляне на модела за транскрибиране (ако се съгласите) и за проверка за актуализации (може да се изключи).',
} satisfies Catalog['compte']
