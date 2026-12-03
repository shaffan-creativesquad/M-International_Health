import Seo from '../components/Seo'
import EnquiryForm from '../components/EnquiryForm'
import { Crumbs, Cta, Faq } from '../components/Blocks'
import { Icon } from '../components/Icons'

const faqItems = [
  [
    'Do all my records need translating?',
    "Not necessarily. We look at your records first to establish precisely what needs to be translated, so you're only being charged for what your case actually requires.",
  ],
  [
    'What types of documents can you translate?',
    'We coordinate translation of discharge and consultation summaries, pathology reports, imaging reports, lab results and medication lists, the range of reports a specialist would normally need.',
  ],
  [
    'Can you translate my lab and test results?',
    'Yes. Medical test report translation covers lab panels, pathology reports and imaging reports with the values and terminology being accurate.',
  ],
  [
    'Do you provide medical interpreting?',
    'Yes. If your care pathway requires it, we arrange professional medical interpreting. We confirm the scope and cost with you before booking anything.',
  ],
  [
    'How much does translation cost?',
    'It depends on the volume and type of documents. We assess your records and send a separate translation quote, so you can decide before any translation starts.',
  ],
  [
    'Can translation be combined with a second opinion?',
    "Yes. Our medical records coordination service prepares your translated records, so they're ready for a written second opinion from a specialist in China.",
  ],
]

export default function MedicalTranslation() {
  return (
    <>
      <Seo
        title="Professional Medical Record Translation Services | M Global Health, Inc."
        description="Professional medical record translation services, coordinated for you. M Global Health assesses what needs translating, confirms scope and cost up front, and arranges professional translation and interpreting."
        path="/medical-translation"
      />

      <section className="page-hero lattice">
        <div className="container split wide-left">
          <div>
            <Crumbs items={[['Health', null], ['Medical Translation', null]]} />
            <span className="eyebrow">Health | Medical Translation | Records ready for review</span>
            <h1>
              Professional medical record translation services,{' '}
              <em>coordinated for you.</em>
            </h1>
            <p className="lead">
              Specialists can only look at what they can read. We review your existing records, assess
              what needs translating, and arrange professional translation and medical interpreting where
              required. We confirm the scope and cost prior to any work commencing.
            </p>
            <div className="trust-row">
              <span>
                <span className="dot"></span>Translation needs assessed first
              </span>
              <span>
                <span className="dot"></span>Scope and cost confirmed up front
              </span>
              <span>
                <span className="dot"></span>Reply within 2 business days
              </span>
            </div>
          </div>
          <EnquiryForm
            name="lp-medical-translation"
            title="Request a translation assessment"
            dark
            interest="translation-interpreting"
            compact
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>
              Medical record translation services, <em>in four steps.</em>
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
              <h3>We reply within 2 business days</h3>
              <p>With what we need and the next step.</p>
            </div>
            <div>
              <div className="step-num">03</div>
              <h3>We review your records</h3>
              <p>And confirm the translation scope and cost in writing.</p>
            </div>
            <div>
              <div className="step-num">04</div>
              <h3>Records delivered ready for review</h3>
              <p>Once you approve, we arrange professional translation and deliver your records ready for review.</p>
            </div>
          </div>
          <p className="form-note" style={{ textAlign: 'center', marginTop: '20px' }}>
            Timing depends on the volume and type of records involved.
          </p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What it includes</span>
            <h2>
              Every report, scan and result, <em>made readable.</em>
            </h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <Icon />
              <h3>Records Organised</h3>
              <p>We sort and index your files as part of our medical records coordination services.</p>
            </div>
            <div className="card">
              <Icon />
              <h3>Translation Assessment</h3>
              <p>We confirm which documents need translating before anything starts.</p>
            </div>
            <div className="card">
              <Icon />
              <h3>Report Translation</h3>
              <p>Professional medical report translation services for discharge and consultation summaries.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Test Results</h3>
              <p>Medical test report translation for lab, pathology and imaging reports.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Medical Interpreting</h3>
              <p>Professional interpreting arranged when your care pathway requires it.</p>
            </div>
            <div className="card">
              <Icon variant="red" />
              <h3>Clear Quote</h3>
              <p>Scope and cost explained up front, arranged only after you confirm.</p>
            </div>
          </div>
          <p className="form-note" style={{ marginTop: '20px' }}>
            Translation and interpreting are quoted separately from our service fees.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Why choose M</span>
            <h2>
              Medical detail, <em>preserved in every language.</em>
            </h2>
            <p className="lead">
              Clinical terminology, test results and imaging findings all need to be worded precisely.
              Our medical document translation service ensures that the specialist in China gets your
              records fully translated and indexed appropriately so that their case can be properly
              assessed. It's one element of M's Health, and the same team can arrange your wider trip
              to China if required.
            </p>
          </div>
          <ul className="check-list">
            <li>Only the documents that need it are translated</li>
            <li>Records indexed so specialists can find what matters</li>
            <li>Interpreting arranged around your care pathway</li>
            <li>Scope and fees confirmed in writing before work begins</li>
          </ul>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <div className="notice gold">
            M Global Health arranges translation and interpreting. We are not a medical provider and
            do not diagnose or make treatment recommendations. Translation is quoted separately after
            assessment. All medical decisions are made by licensed healthcare professionals.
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
        title="Get your records ready for review."
        text="Request medical record translation services today. We reply within 2 business days."
      />
    </>
  )
}
