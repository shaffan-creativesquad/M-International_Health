import Seo from '../components/Seo'
import { Crumbs } from '../components/Blocks'
import { openCookieSettings } from '../lib/site'

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy | M Global Health, Inc."
        description="How M Global Health, Inc. collects, uses and protects personal information."
        path="/privacy-policy"
      />

      <section className="section">
        <div className="container legal">
          <Crumbs items={[['Privacy Policy', null]]} />
          <h1 style={{ fontSize: '2.6rem', marginBottom: '24px' }}>Privacy Policy</h1>
          <p>
            <b>Last updated:</b> [publish date]
          </p>

          <h2>Who we are</h2>
          <p>
            M Global Health, Inc. ("M", "we", "us") is your private concierge in China, covering
            Business, Lifestyle and Health. We are responsible for the personal information described
            in this policy.
          </p>
          <p>
            Registered address: [business address]
            <br />
            Contact: [privacy email]
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li>
              Details you give us through our forms: name, email, phone or WhatsApp number, country,
              the service you are interested in, preferred travel month and any message you send.
            </li>
            <li>
              Details you share when we plan your visit: travel dates, flight and passport details
              for bookings, company and business visit details, preferences, and details of anyone
              travelling with you.
            </li>
            <li>
              Health information, only for health services, only after a service is agreed and only
              with your explicit consent. Please do not send health information through our website
              forms.
            </li>
            <li>Website usage data collected through cookies, only where you have agreed to them.</li>
          </ul>

          <h2>How we use your information</h2>
          <ul>
            <li>To respond to your enquiry and prepare your service plan and estimated costs.</li>
            <li>To plan and deliver your business, lifestyle or health services.</li>
            <li>
              To share relevant details with the partners delivering your services, with your consent
              where required.
            </li>
            <li>To take payments, keep records and meet our legal obligations.</li>
            <li>
              To improve our website and measure our advertising, where you have accepted analytics
              and advertising cookies.
            </li>
          </ul>

          <h2>Legal basis</h2>
          <p>
            If you are in the United Kingdom or the European Union, we process your information
            under the UK GDPR and EU GDPR on these bases:
          </p>
          <ul>
            <li>
              <b>Contract:</b> to respond to your enquiry and deliver the services you book.
            </li>
            <li>
              <b>Explicit consent:</b> to collect and share any health information.
            </li>
            <li>
              <b>Consent:</b> for analytics and advertising cookies and marketing emails.
            </li>
            <li>
              <b>Legal obligation:</b> to keep financial and business records.
            </li>
            <li>
              <b>Legitimate interests:</b> to run, secure and improve our website and services.
            </li>
          </ul>
          <p>You can withdraw consent at any time.</p>

          <h2>Sharing your information</h2>
          <p>
            We only share the information that each of our partners needs in order to deliver your
            service: hotels, transport providers, guides, business hosts, licensed healthcare
            providers, translators and interpreters.
          </p>
          <p>
            We also use a range of service providers to help us run our business: website hosting,
            email, payments, analytics, etc. We don't sell your personal information.
          </p>

          <h2>International transfers</h2>
          <p>
            Our services are delivered in China, so your data will be transferred outside of the UK
            and Europe to China and [the United States, to confirm]. Where required, we will use
            appropriate safeguards such as the UK International Data Transfer Agreement or the EU
            Standard Contractual Clauses.
          </p>
          <p>
            Transfers to China will be limited to what is necessary to provide the service you have
            requested, e.g. to book your hotel or to arrange your appointment.
          </p>

          <h2>How long we keep information</h2>
          <ul>
            <li>Enquiries that do not go ahead: up to [24 months].</li>
            <li>Client records and payments: up to [6 years] after your service ends.</li>
            <li>
              Health information: only as long as needed to deliver your health service, then
              securely deleted.
            </li>
          </ul>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have the right to access, correct, delete or
            restrict the use of your information, to withdraw consent and to complain to your local
            data protection authority:
          </p>
          <ul>
            <li>UK: Information Commissioner's Office</li>
            <li>Ireland: Data Protection Commission</li>
            <li>Netherlands: Autoriteit Persoonsgegevens</li>
          </ul>
          <p>
            Contact us at [privacy email] to make a request. We reply within one month.
          </p>

          <h2>Cookies</h2>
          <p>
            We use essential cookies to run the site. Any analytics or advertising cookies,
            including Google Analytics, Google Ads and Meta Pixel, are only used if you accept them.
            You can change your mind at any time via{' '}
            <a href="#" onClick={openCookieSettings}>
              Cookie settings
            </a>
            .
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: [privacy email]
          </p>
          <p>We may update this policy from time to time. The latest version is always on this page.</p>
        </div>
      </section>
    </>
  )
}
