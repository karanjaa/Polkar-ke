import { Link } from 'react-router-dom'
import { BRAND, VALUE_PROPS } from '../data/site.js'
import { SERVICES } from '../data/services.js'
import SeedImage from '../components/SeedImage.jsx'
import FreightEstimator from '../components/FreightEstimator.jsx'
import { useI18n } from '../i18n.jsx'
import { pick } from '../lib/i18n.js'

// picsum maps this exact string to one fixed photo, so the seed IS the picture.
// The "lumen-" prefix is a leftover from the old brand name and is kept on
// purpose — renaming it silently swaps the image. Replace with a real photo
// (and delete SeedImage) when there is one.
const HERO_IMAGE_SEED = 'lumen-hero-consolidation'

const JOURNEY = [
  {
    title: { en: 'Request', zh: '提交需求' },
    body: {
      en: 'A link, a photo, a spec, or a description. We turn it into something suppliers can quote.',
      zh: '一个链接、一张照片、一份规格，或者一段描述。我们会把它整理成供应商可以报价的需求。',
    },
  },
  {
    title: { en: 'Quote', zh: '报价' },
    body: {
      en: 'Options with goods, freight, duty and delivery itemised — no surprise lines later.',
      zh: '给出方案，并把货款、运费、关税和送货费逐项列明——之后不会有意外收费。',
    },
  },
  {
    title: { en: 'Approve', zh: '确认' },
    body: {
      en: 'You sign off before any money moves. Change your mind here and nothing has been spent.',
      zh: '任何款项支出前都需要您确认。在这里改变主意，不会产生任何费用。',
    },
  },
  {
    title: { en: 'Ship', zh: '发运' },
    body: {
      en: 'Flown and consolidated with anything else of yours, tracked at each handover.',
      zh: '空运并与您的其他货物合并，每一次交接都可追踪。',
    },
  },
  {
    title: { en: 'Deliver', zh: '送达' },
    body: {
      en: 'Cleared and delivered locally, with the paperwork that proves where it came from.',
      zh: '清关后本地派送，并附上能证明货物来源的单据。',
    },
  },
]

export default function Home() {
  const { t } = useI18n()

  return (
    <>
      <section className="hero">
        <div className="shell hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">{t({ en: 'Sourcing & shipping to Kenya', zh: '面向肯尼亚的采购与空运' })}</p>
            <h1 className="hero__title">
              {t({ en: 'Buy it there.', zh: '在源头下单，' })}
              <br />
              {t({ en: 'Get it here.', zh: '到肯尼亚收货。' })}
            </h1>
            <p className="hero__lede">
              {t(BRAND.tagline)}{' '}
              {t({
                en: 'Send a link, a photo or a spec — you approve every cost before we spend a shilling, and one shipment brings it all home.',
                zh: '发来链接、照片或规格即可——每一笔费用都经您确认后我们才支出，多家供应商的货合并成一票送到您手中。',
              })}
            </p>
            <div className="hero__actions">
              <Link to="/request" className="btn btn--primary">
                {t({ en: 'Send a sourcing request', zh: '提交采购需求' })}
              </Link>
              <Link to="/shipping" className="btn btn--ghost">
                {t({ en: 'Estimate your shipping', zh: '估算运费' })}
              </Link>
            </div>
            <p className="hero__small">
              {t({ en: 'China → Nairobi · air freight · consolidation', zh: '中国 → 内罗毕 · 空运 · 合并发货' })}
            </p>
          </div>

          <div className="hero__media">
            <SeedImage
              seed={HERO_IMAGE_SEED}
              alt={t({ en: 'Parcels consolidated for shipment', zh: '合并待发的包裹' })}
              size={1000}
            />
            <div className="hero__chip">
              <span className="hero__chip-label">{t({ en: 'Route', zh: '路线' })}</span>
              <span className="hero__chip-name">
                {t({
                  en: 'China → Nairobi · 10–15 working days by air',
                  zh: '中国 → 内罗毕 · 空运 10–15 个工作日',
                })}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section__header">
            <h2>{t({ en: 'Three ways to work with us', zh: '三种合作方式' })}</h2>
            <Link to="/request" className="link-underlined">
              {t({ en: 'Start a request', zh: '提交需求' })}
            </Link>
          </header>

          <div className="tiers">
            {SERVICES.map((service) => (
              <article className="tier" key={service.id}>
                <p className="tier__audience">{t(service.audience)}</p>
                <h3>{t(service.name)}</h3>
                <p className="tier__tagline">{t(service.tagline)}</p>
                <p className="tier__summary">{t(service.summary)}</p>
                <ul className="tier__includes">
                  {service.includes.map((item) => (
                    <li key={pick(item)}>{t(item)}</li>
                  ))}
                </ul>
                <Link to={`/request?tier=${service.id}`} className="btn btn--ghost btn--sm">
                  {t(service.cta)}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <header className="section__header">
            <h2>{t({ en: 'Know the cost before you commit', zh: '先算清费用，再决定下单' })}</h2>
            <Link to="/shipping" className="link-underlined">
              {t({ en: 'Full shipping guide', zh: '查看完整运费说明' })}
            </Link>
          </header>
          <FreightEstimator compact />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section__header">
            <h2>{t({ en: 'From request to your door', zh: '从提交需求到送货上门' })}</h2>
            <Link to="/request" className="link-underlined">
              {t({ en: 'Send a brief', zh: '提交需求单' })}
            </Link>
          </header>

          <ol className="journey">
            {JOURNEY.map((step, index) => (
              <li className="journey__step" key={step.title.en}>
                <span className="journey__num">{index + 1}</span>
                <h3>{t(step.title)}</h3>
                <p>{t(step.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <div className="props">
            {VALUE_PROPS.map((prop) => (
              <div className="prop" key={prop.title.en}>
                <h3>{t(prop.title)}</h3>
                <p>{t(prop.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell story">
          <div className="story__copy">
            <p className="eyebrow">{t({ en: 'Why one agent', zh: '为什么选择单一代理' })}</p>
            <h2>
              {t({
                en: 'One accountable team, not five chat threads.',
                zh: '一个负责人，而不是五个聊天窗口。',
              })}
            </h2>
            <p>
              {t({
                en: 'Buying abroad usually means a supplier, a forwarder, a clearing agent and a courier who all blame each other. Here it is one thread: we verify the supplier, quote every cost up front, and stay on the shipment from the factory floor to your door — the freight is booked with a vetted carrier on your behalf and included in one invoice.',
                zh: '在国外采购，通常意味着供应商、货代、清关行和快递公司各管一段，出了问题互相推诿。在这里只有一条线：我们核实供应商、事先列明每一项费用，并全程跟进从工厂到您门口的发运——运费由我们代您向经过审核的承运人订舱，并合并进同一张账单。',
              })}
            </p>
            <Link to="/request" className="btn btn--ghost">
              {t({ en: 'Send your first brief', zh: '提交您的第一份需求' })}
            </Link>
          </div>
          <div className="story__media">
            <img
              className="media-img"
              src="/images/container-ship.jpg"
              alt={t({
                en: 'Container ship under way with a tug alongside',
                zh: '一艘正在航行的集装箱船，旁边有一艘拖船',
              })}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
