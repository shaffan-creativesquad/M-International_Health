import Seo from '../components/Seo'
import EnquiryForm from '../components/EnquiryForm'
import { Crumbs, Cta, Faq } from '../components/Blocks'
import { Icon } from '../components/Icons'

const faqItems = [
  [
    'What does medical assistance in China for foreigners include?',
    'It depends on your case. Coordination can cover hospital and department direction, appointment coordination, record preparation, pre-travel arrangements, on-site support, test visits and next steps. We confirm the scope in writing.',
  ],
  [
    'Is this a fixed package?',
    'No, we look at what your case requires and put together a written plan and quote prior to any work commencing.',
  ],
  [
    'How do you choose the right hospital or department?',
    'We begin with your records and the question you need answered, then work out which speciality and type of hospital is best placed to deal with your case.',
  ],
  [
    'Will someone support me in China?',
    'Yes. On-site communication and process support can be included in your plan, and our concierge team can arrange your hotel and private transport too. Professional medical interpreting is quoted separately if required.',
  ],
  [
    'Are hospital and medical costs included?',
    'No. Registration, consultations, tests, treatment, flights and accommodation are paid for directly to the providers. Our service fees are separate.',
  ],
  [
    'Can you guarantee that a hospital will accept my case?',
    'No. That decision rests with the hospital and specialist. We prepare your request properly, communicate professionally and follow through.',
  ],
]

export default function CrossBorderCoordination() {
  return (
    <>
      <Seo
        title="Cross-Border Medical Coordination in China | M Global Health, Inc."
        description="Planning to travel to China for treatment? M Global Health, Inc. coordinates hospital direction, appointments, record preparation, and on-site support. Written plan before any work begins."
        path="/cross-border-coordination"
      />

      <section className="page-hero lattice">
        <div className="container split wide-left">
          <div>
            <Crumbs items={[['Health', null], ['Cross-Border Medical Coordination', null]]} />
            <span className="eyebrow">Health | Cross-Border Medical Coordination | For patients travelling to China</span>
            <h1>
              Medical assistance in China for foreigners,{' '}
              <em>coordinated from start to finish.</em>
            </h1>
            <p className="lead">
              Are you planning to travel to China for treatment? If so, you don't have to worry, as we
              determine exactly which services your case needs, from hospital and department direction to
              appointment coordination, record preparation, and on-site support. You get a written plan
              and quote before any work begins.
            </p>
            <div className="trust-row">
              <span>
                <span className="dot"></span>Written plan before work begins
              </span>
              <span>
                <span className="dot"></span>On-site communication support
              </span>
              <span>
                <span className="dot"></span>Reply within 2 business days
              </span>
            </div>
          </div>
          <EnquiryForm
            name="lp-cross-border"
            title="Plan your care in China"
            dark
            interest="cross-border-coordination"
            compact
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>
              International medical coordination, <em>in four steps.</em>
            </h2>
          </div>
          <div className="grid-4 steps">
            <div>
              <div className="step-num">01</div>
              <h3>Send a short request</h3>
              <p>It takes about two minutes, and you don't need any records to start.</p>
            </div>
            <div>
              <div className="step-num">02</div>
              <h3>We assess your case</h3>
              <p>We reply within 2 business days and assess which services your case needs.</p>
            </div>
            <div>
              <div className="step-num">03</div>
              <h3>You receive a written plan</h3>
              <p>A written plan and quote, confirmed before any work begins.</p>
            </div>
            <div>
              <div className="step-num">04</div>
              <h3>Full coordination begins</h3>
              <p>We coordinate your appointments, pre-travel preparation and on-site support in China.</p>
            </div>
          </div>
          <p className="form-note" style={{ textAlign: 'center', marginTop: '20px' }}>
            Hospitals and specialists decide whether and when they accept a case.
          </p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What it includes</span>
            <h2>
              Every stage of your care, <em>carefully coordinated.</em>
            </h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <Icon />
              <h3>Hospital Direction</h3>
              <p>We identify the right hospital type and department for your case through our hospital coordination services.</p>
            </div>
            <div className="card">
              <Icon />
              <h3>Appointment Coordination</h3>
              <p>We prepare and follow through on hospital appointments on your behalf.</p>
            </div>
            <div className="card">
              <Icon />
              <h3>Record Preparation</h3>
              <p>We organise your records so the hospital's international patient office can review them.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Pre-Travel Arrangements</h3>
              <p>We complete the preparations before you book anything.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>On-Site Support</h3>
              <p>Communication and process support during your visit to China.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Test Visits and Next Steps</h3>
              <p>We coordinate appointments for test visits and arrange follow-up.</p>
            </div>
          </div>
          <p className="form-note" style={{ marginTop: '20px' }}>
            Professional translation and interpreting are assessed and quoted separately when required.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Why choose M</span>
            <h2>
              Care in China, <em>without the complexity.</em>
            </h2>
            <p className="lead">
              A new language, unfamiliar hospital systems and complex procedures can all have a bearing
              on the speed of care. Our International Patient Services in China take that very complex
              environment and turn it into a clear written plan so that medical services in China for
              foreigners feel structured and manageable. As part of M's Health offering, our concierge
              team can also arrange your accommodation and private transport around your appointments.
            </p>
          </div>
          <ul className="check-list">
            <li>Services tailored to what your case actually needs</li>
            <li>Requests prepared properly for international patient offices</li>
            <li>Hotels and private transport arranged around your appointments</li>
            <li>Waiting time between appointments not billed as daily support</li>
            <li>Scope and fees confirmed in writing before work begins</li>
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="notice gold">
            M Global Health manages the process. We are not a medical provider and do not diagnose or
            make treatment recommendations. Hospitals and specialists decide whether they accept a case.
            Medical, travel and third-party costs are separate and paid directly to the providers.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Common questions.</h2>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>

      <Cta
        title="Start your medical assistance in China for foreigners."
        text="Request your written care plan today. We reply within 2 business days."
      />
    </>
  )
}
