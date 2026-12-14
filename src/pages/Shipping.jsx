import { Link } from 'react-router-dom'
import FreightEstimator from '../components/FreightEstimator.jsx'

const STEPS = [
  {
    title: 'Buy from any seller',
    body: 'Taobao, Alibaba, Amazon, a shop you found on TikTok — it does not matter. Send it to our partner warehouse in Guangzhou with your shipping mark.',
  },
  {
    title: 'Received and verified',
    body: 'Our freight partner logs each parcel against your mark, opens it where needed to check the item matches, and repacks it into one consignment. We hold them to it.',
  },
  {
    title: 'One shipment, one bill',
    body: 'Priced on chargeable weight — five suppliers still arrive as a single delivery, on one invoice from us.',
  },
]

export default function Shipping() {
  return (
    <>
      <section className="section section--top">
        <div className="shell">
          <header className="page-head">
            <p className="eyebrow">Shipping</p>
            <h1>Know the cost before you commit</h1>
            <p className="page-head__lede">
              Air freight is billed on chargeable weight — the greater of what a parcel weighs and
              what its size converts to. Two parcels of the same weight can cost different amounts,
              so the numbers are shown here rather than revealed at the end. We book it with a
              vetted air carrier on your behalf: one invoice, one person to chase.
            </p>
          </header>

          <FreightEstimator />
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <div className="explain">
            <div>
              <p className="eyebrow">The bit that surprises people</p>
              <h2>Why the billed weight is not the scale weight</h2>
              <p>
                Air freight charges for the space a parcel takes up as well as the mass in it.
                Volumetric weight converts size into kilos at a fixed ratio — 6,000 cm³ to 1 kg —
                and the airline bills whichever number is higher.
              </p>
              <p>
                A duvet weighs 3 kg and measures 60 × 50 × 40 cm. That is 120,000 cm³, which is
                20 kg volumetric. You will be quoted 20 kg, not 3. Nothing is hidden: it is how
                every air forwarder on the planet prices.
              </p>
            </div>

            <div className="explain__panel">
              <p className="explain__label">Air freight</p>
              <pre className="code-block">{`volumetric = L × W × H (cm) ÷ 6000
chargeable = max(actual, volumetric)

60 × 50 × 40 = 120,000 cm³
120,000 ÷ 6000 = 20 kg
max(3 kg, 20 kg) = 20 kg to bill`}</pre>

              <p className="explain__note">
                <strong>Batteries and liquids</strong> are restricted cargo and price at a higher
                air rate. Some carriers refuse loose lithium cells outright, so we confirm the
                routing before anything is booked.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section__header">
            <h2>What consolidation actually does</h2>
            <Link to="/request" className="link-underlined">
              Send a request
            </Link>
          </header>

          <ol className="journey">
            {STEPS.map((step, index) => (
              <li className="journey__step" key={step.title}>
                <span className="journey__num">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <div className="explain">
            <div>
              <h2>What the estimate excludes</h2>
              <ul className="notice-list">
                <li>The price of the goods themselves — that is quoted separately.</li>
                <li>Import duty and VAT, which depend on the item's HS code and value.</li>
                <li>Insurance, unless you ask for it.</li>
                <li>Any checking, repacking or labelling we agree to do for you.</li>
              </ul>
              <p className="request__note">
                The firm quote always follows verified weight and measurements — a seller's stated
                dimensions are frequently optimistic.
              </p>
            </div>

            <div className="panel panel--notice">
              <h2>Bulky but light?</h2>
              <p>
                Size drives the price more than the scale does: a 3 kg duvet at 60 × 50 × 40 cm
                bills as 20 kg. Pack it tighter, drop the retail box, or split the shipment before
                you buy — the estimator above will show you the difference.
              </p>
              <p className="request__note">
                Not sure how a supplier will pack it? Send the brief and we will work it out with
                you before anything ships.
              </p>
              <Link to="/request?tier=personal-shopping" className="btn btn--ghost">
                Ask before you buy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
