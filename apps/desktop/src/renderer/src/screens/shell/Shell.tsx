import {
  IconBookmark,
  IconClock,
  IconHome,
  IconLibrary,
  IconSearch,
  IconSettings,
  Button,
  KbdCombo,
  Sidebar,
  SidebarBrand,
  SidebarItem,
  SidebarNav,
} from '@sargo/ui'
import { Outlet, useLocation } from 'react-router-dom'
import { BRAND_CREDIT, BRAND_CTA, DOWNLOAD_URL } from '../../../../shared/brand'
import { t } from '../../../../shared/i18n'
import { api } from '../../api'
import { modKey, openSearch } from '../../components/SearchDialog'
import { routes } from '../../routes'
import { useUpdates } from '../../settings/useUpdates'
import s from './Shell.module.css'

/** Coquille des écrans de la fenêtre principale (écran 1 : barre latérale + en-tête). */
export function Shell() {
  const { pathname } = useLocation()
  const at = (route: string) => pathname === route
  const update = useUpdates()

  return (
    <div className={s.layout}>
      <Sidebar className={s.sidebar}>
        <SidebarBrand href={`#${routes.accueil}`} />
        <SidebarNav label={t('coquille.navigationPrincipale')}>
          <SidebarItem
            href={`#${routes.accueil}`}
            icon={<IconHome size={18} />}
            current={at(routes.accueil)}
          >
            {t('coquille.accueil')}
          </SidebarItem>
          <SidebarItem
            href={`#${routes.bibliotheque}`}
            icon={<IconLibrary size={18} />}
            current={at(routes.bibliotheque) || at(routes.archives) || at(routes.corbeille)}
          >
            {t('coquille.maBibliotheque')}
          </SidebarItem>
          <SidebarItem
            href={`#${routes.plusTard}`}
            icon={<IconBookmark size={18} />}
            current={at(routes.plusTard)}
          >
            {t('coquille.aRegarderPlusTard')}
          </SidebarItem>
          <SidebarItem
            href={`#${routes.historique}`}
            icon={<IconClock size={18} />}
            current={at(routes.historique)}
          >
            {t('coquille.historique')}
          </SidebarItem>
          <SidebarItem
            href={`#${routes.reglages}`}
            icon={<IconSettings size={18} />}
            current={at(routes.reglages)}
          >
            {t('coquille.reglages')}
          </SidebarItem>
        </SidebarNav>
        {update.state === 'ready' && (
          <div className={s.update} role="status">
            <span className={s.updateText}>
              <span className={s.updateTitle}>{t('coquille.miseAJourPrete')}</span>
              <span className={`${s.updateMeta} sc-num`}>
                {t('coquille.version', { version: update.version })}
              </span>
            </span>
            <Button
              size="sm"
              shape="pill"
              variant="primary"
              onClick={() => void api('updates.install')}
            >
              {t('coquille.redemarrer')}
            </Button>
          </div>
        )}
        <p className={s.credit}>
          <span>{BRAND_CREDIT}</span>
          <a href={DOWNLOAD_URL} target="_blank" rel="noreferrer" className={s.creditLink}>
            {BRAND_CTA}
          </a>
        </p>
      </Sidebar>

      <button
        type="button"
        className={s.fab}
        onClick={() => void window.sargo.window.openLauncher()}
      >
        <span className={s.fabDot} aria-hidden="true" />
        {t('coquille.enregistrerVideo')}
      </button>

      <div className={s.main}>
        <header className={s.header}>
          <button type="button" className={s.search} onClick={openSearch}>
            <IconSearch size={16} />
            <span className={s.searchText}>{t('coquille.rechercher')}</span>
            <KbdCombo keys={[modKey(), 'K']} className={s.searchKeys} />
          </button>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
