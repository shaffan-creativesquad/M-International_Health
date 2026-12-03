import Seo from '../components/Seo'
import EnquiryForm from '../components/EnquiryForm'
import { Crumbs, Cta, Faq } from '../components/Blocks'
import { Icon } from '../components/Icons'

const faqItems = [
  [
    'What counts as a complex case?',
    'Cases involving more than one speciality or department, cases that need coordination between several hospitals, cases with a long treatment history, or cases with complex admission and surgical pathways.',
  ],
  [
    'How is complex medical case coordination different from standard coordination?',
    "The difference lies in the complexity of the case and how it's coordinated, not the length of your stay. Your plan is tailored to every part of your care.",
  ],
  [
    'How is pricing decided?',
    'Fees are based on the service your case actually needs. You get a full written plan and quote tailored to your case and scope of work, which you approve before any work begins.',
  ],
  [
    'Are translation and interpreting included?',
    'Professional translation and interpreting are quoted as part of your plan where required.',
  ],
  [
    'Are medical costs included in the plan?',
    'No. Hospital, specialist, treatment and any other medical costs are paid directly to the providers. Our service fees are separate.',
  ],
  [
    'Can you guarantee hospital acceptance?',
    'No. The hospital and the relevant specialist decide whether and when they accept a case. We prepare your request properly and make sure it reaches them.',
  ],
]

export default function ComplexCaseCoordination() {
  return (
    <>
      <Seo
        title="Complex Medical Case Coordination in China | M Global Health, Inc."
        description="Complex medical case coordination built around your case. M Global Health creates a bespoke written plan across multiple specialities, departments and hospitals. Nothing starts until you've approved it."
        path="/complex-case-coordination"
      />

      <section className="page-hero lattice">
        <div className="container split wide-left">
          <div>
            <Crumbs items={[['Health', null], ['Complex Case Coordination', null]]} />
            <span className="eyebrow">Health | Complex Case Coordination | Tailored written plan</span>
            <h1>
              Complex medical case coordination,{' '}
              <em>built around your case.</em>
            </h1>
            <p className="lead">
              Some cases involve several specialities, several hospitals or a long treatment history.
              We look at the full picture and create a bespoke written plan and quote based on your
              case and the level of coordination it needs. Nothing starts until you've approved it.
            </p>
            <div className="trust-row">
              <span>
                <span className="dot"></span>Tailored written plan and quote
              </span>
              <span>
                <span className="dot"></span>Multi-speciality, multi-hospital support
              </span>
              <span>
                <span className="dot"></span>Reply within 2 business days
              </span>
            </div>
          </div>
          <EnquiryForm
            name="lp-complex-case"
            title="Tell us about your case"
            dark
            interest="complex-case"
            compact
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>
              Comprehensive medical coordination, <em>in four steps.</em>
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
              <h3>We review your case</h3>
              <p>We reply within 2 business days and review your case.</p>
            </div>
            <div>
              <div className="step-num">03</div>
              <h3>You receive a tailored written plan</h3>
              <p>A written plan and quote, which you approve before work begins.</p>
            </div>
            <div>
              <div className="step-num">04</div>
              <h3>Full coordination begins</h3>
              <p>We coordinate across specialities, departments and hospitals as your plan sets out.</p>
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
              Support for cases <em>with many moving parts.</em>
            </h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <Icon />
              <h3>Multiple Specialities</h3>
              <p>Coordination when your care involves more than one speciality or department.</p>
            </div>
            <div className="card">
              <Icon />
              <h3>Several Hospitals</h3>
              <p>One structured plan across every hospital involved.</p>
            </div>
            <div className="card">
              <Icon />
              <h3>Treatment History</h3>
              <p>Extensive prior records organised so each provider sees the full picture.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Complex Pathways</h3>
              <p>Support through complex admission and surgical pathways.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Tailored Plan</h3>
              <p>A written plan and quote based on your case and service scope.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Translation and Interpreting</h3>
              <p>Quoted separately as part of your plan, where needed.</p>
            </div>
          </div>
          <p className="form-note" style={{ marginTop: '20px' }}>
            Pricing reflects your case's complexity and the coordination it requires, not the number of days you stay.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Why choose M</span>
            <h2>
              Complexity, <em>carefully coordinated.</em>
            </h2>
            <p className="lead">
              If your care involves a number of specialities or a number of different hospitals, then
              the details can easily get lost. Our Medical Case Coordination service takes all the
              pieces of your case and puts them into one well-structured written plan which provides
              you with the very highest level of medical support. As part of M's Health's offering,
              our concierge team can also arrange your accommodation and private transport around
              your care.
            </p>
          </div>
          <ul className="check-list">
            <li>Every speciality and hospital working from one plan</li>
            <li>Extensive treatment history organised and indexed</li>
            <li>Support tailored to complexity, not length of stay</li>
            <li>Scope and fees approved in writing before work begins</li>
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="notice gold">
            M Global Health provides medical support coordination. We are not a medical provider and
            do not diagnose or give treatment advice. Hospitals and specialists decide whether they
            accept a case. You pay medical and third-party costs directly to the providers.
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
        title="Start your complex medical case coordination."
        text="Request your tailored written plan today. We reply within 2 business days."
      />
    </>
  )
}
