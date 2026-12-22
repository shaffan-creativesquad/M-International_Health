import Seo from '../components/Seo'
import { Link } from 'react-router-dom'
import { Cta, ProofStrip, Faq } from '../components/Blocks'
import { Icon } from '../components/Icons'

const faqItems = [
  [
    'What does M do?',
    'M Global Health is a private concierge service in China. We handle business visits, private travel and health experiences and manage all the details with one bilingual team. You can book one pillar individually or combine all three into one trip.',
  ],
  [
    'Can I combine business, lifestyle and health in one trip?',
    'Yes, and many guests do. A typical trip might mix company visits, a few days exploring the city and an executive health checkup. We build one itinerary around your dates and handle all of it.',
  ],
  [
    'How do I get started?',
    'Book a free consultation and tell us what you have in mind. We\'ll get to know your goals and then send a written plan with estimated costs. Nothing is booked until you\'re happy with it.',
  ],
  [
    'What kind of business trips do you arrange?',
    'We arrange curated business visits, industry connections and executive experiences, all tailored to your sector and your objectives. Your coordinator will handle all the logistics, including scheduling, transport and bilingual communication, so that your time on the ground is spent in the meetings.',
  ],
  [
    'Can you support a small group or delegation?',
    'Yes. We can plan for individual executives or small groups, with transport, hotels and schedules coordinated for everyone. Tell us your group size in the consultation and we\'ll plan around it.',
  ],
  [
    'What\'s included in your concierge service?',
    'Depending on your plan, your trip can include private airport pickup, five-star hotels, private drivers, local experiences and a dedicated bilingual coordinator. Everything is arranged through established local partners, so your days run calmly and on time.',
  ],
  [
    'Can you plan a trip that\'s purely for travel?',
    'Yes. Lifestyle is one of our three pillars in its own right. We can plan private travel, hotels and local experiences with no business or health element at all.',
  ],
  [
    'Do I need to travel to China for medical support?',
    'Not necessarily. Our written medical second opinion is based on your records, so you can stay at home. If you do travel, we coordinate your care from your first appointment through to your flight home.',
  ],
  [
    'Which health services do you coordinate?',
    'We coordinate executive health checkups, dental care, wellness experiences, written second opinions, medical translation and interpreting, cross-border medical coordination, and support for complex multi-specialty cases.',
  ],
  [
    'Are hospital and treatment costs included?',
    'No. Medical costs are paid directly to the hospital or clinic. You\'ll receive a service plan and cost estimate before you travel, and the provider confirms final treatment costs with you.',
  ],
  [
    'Do I need my medical records ready to start?',
    'No. You can get in touch without them. Once we understand what you need, we\'ll tell you exactly which records to send and how to share them securely.',
  ],
  [
    'Can you guarantee that a hospital will accept my case?',
    'No. Hospitals and specialists decide whether and when to accept a case. What we can promise is a well-prepared request, professional communication and steady follow-through at every step.',
  ],
  [
    'Is M a medical provider?',
    'No. M coordinates care and travel, and we do not diagnose, prescribe or treat. All medical decisions and services come from licensed providers in China.',
  ],
]

export default function Home() {
  return (
    <>
      <Seo
        title="Medical Travel to China | Care Coordinated | M Global Health"
        description="Health checkups, dental veneers and treatment in China with a bilingual coordinator, interpreter, five-star stays and a clear cost plan before you travel."
        keywords="medical travel to China"
        path="/"
      />

      {/* Hero */}
      <section className="hero lattice">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Business · Lifestyle · Health</span>
            <h1>
              Your Private Concierge <em>in China.</em>
            </h1>
            <p className="lead">
              Business visits, private travel and health journeys, coordinated by a dedicated bilingual
              team from arrival to departure.
            </p>
            <div className="btn-row">
              <Link className="btn" to="/free-consultation">
                Book a Free Consultation
              </Link>
              <Link className="btn ghost" to="/shenzhen-health-journey">
                Explore the Shenzhen Journey
              </Link>
            </div>
            <div className="trust-row">
              <span>
                <span className="dot"></span>Dedicated bilingual coordinator
              </span>
              <span>
                <span className="dot"></span>Five-star stays and private transfers
              </span>
              <span>
                <span className="dot"></span>Clear service plan and estimated costs before you travel
              </span>
            </div>
          </div>
          <img
            src="/assets/img/Hero.jpg.jpeg"
            alt="Premium China health journey"
            className="hero-banner-img"
          />
        </div>
      </section>

      <ProofStrip />

      {/* Three Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What M Arranges</span>
            <h2>
              Business, lifestyle and health in China, <em>all in one place.</em>
            </h2>
            <p className="lead">
              Whatever brings you to China, M coordinates the details. One bilingual team plans your
              visit around what you need.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <Icon variant="gold" />
              <h3>Business</h3>
              <p>Curated business visits, industry connections and executive experiences.</p>
              <Link className="link-arrow" to="/free-consultation">Explore Business</Link>
            </div>
            <div className="card">
              <Icon />
              <h3>Lifestyle</h3>
              <p>Private travel, local experiences, hotels, transportation and concierge.</p>
              <Link className="link-arrow" to="/concierge">Explore Lifestyle</Link>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Health</h3>
              <p>Executive health checkups, dental, wellness and medical coordination.</p>
              <Link className="link-arrow" to="/shenzhen-health-journey">Explore Health</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Business */}
      <section className="section bg-sand">
        <div className="container split">
          <div>
            <span className="eyebrow">Business</span>
            <h2 style={{ marginBottom: '20px' }}>
              Business in China, <em>with every detail coordinated.</em>
            </h2>
            <p className="lead">
              If you're coming to China for business, M can arrange your curated business visits,
              industry connections and executive experiences with a dedicated bilingual coordinator on
              your side. We'll handle the five-star accommodation and private transport so that your
              time is spent on the visits that actually matter.
            </p>
            <ul className="check-list" style={{ marginTop: '24px' }}>
              <li>Curated business visits</li>
              <li>Industry connections</li>
              <li>Executive experiences</li>
              <li>Dedicated bilingual coordination</li>
            </ul>
            <div className="btn-row">
              <Link className="btn" to="/free-consultation">
                Plan a Business Visit
              </Link>
            </div>
          </div>
          <img
            src="/assets/img/2.jpg.jpeg"
            alt="Executive business visit in China"
            className="section-img"
          />
        </div>
      </section>

      {/* Lifestyle */}
      <section className="section">
        <div className="container split">
          <img
            src="/assets/img/3.jpg.jpg"
            alt="Private travel and lifestyle experiences in China"
            className="section-img"
          />
          <div>
            <span className="eyebrow">Lifestyle</span>
            <h2 style={{ marginBottom: '20px' }}>
              Travel China <em>in comfort.</em>
            </h2>
            <p className="lead">
              From the moment you arrive M takes care of your stay. Private travel, local experiences,
              five-star hotels and private transport are all arranged via established partners. You have
              a dedicated bilingual coordinator on hand to ensure that every day runs smoothly.
            </p>
            <ul className="check-list" style={{ marginTop: '24px' }}>
              <li>Private travel</li>
              <li>Local experiences</li>
              <li>Five-star hotels</li>
              <li>Private transportation</li>
              <li>Personal concierge support</li>
            </ul>
            <div className="btn-row">
              <Link className="btn" to="/concierge">
                Plan Your Stay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Health Journeys */}
      <section className="section bg-sand">
        <div className="container">
          <div className="section-head">
            <h2>
              See China at its finest. <em>Look after your health along the way.</em>
            </h2>
            <p className="lead">
              Small-group journeys that combine destination travel, wellness and healthcare in one
              seamless itinerary.
            </p>
          </div>
          <div className="split" style={{ alignItems: 'start', gap: '48px' }}>
            <img
              src="/assets/img/4.jpg.jpeg"
              alt="Shenzhen city skyline at night"
              className="section-img"
            />
            <div>
              <span className="eyebrow" style={{ color: 'var(--jade)' }}>First Destination</span>
              <h3 style={{ fontSize: '1.7rem', margin: '8px 0 4px' }}>Shenzhen Premium Health Journey</h3>
              <p style={{ fontWeight: 700, color: 'var(--jade)', margin: '0 0 20px' }}>
                5 Days / 4 Nights &nbsp;·&nbsp; Small Group: 4–6 Guests &nbsp;·&nbsp; $2,999 per person
              </p>
              <ul className="check-list">
                <li>Five-star accommodation</li>
                <li>Private transportation</li>
                <li>English-speaking guide</li>
                <li>Shenzhen travel experiences</li>
                <li>Dedicated bilingual coordination</li>
                <li>Complimentary premium health checkup</li>
                <li>Complimentary traditional Chinese wellness experience</li>
              </ul>
              <div className="btn-row">
                <Link className="btn" to="/free-consultation">
                  Reserve Your Place
                </Link>
                <Link className="btn ghost" to="/shenzhen-health-journey">
                  Ask About This Journey
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Health Services We Coordinate</span>
            <h2>
              From second opinions <em>to complex care.</em>
            </h2>
            <p className="lead">The medical side of M's Health pillar.</p>
          </div>
          <div className="grid-2">
            <div className="card">
              <Icon />
              <h3>Medical Second Opinion</h3>
              <p>
                A written second opinion from a specialist in China on your existing diagnosis or
                treatment plan. It's based on your records, with no travel and no video visit.
              </p>
              <Link className="link-arrow" to="/medical-second-opinion">
                Learn more
              </Link>
            </div>
            <div className="card">
              <Icon variant="gold" />
              <h3>Medical Translation and Interpreting</h3>
              <p>
                Your records are already in place and indexed. Professional medical document translation
                and interpreting will be arranged as and when required. We'll assess and confirm the
                scope prior to anything commencing.
              </p>
              <Link className="link-arrow" to="/medical-translation">
                Learn more
              </Link>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Cross-Border Medical Coordination</h3>
              <p>
                For patients intending to go to China for treatment. This includes hospital and
                department navigation, appointment management, record preparation, pre-departure
                arrangements and on-site liaison.
              </p>
              <Link className="link-arrow" to="/cross-border-coordination">
                Learn more
              </Link>
            </div>
            <div className="card">
              <Icon />
              <h3>Complex Case Coordination</h3>
              <p>
                Tailored support for cases which involve multiple specialities, multiple hospitals, a
                long treatment history, complex admission and surgical pathways, with a written plan.
              </p>
              <Link className="link-arrow" to="/complex-case-coordination">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section bg-sand">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How It Works</span>
            <h2>
              Four simple steps <em>to your China visit.</em>
            </h2>
          </div>
          <div className="grid-4 steps">
            <div>
              <div className="step-num">01</div>
              <h3>Tell Us Your Goals</h3>
              <p>Share what you need and your preferred dates in a free consultation.</p>
            </div>
            <div>
              <div className="step-num">02</div>
              <h3>Get Matched</h3>
              <p>
                We line up the right partners for your visit. For health services, that means licensed
                providers and booked appointments.
              </p>
            </div>
            <div>
              <div className="step-num">03</div>
              <h3>Receive Your Plan</h3>
              <p>You'll get your plan and estimated costs in writing before you commit.</p>
            </div>
            <div>
              <div className="step-num">04</div>
              <h3>Travel and Follow-Up</h3>
              <p>
                On-site bilingual support throughout your visit, and follow-up after you return home.
              </p>
            </div>
          </div>
          <div className="btn-row">
            <Link className="btn ghost" to="/how-it-works">
              The full process
            </Link>
          </div>
        </div>
      </section>

      {/* Concierge */}
      <section className="section dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Concierge</span>
            <h2 style={{ marginBottom: '20px' }}>
              Five-star, <em>from arrival to departure.</em>
            </h2>
            <p className="lead">
              We look after every little detail from the moment you arrive. A private driver will meet
              you on arrival; your five-star accommodation is all arranged around your plans and private
              transport will take you to every visit, every experience and every appointment. You are
              with a dedicated bilingual coordinator throughout, and everything is arranged through our
              established partners.
            </p>
            <ul className="check-list" style={{ marginTop: '24px' }}>
              <li>Private Airport Pickup</li>
              <li>Five-Star Accommodation</li>
              <li>Private Local Transportation</li>
              <li>Dedicated Bilingual Coordinator</li>
            </ul>
            <div className="btn-row">
              <Link className="btn" to="/concierge">
                Explore Concierge
              </Link>
            </div>
          </div>
          <img
            src="/assets/img/6.jpg.jpeg"
            alt="Private arrival and concierge service in China"
            className="section-img"
          />
        </div>
      </section>

      {/* Why M */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Why Choose M</span>
            <h2 style={{ marginBottom: '20px' }}>
              Your time in China, <em>in trusted hands.</em>
            </h2>
            <p className="lead">
              A visit to China takes more than a booking. M coordinates business, lifestyle and health
              through one professional bilingual team. You get clear communication, written plans and
              close support from your very first message right through to your flight home.
            </p>
          </div>
          <ul className="check-list">
            <li>One team for business, lifestyle and health</li>
            <li>Fast, clear replies from your dedicated coordinator</li>
            <li>A clear service plan and estimated costs before you book flights</li>
            <li>Licensed partner providers for health services</li>
            <li>Support throughout your trip and after you return</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-sand">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>
              Your questions, <em>answered.</em>
            </h2>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>

      <Cta
        title="Ready to plan your time in China?"
        text="Business, lifestyle or health: tell us what you have in mind in a free consultation, and our team will reply within one business day."
      />
    </>
  )
}
