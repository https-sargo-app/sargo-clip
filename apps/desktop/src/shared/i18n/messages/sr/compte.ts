import type { Catalog } from '../../types'

export default {
  titre: 'Направите бесплатан налог',
  description:
    'Снимили сте своје прве видео снимке. Да бисте наставили да снимате, направите налог: бесплатно је и траје један минут.',
  email: 'Имејл адреса',
  nom: 'Име и презиме',
  profil: 'Sargo Clip користите',
  profilEntreprise: 'За фирму',
  profilPersonnel: 'У личне сврхе',
  entreprise: 'Фирма',
  consentement: 'Желим да ми Sargo Digital шаље новости имејлом',
  confidentialite:
    'Ваши видео снимци остају на вашем рачунару. Sargo Digital добија само ове податке.',
  recevoirCode: 'Пошаљи ми код',
  codeTitre: 'Унесите код',
  codeDescription: 'Послали смо шестоцифрени код на адресу {email}. Важи 10 минута.',
  code: 'Код',
  activer: 'Активирај налог',
  renvoyer: 'Поново пошаљи код',
  modifier: 'Промени адресу',
  active: 'Налог је активиран',
  codeEnvoye: 'Код је послат',
  erreurEmail: 'Неважећа имејл адреса.',
  erreurNom: 'Унесите име и презиме.',
  erreurEntreprise: 'Унесите назив фирме.',
  erreurPatientez: 'Код је управо послат: сачекајте један минут пре него што затражите нови.',
  erreurTropDeDemandes: 'Превише захтева: покушајте поново касније.',
  erreurCodeFaux: 'Нетачан код.',
  erreurCodeExpire: 'Овај код више не важи: затражите нови.',
  erreurTropEssais: 'Превише покушаја: затражите нови код.',
  erreurReseau: 'Повезивање није могуће: проверите приступ интернету и покушајте поново.',
  erreurService: 'Услуга тренутно није доступна: покушајте поново касније.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'Без статистике коришћења. Ваши видео снимци, транскрипције и подешавања остају на овом рачунару. Интернет се користи само за отварање вашег налога (имејл, име и презиме, фирма), за преузимање модела за транскрипцију (ако то прихватите) и за проверу ажурирања (може се искључити).',
} satisfies Catalog['compte']
