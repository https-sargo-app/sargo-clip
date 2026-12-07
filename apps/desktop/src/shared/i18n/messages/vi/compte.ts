import type { Catalog } from '../../types'

export default {
  titre: 'Tạo tài khoản miễn phí của bạn',
  description:
    'Bạn đã quay những video đầu tiên. Để tiếp tục quay, hãy tạo tài khoản: hoàn toàn miễn phí và chỉ mất một phút.',
  email: 'Địa chỉ email',
  nom: 'Họ và tên',
  profil: 'Bạn dùng Sargo Clip',
  profilEntreprise: 'Cho doanh nghiệp',
  profilPersonnel: 'Cho mục đích cá nhân',
  entreprise: 'Doanh nghiệp',
  consentement: 'Nhận tin tức từ Sargo Digital qua email',
  confidentialite:
    'Video của bạn vẫn nằm trên máy tính của bạn. Chỉ những thông tin này được gửi đến Sargo Digital.',
  recevoirCode: 'Nhận mã của tôi',
  codeTitre: 'Nhập mã của bạn',
  codeDescription: 'Chúng tôi đã gửi mã gồm 6 chữ số đến {email}. Mã có hiệu lực trong 10 phút.',
  code: 'Mã',
  activer: 'Kích hoạt tài khoản của tôi',
  renvoyer: 'Gửi lại mã',
  modifier: 'Đổi địa chỉ email',
  active: 'Đã kích hoạt tài khoản',
  codeEnvoye: 'Đã gửi mã',
  erreurEmail: 'Địa chỉ email không hợp lệ.',
  erreurNom: 'Hãy nhập họ và tên của bạn.',
  erreurEntreprise: 'Hãy nhập tên doanh nghiệp của bạn.',
  erreurPatientez: 'Mã vừa được gửi. Hãy đợi một phút trước khi yêu cầu mã khác.',
  erreurTropDeDemandes: 'Quá nhiều yêu cầu. Hãy thử lại sau.',
  erreurCodeFaux: 'Mã không đúng.',
  erreurCodeExpire: 'Mã này đã hết hiệu lực. Hãy yêu cầu mã mới.',
  erreurTropEssais: 'Quá nhiều lần thử. Hãy yêu cầu mã mới.',
  erreurReseau: 'Không thể kết nối. Hãy kiểm tra kết nối Internet rồi thử lại.',
  erreurService: 'Dịch vụ tạm thời không khả dụng. Hãy thử lại sau.',
  confidentialiteReglages:
    'Không thu thập số liệu sử dụng. Video, bản chép lời và cài đặt của bạn đều nằm trên máy tính này. Internet chỉ được dùng để tạo tài khoản của bạn (email, họ và tên, doanh nghiệp), tải mô hình chép lời (nếu bạn đồng ý) và kiểm tra bản cập nhật (có thể tắt).',
} satisfies Catalog['compte']
