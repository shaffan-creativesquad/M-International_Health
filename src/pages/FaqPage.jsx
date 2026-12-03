import Seo from '../components/Seo'
import { Crumbs, Cta, Faq } from '../components/Blocks'

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What does M do?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'M Global Health is your private concierge in China, covering Business, Lifestyle and Health. We arrange curated business visits, private travel, hotels and transport, and coordinate health services, with a dedicated bilingual coordinator from arrival to departure.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the free consultation?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "It's a planning call about your goals, dates and options. It isn't a medical consultation or diagnosis. It helps us understand what you need and recommend the right next step.",
        },
      },
      {
        '@type': 'Question',
        name: 'Which countries do you serve?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "We cater to international visitors from all over the world, whether you're in China for business, for leisure or for care. We'll also provide you with a written second opinion from back home if required.",
        },
      },
      {
        '@type': 'Question',
        name: 'Can I get a second opinion without travelling?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Yes. Our online medical second opinion is a written, records-based review by a specialist in China. There's no travel and no video visit, and you can share the written opinion with your own doctor.",
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need a visa to visit China?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Entry rules differ by nationality and by the purpose of your visit, and they are subject to change. Always check the latest requirements with the Chinese Embassy in your country prior to travelling.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will someone speak English with me?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. A dedicated bilingual coordinator supports you throughout your trip, and professional medical interpreting can be arranged for any appointments where it\'s needed.',
        },
      },
      {
        '@type': 'Question',
        name: 'How is pricing confirmed?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You receive a clear service plan and estimated costs in writing before you travel. For health services, the hospital confirms the final treatment cost.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does M provide medical treatment?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. M coordinates medical care in China for foreigners, including records, appointments, translation and travel. Licensed healthcare professionals and medical institutions make all medical decisions and provide all treatment.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do my medical records need translating?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Not always. We review your records first to see what needs translating, then send a separate quote for our medical record translation services, so you can decide before any translation begins.',
        },
      },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      <Seo
        title="FAQ | M Global Health, Inc. | Your Private Concierge in China"
        description="Answers to common questions about M's Business, Lifestyle and Health services in China: concierge, business visits, lifestyle experiences, medical coordination, visas, language support and pricing."
        path="/faq"
        schema={SCHEMA}
      />

      <section className="page-hero lattice">
        <div className="container">
          <Crumbs items={[['FAQ', null]]} />
          <span className="eyebrow">FAQ</span>
          <h1>
            Questions, <em>answered.</em>
          </h1>
          <p className="lead">
            Everything you need to know about planning business, lifestyle and health trips to China
            with M. Can't find your answer? Ask us in a free consultation.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="container" style={{ maxWidth: '900px' }}>

          <div className="faq-group" style={{ marginTop: '0' }}>
            <h2>General</h2>
            <Faq
              items={[
                [
                  'What does M do?',
                  'M Global Health is your private concierge in China, covering Business, Lifestyle and Health. We arrange curated business visits, private travel, hotels and transport, and coordinate health services, with a dedicated bilingual coordinator from arrival to departure.',
                ],
                [
                  'Can I combine business, lifestyle and health in one trip?',
                  "Yes, you can book one pillar in isolation or combine them, e.g. business visits with a few days of city exploration and an executive health check. We'll put together one plan around your dates.",
                ],
                [
                  'What is the free consultation?',
                  "It's a planning call about your goals, dates and options. It isn't a medical consultation or diagnosis. It helps us understand what you need and recommend the right next step.",
                ],
                [
                  'Which countries do you serve?',
                  "We cater to international visitors from all over the world, whether you're in China for business, for leisure or for care. We'll also provide you with a written second opinion from back home if required.",
                ],
              ]}
            />
          </div>

          <div className="faq-group">
            <h2>Business</h2>
            <Faq
              items={[
                [
                  'What business services does M arrange?',
                  'We arrange curated business visits, industry connections and executive experiences in China, all planned around your objectives. Your bilingual co-ordinator will deal with the scheduling, transport and communication so that you can focus your time on the actual meetings.',
                ],
                [
                  'Can you support me in business meetings?',
                  'Yes. Your dedicated bilingual coordinator can support you in meetings and on the move, and private transport is arranged between every visit.',
                ],
              ]}
            />
          </div>

          <div className="faq-group">
            <h2>Lifestyle</h2>
            <Faq
              items={[
                [
                  'What does your concierge service include?',
                  'Depending on your plan, it can include private airport pickup, five-star hotels, private local transport, local experiences and a dedicated bilingual coordinator. All of it is arranged via trusted partners so your days run very smoothly.',
                ],
                [
                  'Can you arrange travel and local experiences between meetings or appointments?',
                  'Yes. Private travel and local experiences are part of our Lifestyle pillar, so we can plan your free time around your meetings and appointments.',
                ],
              ]}
            />
          </div>

          <div className="faq-group">
            <h2>Planning your trip</h2>
            <Faq
              items={[
                [
                  'Do I need a visa to visit China?',
                  'Entry rules differ by nationality and by the purpose of your visit, and they are subject to change. Always check the latest requirements with the Chinese Embassy in your country prior to travelling.',
                ],
                [
                  'Will someone speak English with me?',
                  "Yes. A dedicated bilingual coordinator supports you throughout your trip, and professional medical interpreting can be arranged for any appointments where it's needed.",
                ],
                [
                  'Can a family member or colleague travel with me?',
                  "Yes. Our concierge can look after your companion's stay as well as yours, including accommodation and transfers.",
                ],
              ]}
            />
          </div>

          <div className="faq-group">
            <h2>Quotes and pricing</h2>
            <Faq
              items={[
                [
                  'How is pricing confirmed?',
                  'You receive a clear service plan and estimated costs in writing before you travel. For health services, the hospital confirms the final treatment cost.',
                ],
                [
                  'Are travel and hotel costs included?',
                  'Travel, accommodation and local transport are arranged through trusted partners and shown in your estimated costs. Hospital, treatment and travel costs are paid directly to the providers, separately from our service fees.',
                ],
              ]}
            />
          </div>

          <div className="faq-group">
            <h2>Health, aftercare and records</h2>
            <Faq
              items={[
                [
                  'Does M provide medical treatment?',
                  'No. M coordinates medical care in China for foreigners, including records, appointments, translation and travel. Licensed healthcare professionals and medical institutions make all medical decisions and provide all treatment.',
                ],
                [
                  'Can I get a second opinion without travelling?',
                  "Yes. Our online medical second opinion is a written, records-based review by a specialist in China. There's no travel and no video visit, and you can share the written opinion with your own doctor.",
                ],
                [
                  'What happens after I return home?',
                  "We help you collect your reports and stay in touch with your provider, so your care continues smoothly once you're home.",
                ],
                [
                  'How do I share my medical records safely?',
                  "Please don't send records through our enquiry form. Once we've agreed a service, we'll tell you exactly how to send them securely.",
                ],
                [
                  'Do my medical records need translating?',
                  'Not always. We review your records first to see what needs translating, then send a separate quote for our medical record translation services, so you can decide before any translation begins.',
                ],
              ]}
            />
          </div>

        </div>
      </section>

      <Cta
        title="Still have a question?"
        text="Ask the M team about business, lifestyle or health in China. We reply within one business day."
      />
    </>
  )
}
