import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { pushDataLayer } from '../lib/site'

const INTERESTS = [
  ['Medical Second Opinion', 'medical-second-opinion'],
  ['Translation and Interpreting', 'translation-interpreting'],
  ['Cross-Border Coordination', 'cross-border-coordination'],
  ['Complex Case', 'complex-case'],
  ['Not sure yet', 'not-sure'],
]

// Free care coordination consultation form.
// name: unique id prefix and the form_name sent to the dataLayer
// dark: dark card style, interest: preselected option, compact: hides the optional fields
export default function EnquiryForm({
  name,
  title = 'Get your personalised care plan',
  dark = false,
  interest,
  compact = false,
}) {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) return

    const data = Object.fromEntries(new FormData(form))

    pushDataLayer({
      event: 'form_submit_enquiry',
      form_name: name,
      interest: data.interest || '',
      country: data.country || '',
    })

    setSubmitting(true)
    setSubmitError('')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('server error')
      navigate('/thank-you')
    } catch {
      setSubmitError('Something went wrong. Please try again or contact us directly.')
      setSubmitting(false)
    }
  }

  return (
    <div className={dark ? 'form-card dark-form' : 'form-card'}>
      <span className="eyebrow">Free care coordination consultation</span>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '22px' }}>{title}</h2>
      <form className="enquiry" data-form-name={name} onSubmit={onSubmit}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor={`${name}-first`}>First name</label>
            <input id={`${name}-first`} name="first_name" type="text" autoComplete="given-name" required />
          </div>
          <div className="field">
            <label htmlFor={`${name}-last`}>Last name</label>
            <input id={`${name}-last`} name="last_name" type="text" autoComplete="family-name" required />
          </div>
          <div className="field">
            <label htmlFor={`${name}-email`}>Email</label>
            <input id={`${name}-email`} name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor={`${name}-country`}>Country</label>
            <select id={`${name}-country`} name="country" required defaultValue="">
              <option value="">Select</option>
              <option>United Kingdom</option>
              <option>Ireland</option>
              <option>Netherlands</option>
              <option>Other European country</option>
              <option>Other</option>
            </select>
          </div>
          <div className="field full">
            <fieldset>
              <legend>I am interested in</legend>
              <div className="pills">
                {INTERESTS.map(([label, value]) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="interest"
                      value={value}
                      defaultChecked={value === interest}
                      required
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          {!compact && (
            <>
              <div className="field">
                <label htmlFor={`${name}-month`}>Preferred travel month</label>
                <input
                  id={`${name}-month`}
                  name="travel_month"
                  type="text"
                  placeholder="For example, March"
                />
              </div>
              <div className="field">
                <label htmlFor={`${name}-phone`}>Phone or WhatsApp (optional)</label>
                <input id={`${name}-phone`} name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="field full">
                <label htmlFor={`${name}-msg`}>Tell us about your goals (optional)</label>
                <textarea
                  id={`${name}-msg`}
                  name="message"
                  placeholder="Please do not include detailed medical information here. We will ask for what we need, securely, later."
                ></textarea>
              </div>
            </>
          )}
          <div className="full consent">
            <input id={`${name}-consent`} name="consent" type="checkbox" value="yes" required />
            <label htmlFor={`${name}-consent`}>
              I agree that M Global Health, Inc. may contact me about my enquiry and process my details as
              described in the <Link to="/privacy-policy">Privacy Policy</Link>.
            </label>
          </div>
        </div>
        {submitError && (
          <p style={{ color: '#c0392b', marginBottom: '12px', fontSize: '0.9rem' }}>{submitError}</p>
        )}
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Request My Care Plan'}
        </button>
        <p className="form-note">
          Your request goes straight to our concierge team. This is a planning consultation about your
          goals, dates and options — not a medical consultation or diagnosis. We reply within one business
          day.
        </p>
      </form>
    </div>
  )
}
