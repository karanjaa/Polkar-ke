import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section section--top">
      <div className="shell empty-state">
        <p className="eyebrow">404</p>
        <h1>Nothing here</h1>
        <p>That page moved, sold out, or never existed.</p>
        <Link to="/shop" className="btn btn--primary">
          Back to the shop
        </Link>
      </div>
    </section>
  )
}
