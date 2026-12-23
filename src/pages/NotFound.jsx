import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <section className="section section--top">
      <div className="shell empty-state">
        <p className="eyebrow">404</p>
        <h1>{t({ en: 'Nothing here', zh: '页面不存在' })}</h1>
        <p>
          {t({
            en: 'That page moved, sold out, or never existed.',
            zh: '这个页面可能已经移动，或者从未存在过。',
          })}
        </p>
        <Link to="/" className="btn btn--primary">
          {t({ en: 'Back to the home page', zh: '返回首页' })}
        </Link>
      </div>
    </section>
  )
}
