import Seo from '../components/Seo'
import { Crumbs } from '../components/Blocks'

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Use | M Global Health, Inc."
        description="Terms for using the M Global Health, Inc. website and services."
        path="/terms"
      />

      <section className="section">
        <div className="container legal">
          <Crumbs items={[['Terms', null]]} />
          <h1 style={{ fontSize: '2.6rem', marginBottom: '24px' }}>Terms of Use</h1>
          <p>
            <b>Last updated:</b> [publish date]
          </p>

          <h2>Our service</h2>
          <p>
            M Global Health, Inc. is your private concierge in China, covering Business, Lifestyle
            and Health. We coordinate business visits, private travel, hotels, transport and health
            services, including the Shenzhen Premium Health Journey.
          </p>
          <p>
            We don't provide any medical treatment, diagnosis or medical advice. All medical services
            are provided by independent, licensed healthcare providers who are responsible for their
            own care. The hospital and the specialist will decide whether to take a case, and we
            can't guarantee any medical outcome.
          </p>

          <h2>Third-party providers</h2>
          <p>
            Hotels, transport, guides, business hosts and healthcare providers are all independent
            third parties. Their own terms of service will apply to their services. We select our
            partners very carefully, but we are not in any way liable for their actions or omissions
            except where the law would make us liable.
          </p>

          <h2>Quotes and payments</h2>
          <p>
            You receive a written service plan and estimated costs before you book. Quotes are valid
            for [14] days. Your booking is confirmed once you accept the plan in writing and pay a
            [30]% deposit. The balance is due [30] days before arrival. Prices are in the currency
            shown on your quote.
          </p>
          <p>
            Our service fees are separate from medical costs, which are paid directly to the
            provider.
          </p>
          <p>
            Shenzhen Premium Health Journey: [$2,999, currency to confirm] per person. It includes
            what is listed on the journey page. It excludes flights, visas, travel insurance and any
            further medical tests or treatment.
          </p>

          <h2>Changes and cancellations</h2>
          <p>Cancellations must be made in writing.</p>
          <ul>
            <li>More than [60] days before arrival: deposit kept.</li>
            <li>[30 to 60] days: [50]% of the total.</li>
            <li>Under [30] days: [100]% of the total.</li>
          </ul>
          <p>Non-refundable third-party costs are charged at cost.</p>
          <p>
            If we change or cancel your booking, we will offer an alternative or a refund of what
            you paid us. If a Shenzhen group does not reach 4 guests [30] days before departure, we
            will offer another date or a full refund.
          </p>
          <p>We recommend travel insurance that covers cancellation and medical care.</p>

          <h2>Website information</h2>
          <p>
            Information on this website is general and is not medical advice. Always consult a
            qualified healthcare professional about your own situation.
          </p>
          <p>
            Content, logos and images on this site belong to M Global Health, Inc. and may not be
            copied without permission.
          </p>

          <h2>Liability</h2>
          <p>
            We do not limit our liability in respect of death or personal injury arising out of our
            negligence, fraud or where the law would otherwise preclude such a limitation.
          </p>
          <p>
            Our liability in all other circumstances is limited to the service fees you have paid
            us. We will not be liable for any third-party services or for any events beyond our
            reasonable control.
          </p>
          <p>Nothing in these terms shall in any way affect your statutory rights as a consumer.</p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of [state or country to confirm]. If you live in
            the UK or EU, you keep the protection of your local consumer laws.
          </p>

          <h2>Contact</h2>
          <p>[contact email]</p>
        </div>
      </section>
    </>
  )
}
