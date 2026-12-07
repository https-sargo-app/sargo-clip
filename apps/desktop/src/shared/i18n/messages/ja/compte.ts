import type { Catalog } from '../../types'

export default {
  titre: '無料アカウントを作成しましょう',
  description:
    '最初のビデオを録画しました。録画を続けるには、アカウントを作成してください。無料で、1分ほどで終わります。',
  email: 'メールアドレス',
  nom: '名前',
  profil: 'Sargo Clip の利用目的',
  profilEntreprise: '会社で利用',
  profilPersonnel: '個人で利用',
  entreprise: '会社名',
  consentement: 'Sargo Digital からのお知らせをメールで受け取る',
  confidentialite:
    'ビデオはこのコンピュータ内に残ります。Sargo Digital に送信されるのは、これらの情報だけです。',
  recevoirCode: 'コードを受け取る',
  codeTitre: 'コードを入力してください',
  codeDescription: '{email} に6桁のコードを送信しました。有効期限は10分です。',
  code: 'コード',
  activer: 'アカウントを有効にする',
  renvoyer: 'コードを再送信',
  modifier: 'メールアドレスを変更',
  active: 'アカウントを有効にしました',
  codeEnvoye: 'コードを送信しました',
  erreurEmail: 'メールアドレスが正しくありません。',
  erreurNom: '名前を入力してください。',
  erreurEntreprise: '会社名を入力してください。',
  erreurPatientez: 'コードを送信したばかりです。次のコードをリクエストするまで1分お待ちください。',
  erreurTropDeDemandes: 'リクエストが多すぎます。しばらくしてからもう一度お試しください。',
  erreurCodeFaux: 'コードが正しくありません。',
  erreurCodeExpire: 'このコードは有効期限が切れています。新しいコードをリクエストしてください。',
  erreurTropEssais: '試行回数が多すぎます。新しいコードをリクエストしてください。',
  erreurReseau: '接続できません。インターネット接続を確認して、もう一度お試しください。',
  erreurService: 'サービスは一時的に利用できません。しばらくしてからもう一度お試しください。',
  confidentialiteReglages:
    '利用統計はありません。ビデオ、文字起こし、設定はすべてこのコンピュータ内に保存されます。インターネットは、アカウントの作成（メールアドレス、名前、会社名）、文字起こしモデルのダウンロード（同意した場合）、アップデートの確認（オフにできます）にのみ使用されます。',
} satisfies Catalog['compte']
