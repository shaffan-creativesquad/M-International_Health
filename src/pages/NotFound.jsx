import Seo from '../components/Seo'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | M Global Health, Inc."
        description="The page you're looking for doesn't exist."
        path="/404"
        noindex
      />

      <section className="section center lattice" style={{ padding: '120px 0' }}>
        <div className="container">
          <span className="eyebrow">404 — Page not found</span>
          <h1 style={{ maxWidth: '760px', margin: '0 auto 20px' }}>
            This page <em>doesn't exist.</em>
          </h1>
          <p className="lead">
            The link may be broken or the page may have moved. Head back home or book a free
            consultation.
          </p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link className="btn" to="/">
              Back to Home
            </Link>
            <Link className="btn ghost" to="/free-consultation">
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
