import { Link } from 'react-router-dom'
import { BRAND, FOOTER_LINKS, MAILTO_HREF, SOURCING, WHATSAPP_HREF } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__brand">
          <p className="brand brand--footer">{BRAND.name}</p>
          <p className="site-footer__tagline">{BRAND.tagline}</p>
          <p className="site-footer__legal-inline">
            {BRAND.location} · replies in one working day
          </p>
        </div>

        <div className="site-footer__cols">
          {FOOTER_LINKS.map((group) => (
            <div key={group.heading}>
              <h4>{group.heading}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href}>{link.label}</a>
                    ) : (
                      <Link to={link.to}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer__contact">
            <h4>Talk to us</h4>
            <ul>
              <li>
                <a
                  className="site-footer__phone"
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                  <span>{SOURCING.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a href={MAILTO_HREF}>{SOURCING.email}</a>
              </li>
            </ul>
            <p className="site-footer__note">{SOURCING.responseNote}</p>
          </div>
        </div>
      </div>

      <div className="shell site-footer__legal">
        <span>© {new Date().getFullYear()} {BRAND.name}</span>
        <span>Sourcing and freight to Kenya.</span>
      </div>
    </footer>
  )
}
