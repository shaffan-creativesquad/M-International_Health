import Seo from '../components/Seo'
import EnquiryForm from '../components/EnquiryForm'
import { Crumbs } from '../components/Blocks'
import { PlusIcon } from '../components/Icons'
import { INSTAGRAM } from '../lib/site'

export default function FreeConsultation() {
  return (
    <>
      <Seo
        title="Free Consultation | Plan Your China Care | M Global Health"
        description="Book a free consultation with M Global Health. Tell us what care you need and get a clear service plan and estimated costs before you travel."
        keywords="free medical travel consultation"
        path="/free-consultation"
      />

      <section className="section">
        <div className="container split consult-grid">
          <div>
            <Crumbs items={[['Free Consultation', null]]} />
            <span className="eyebrow">Free consultation</span>
            <h1 style={{ fontSize: 'clamp(2.2rem,4.2vw,3.5rem)', margin: '6px 0 20px' }}>
              Let's plan your <em>time in China.</em>
            </h1>
            <p className="lead">
              Business, lifestyle or health: share a few details and the M team will reply within one
              business day with clear next steps. For health trips, this is the first step in our
              international patient support services.
            </p>
            <div className="notice" style={{ marginTop: '28px' }}>
              <b>Please note:</b> this is a planning consultation about your goals, dates and options.
              It is not a medical consultation or diagnosis. Any medical advice always comes from your
              chosen licensed provider.
            </div>
            <div className="contact-cards">
              <div className="contact-card">
                <div className="icon">
                  <PlusIcon />
                </div>
                <div>
                  <b>Instagram</b>
                  <span>
                    <a href={INSTAGRAM} target="_blank" rel="noopener">
                      @m.international.health.inc
                    </a>
                  </span>
                </div>
              </div>
              {/* TODO: add office/mailing address once M confirms a public address */}
              {/* TODO: add email and WhatsApp contact cards once M confirms them */}
            </div>
          </div>
          <EnquiryForm name="consultation" title="Request your plan" />
        </div>
      </section>
    </>
  )
}
