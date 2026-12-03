import Seo from '../components/Seo'
import { Cta } from '../components/Blocks'

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How It Works | Private Concierge in China | M Global Health, Inc."
        description="Five clear steps from your first enquiry to your return home — business, lifestyle or health. Free consultation, matched partners, clear plan and quote, full on-the-ground support, and follow-up."
        path="/how-it-works"
      />

      <section className="page-hero lattice center">
        <div className="container">
          <span className="eyebrow">How it works</span>
          <h1 style={{ marginLeft: 'auto', marginRight: 'auto' }}>
            From first message to <em>flight home.</em>
          </h1>
          <p className="lead">
            Business, lifestyle or health, every trip follows the same clear steps, from your first
            enquiry until you're home again.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="timeline">
            <div className="tl-item">
              <div className="tl-num">1</div>
              <div className="card">
                <h3>Free consultation</h3>
                <p>
                  Share your goals and when you'd like to travel, whether it's business, lifestyle,
                  health or all three. This is a planning call, not a medical consultation.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-num">2</div>
              <div className="card">
                <h3>The right partners, matched</h3>
                <p>
                  We line up the right visits, hotels and local partners for your trip. For health
                  services, we match you with licensed providers in China and book your appointments.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-num">3</div>
              <div className="card">
                <h3>Clear plan and quote</h3>
                <p>Get your itinerary and a clear quote before you book flights.</p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-num">4</div>
              <div className="card">
                <h3>Your trip, fully supported</h3>
                <p>
                  Your stay, transfers and bilingual support are arranged, with interpreting for
                  appointments where needed. Our team stays reachable throughout your trip.
                </p>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-num">5</div>
              <div className="card">
                <h3>Return and follow-up</h3>
                <p>
                  We stay in touch after you're home. For health trips, we help you collect your
                  reports and stay connected with your provider.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cta
        title="Ready to plan your time in China?"
        text="Book a free consultation. We reply within one business day."
      />
    </>
  )
}
