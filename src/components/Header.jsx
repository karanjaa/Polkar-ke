import { Link, NavLink } from 'react-router-dom'
import { BRAND, NAV } from '../data/site.js'
import { LANGS, pick } from '../lib/i18n.js'
import { useI18n } from '../i18n.jsx'

export default function Header() {
  const { lang, setLang, t } = useI18n()

  return (
    <>
      <div className="announcement">{t(BRAND.announcement)}</div>

      <header className="site-header">
        <div className="shell site-header__inner">
          <nav className="site-nav" aria-label={t({ en: 'Primary', zh: '主导航' })}>
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>

          <Link to="/" className="brand-lockup" aria-label={`${BRAND.name} — ${t(BRAND.byline)}`}>
            <span className="brand">{BRAND.name}</span>
            <span className="brand__byline">{t(BRAND.byline)}</span>
          </Link>

          <div className="site-header__actions">
            <div className="lang-switch" role="group" aria-label={t({ en: 'Language', zh: '语言' })}>
              {LANGS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === lang ? 'lang-btn is-active' : 'lang-btn'}
                  aria-pressed={item.id === lang}
                  onClick={() => setLang(item.id)}
                >
                  {pick(item.label)}
                </button>
              ))}
            </div>

            <Link to="/request" className="btn btn--primary btn--sm">
              {t({ en: 'Get a quote', zh: '获取报价' })}
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
