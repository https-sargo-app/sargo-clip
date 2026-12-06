import type { Catalog } from '../../types'

export default {
  navigationPrincipale: '主导航',
  accueil: '主页',
  maBibliotheque: '我的资料库',
  aRegarderPlusTard: '稍后观看',
  historique: '历史记录',
  reglages: '设置',
  miseAJourPrete: '更新已就绪',
  version: '版本 {version}',
  redemarrer: '重新启动',
  enregistrerVideo: '录制视频',
  rechercher: '搜索视频、文件夹和转录文本',
  aLInstant: '刚刚',
  erreurAutorisations: 'Sargo Clip 无法访问屏幕、摄像头或麦克风。请检查权限设置。',
  erreurIntrouvable: '找不到所选的摄像头或麦克风。请选择其他设备。',
  erreurOccupe: '摄像头或麦克风正被其他应用使用。',
  erreurDemarrage: '无法开始录制。',
  erreurInconnue: '出现错误。请稍后重试。',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
