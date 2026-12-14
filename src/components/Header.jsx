import { Link, NavLink } from 'react-router-dom'
import { BRAND, NAV } from '../data/site.js'

export default function Header() {
  return (
    <>
      <div className="announcement">{BRAND.announcement}</div>

      <header className="site-header">
        <div className="shell site-header__inner">
          <nav className="site-nav" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'site-nav__link is-active' : 'site-nav__link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/" className="brand-lockup" aria-label={`${BRAND.name} — ${BRAND.byline}`}>
            <span className="brand">{BRAND.name}</span>
            <span className="brand__byline">{BRAND.byline}</span>
          </Link>

          <div className="site-header__actions">
            <Link to="/request" className="btn btn--primary btn--sm">
              Get a quote
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
