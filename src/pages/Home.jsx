import { Link } from 'react-router-dom'
import { BRAND, VALUE_PROPS } from '../data/site.js'
import { SERVICES } from '../data/services.js'
import SeedImage from '../components/SeedImage.jsx'
import FreightEstimator from '../components/FreightEstimator.jsx'

// picsum maps this exact string to one fixed photo, so the seed IS the picture.
// The "lumen-" prefix is a leftover from the old brand name and is kept on
// purpose — renaming it silently swaps the image. Replace with a real photo
// (and delete SeedImage) when there is one.
const HERO_IMAGE_SEED = 'lumen-hero-consolidation'

const JOURNEY = [
  {
    title: 'Request',
    body: 'A link, a photo, a spec, or a description. We turn it into something suppliers can quote.',
  },
  {
    title: 'Quote',
    body: 'Options with goods, freight, duty and delivery itemised — no surprise lines later.',
  },
  {
    title: 'Approve',
    body: 'You sign off before any money moves. Change your mind here and nothing has been spent.',
  },
  {
    title: 'Ship',
    body: 'Flown and consolidated with anything else of yours, tracked at each handover.',
  },
  {
    title: 'Deliver',
    body: 'Cleared and delivered locally, with the paperwork that proves where it came from.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Sourcing &amp; shipping to Kenya</p>
            <h1 className="hero__title">
              Buy it there.
              <br />
              Get it here.
            </h1>
            <p className="hero__lede">
              {BRAND.tagline} Send a link, a photo or a spec — you approve every cost before we
              spend a shilling, and one shipment brings it all home.
            </p>
            <div className="hero__actions">
              <Link to="/request" className="btn btn--primary">
                Send a sourcing request
              </Link>
              <Link to="/shipping" className="btn btn--ghost">
                Estimate your shipping
              </Link>
            </div>
            <p className="hero__small">China → Nairobi · air freight · consolidation</p>
          </div>

          <div className="hero__media">
            <SeedImage seed={HERO_IMAGE_SEED} alt="Parcels consolidated for shipment" size={1000} />
            <div className="hero__chip">
              <span className="hero__chip-label">Route</span>
              <span className="hero__chip-name">China → Nairobi · 10–15 working days by air</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section__header">
            <h2>Three ways to work with us</h2>
            <Link to="/request" className="link-underlined">
              Start a request
            </Link>
          </header>

          <div className="tiers">
            {SERVICES.map((service) => (
              <article className="tier" key={service.id}>
                <p className="tier__audience">{service.audience}</p>
                <h3>{service.name}</h3>
                <p className="tier__tagline">{service.tagline}</p>
                <p className="tier__summary">{service.summary}</p>
                <ul className="tier__includes">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to={`/request?tier=${service.id}`} className="btn btn--ghost btn--sm">
                  {service.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <header className="section__header">
            <h2>Know the cost before you commit</h2>
            <Link to="/shipping" className="link-underlined">
              Full shipping guide
            </Link>
          </header>
          <FreightEstimator compact />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <header className="section__header">
            <h2>From request to your door</h2>
            <Link to="/request" className="link-underlined">
              Send a brief
            </Link>
          </header>

          <ol className="journey">
            {JOURNEY.map((step, index) => (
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
          <div className="props">
            {VALUE_PROPS.map((prop) => (
              <div className="prop" key={prop.title}>
                <h3>{prop.title}</h3>
                <p>{prop.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell story">
          <div className="story__copy">
            <p className="eyebrow">Why one agent</p>
            <h2>One accountable team, not five chat threads.</h2>
            <p>
              Buying abroad usually means a supplier, a forwarder, a clearing agent and a courier
              who all blame each other. Here it is one thread: we verify the supplier, quote every
              cost up front, and stay on the shipment from the factory floor to your door — the
              freight is booked with a vetted carrier on your behalf and included in one invoice.
            </p>
            <Link to="/request" className="btn btn--ghost">
              Send your first brief
            </Link>
          </div>
          <div className="story__media">
            <img
              className="media-img"
              src="/images/container-ship.jpg"
              alt="Container ship under way with a tug alongside"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}
