import { Link } from 'react-router-dom'
import { BRAND, FOOTER_LINKS, MAILTO_HREF, SOURCING, WHATSAPP_HREF } from '../data/site.js'
import { pick } from '../lib/i18n.js'
import { useI18n } from '../i18n.jsx'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__brand">
          <p className="brand brand--footer">{BRAND.name}</p>
          <p className="site-footer__tagline">{t(BRAND.tagline)}</p>
          <p className="site-footer__legal-inline">
            {t(BRAND.location)} · {t({ en: 'replies in one working day', zh: '一个工作日内回复' })}
          </p>
        </div>

        <div className="site-footer__cols">
          {FOOTER_LINKS.map((group) => (
            <div key={pick(group.heading)}>
              <h4>{t(group.heading)}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={pick(link.label)}>
                    {link.href ? (
                      <a href={link.href}>{t(link.label)}</a>
                    ) : (
                      <Link to={link.to}>{t(link.label)}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer__contact">
            <h4>{t({ en: 'Talk to us', zh: '联系我们' })}</h4>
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
            <p className="site-footer__note">{t(SOURCING.responseNote)}</p>
          </div>
        </div>
      </div>

      <div className="shell site-footer__legal">
        <span>© {new Date().getFullYear()} {BRAND.name}</span>
        <span>{t({ en: 'Sourcing and freight to Kenya.', zh: '面向肯尼亚的采购与货运服务。' })}</span>
      </div>
    </footer>
  )
}
