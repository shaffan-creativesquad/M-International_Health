import Seo from '../components/Seo'
import { Link } from 'react-router-dom'
import { Crumbs, Cta } from '../components/Blocks'
import { Icon } from '../components/Icons'

export default function Concierge() {
  return (
    <>
      <Seo
        title="Private Concierge in China | Business, Lifestyle & Health | M Global Health, Inc."
        description="Private airport pickup, five-star accommodation, curated business and lifestyle itineraries, and a dedicated bilingual coordinator. M Global Health, Inc. arranges everything."
        path="/concierge"
      />

      <section className="page-hero dark">
        <div className="container">
          <Crumbs items={[['Concierge', null]]} />
          <span className="eyebrow">Concierge | Business – Lifestyle – Health</span>
          <h1>
            Five-star, <em>from arrival to departure.</em>
          </h1>
          <p className="lead">
            Whether you're in China for business, travel or your health, our concierge takes care of
            the details. A private driver meets you on arrival, your five-star stay is arranged, and a
            dedicated bilingual coordinator is with you throughout. For health trips, the same team
            works as your international medical concierge.
          </p>
          <div className="btn-row">
            <Link className="btn" to="/free-consultation">
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <img
            src="/assets/img/5.jpeg"
            alt="Private arrival and transfer — premium concierge service in China"
            className="section-img"
            style={{ maxHeight: '500px', width: '100%' }}
          />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="section-head" style={{ textAlign: 'center' }}>
            <span className="eyebrow">What we arrange</span>
            <h2>
              Every detail, <em>taken care of.</em>
            </h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <Icon variant="gold" />
              <h3>Private Airport Pickup</h3>
              <p>A private driver meets you at arrivals and takes you straight to your hotel.</p>
            </div>
            <div className="card">
              <Icon variant="gold" />
              <h3>Five-Star Accommodation</h3>
              <p>Premium hotels chosen around your plans, whether that's meetings, sightseeing or appointments.</p>
            </div>
            <div className="card">
              <Icon variant="gold" />
              <h3>Private Local Transportation</h3>
              <p>Private transfers to every meeting, experience and appointment, on your schedule.</p>
            </div>
            <div className="card">
              <Icon variant="gold" />
              <h3>Dedicated Bilingual Coordinator</h3>
              <p>English-speaking support in meetings, at dinners and during consultations.</p>
            </div>
            <div className="card">
              <Icon variant="gold" />
              <h3>Itinerary Planning</h3>
              <p>One clear schedule covering your business, travel, rest and care.</p>
            </div>
            <div className="card">
              <Icon variant="gold" />
              <h3>Companion Travel</h3>
              <p>Bringing family or colleagues? We plan their stay alongside yours.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Travel essentials</span>
            <h2>
              Prepared for <em>every step of your journey.</em>
            </h2>
            <ul className="check-list" style={{ marginTop: '24px' }}>
              <li>Passport valid for at least six months</li>
              <li>Copies of your medical records, if your trip includes health services</li>
              <li>A mobile payment app set up before you fly</li>
              <li>Comfortable clothes for busy days out</li>
            </ul>
            <p className="form-note" style={{ marginTop: '20px' }}>
              Your coordinator shares a full checklist before you travel to China.
            </p>
          </div>
          <img
            src="/assets/img/beautiful-shanghai-skyline-at-night-modern-urban-b-2026-09-24-21-46-36-utc.jpg"
            alt="Modern China city skyline"
            className="section-img"
          />
        </div>
      </section>

      <Cta
        title="Experience China with your private concierge."
        text="Business, lifestyle or health: book a free consultation and we'll plan every detail of your stay. We reply within one business day."
      />
    </>
  )
}
