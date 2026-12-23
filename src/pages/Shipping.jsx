import { Link } from 'react-router-dom'
import FreightEstimator from '../components/FreightEstimator.jsx'
import { useI18n } from '../i18n.jsx'

const STEPS = [
  {
    title: { en: 'Buy from any seller', zh: '从任何卖家购买' },
    body: {
      en: 'Taobao, Alibaba, Amazon, a shop you found on TikTok — it does not matter. Send it to our partner warehouse in Guangzhou with your shipping mark.',
      zh: '淘宝、阿里巴巴、亚马逊，或者您在 TikTok 上刷到的店——都可以。把货寄到我们位于广州的合作仓库，并写上您的入仓唛头。',
    },
  },
  {
    title: { en: 'Received and verified', zh: '收货验货' },
    body: {
      en: 'Our freight partner logs each parcel against your mark, opens it where needed to check the item matches, and repacks it into one consignment. We hold them to it.',
      zh: '我们的货运合作方会按唛头登记每一件包裹，必要时开箱核对货物是否相符，并重新打包成一票货。整个流程由我们盯着。',
    },
  },
  {
    title: { en: 'One shipment, one bill', zh: '一票货，一张账单' },
    body: {
      en: 'Priced on chargeable weight — five suppliers still arrive as a single delivery, on one invoice from us.',
      zh: '按计费重量计价——五家供应商的货依然作为一次配送送到，由我们开具一张账单。',
    },
  },
]

const FORMULA = {
  en: `volumetric = L × W × H (cm) ÷ 6000
chargeable = max(actual, volumetric)

60 × 50 × 40 = 120,000 cm³
120,000 ÷ 6000 = 20 kg
max(3 kg, 20 kg) = 20 kg to bill`,
  zh: `体积重 = 长 × 宽 × 高 (cm) ÷ 6000
计费重量 = max(实际重量, 体积重)

60 × 50 × 40 = 120,000 cm³
120,000 ÷ 6000 = 20 kg
max(3 kg, 20 kg) = 20 kg 计费`,
}

export default function Shipping() {
  const { t } = useI18n()

  return (
    <>
      <section className="section section--top">
        <div className="shell">
          <header className="page-head">
            <p className="eyebrow">{t({ en: 'Shipping', zh: '运费' })}</p>
            <h1>{t({ en: 'Know the cost before you commit', zh: '先算清费用，再决定下单' })}</h1>
            <p className="page-head__lede">
              {t({
                en: 'Air freight is billed on chargeable weight — the greater of what a parcel weighs and what its size converts to. Two parcels of the same weight can cost different amounts, so the numbers are shown here rather than revealed at the end. We book it with a vetted air carrier on your behalf: one invoice, one person to chase.',
                zh: '空运按计费重量收费——取包裹的实际重量与体积换算重量中较大的那个。两件重量相同的包裹，运费可能不同，所以这些数字直接摆在明面上，而不是到最后才告诉您。我们代您向经过审核的航空承运人订舱：一张账单，一个人负责到底。',
              })}
            </p>
          </header>

          <FreightEstimator />
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <div className="explain">
            <div>
              <p className="eyebrow">{t({ en: 'The bit that surprises people', zh: '最容易让人意外的一点' })}</p>
              <h2>{t({ en: 'Why the billed weight is not the scale weight', zh: '为什么计费重量不等于秤上的重量' })}</h2>
              <p>
                {t({
                  en: 'Air freight charges for the space a parcel takes up as well as the mass in it. Volumetric weight converts size into kilos at a fixed ratio — 6,000 cm³ to 1 kg — and the airline bills whichever number is higher.',
                  zh: '空运既按包裹的重量收费，也按它占用的空间收费。体积重量按固定比例把尺寸换算成公斤——每 6,000 cm³ 折合 1 kg——航空公司按两者中较大的数字计费。',
                })}
              </p>
              <p>
                {t({
                  en: 'A duvet weighs 3 kg and measures 60 × 50 × 40 cm. That is 120,000 cm³, which is 20 kg volumetric. You will be quoted 20 kg, not 3. Nothing is hidden: it is how every air forwarder on the planet prices.',
                  zh: '一床羽绒被重 3 kg，尺寸 60 × 50 × 40 cm，体积 120,000 cm³，折合体积重 20 kg。报价时按 20 kg 而不是 3 kg 计算。这里没有任何隐藏——全世界的空运货代都是这么定价的。',
                })}
              </p>
            </div>

            <div className="explain__panel">
              <p className="explain__label">{t({ en: 'Air freight', zh: '空运' })}</p>
              <pre className="code-block">{t(FORMULA)}</pre>

              <p className="explain__note">
                {t({
                  en: 'Batteries and liquids are restricted cargo and price at a higher air rate. Some carriers refuse loose lithium cells outright, so we confirm the routing before anything is booked.',
                  zh: '电池和液体属于受限货物，空运费率更高。部分承运人完全不接收散装锂电池，所以我们会在订舱前先确认走哪条渠道。',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section__header">
            <h2>{t({ en: 'What consolidation actually does', zh: '合并发货到底做什么' })}</h2>
            <Link to="/request" className="link-underlined">
              {t({ en: 'Send a request', zh: '提交需求' })}
            </Link>
          </header>

          <ol className="journey">
            {STEPS.map((step, index) => (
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
          <div className="explain">
            <div>
              <h2>{t({ en: 'What the estimate excludes', zh: '估算不包含什么' })}</h2>
              <ul className="notice-list">
                <li>{t({ en: 'The price of the goods themselves — that is quoted separately.', zh: '货物本身的价格——另行报价。' })}</li>
                <li>
                  {t({
                    en: "Import duty and VAT, which depend on the item's HS code and value.",
                    zh: '进口关税和增值税，取决于商品的 HS 编码和申报价值。',
                  })}
                </li>
                <li>{t({ en: 'Insurance, unless you ask for it.', zh: '保险（除非您要求投保）。' })}</li>
                <li>
                  {t({
                    en: 'Any checking, repacking or labelling we agree to do for you.',
                    zh: '我们与您约定进行的验货、重新包装或贴标等服务。',
                  })}
                </li>
              </ul>
              <p className="request__note">
                {t({
                  en: "The firm quote always follows verified weight and measurements — a seller's stated dimensions are frequently optimistic.",
                  zh: '正式报价始终以核实后的重量和尺寸为准——卖家标注的尺寸往往偏乐观。',
                })}
              </p>
            </div>

            <div className="panel panel--notice">
              <h2>{t({ en: 'Bulky but light?', zh: '体积大但很轻？' })}</h2>
              <p>
                {t({
                  en: 'Size drives the price more than the scale does: a 3 kg duvet at 60 × 50 × 40 cm bills as 20 kg. Pack it tighter, drop the retail box, or split the shipment before you buy — the estimator above will show you the difference.',
                  zh: '左右价格的是尺寸，而不是秤重：3 kg 的羽绒被，尺寸 60 × 50 × 40 cm，按 20 kg 计费。购买前可以把包装压紧、去掉零售盒，或者分批发货——上面的估算器会告诉您差别有多大。',
                })}
              </p>
              <p className="request__note">
                {t({
                  en: 'Not sure how a supplier will pack it? Send the brief and we will work it out with you before anything ships.',
                  zh: '不确定供应商会怎么包装？把需求发过来，我们会在发货前和您一起算清楚。',
                })}
              </p>
              <Link to="/request?tier=personal-shopping" className="btn btn--ghost">
                {t({ en: 'Ask before you buy', zh: '购买前先问我们' })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
