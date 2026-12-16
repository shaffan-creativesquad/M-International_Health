import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

// FROM address must be a verified domain in your Resend account.
// Set RESEND_FROM in Vercel env vars, e.g. noreply@minternationalhealthinc.com
const FROM = process.env.RESEND_FROM || 'M Global Health <onboarding@resend.dev>'
const TO = '272963181@qq.com'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { first_name, last_name, email, country, interest, travel_month, phone, message } =
    req.body ?? {}

  if (!first_name || !last_name || !email || !country || !interest) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const rows = [
    ['Name', `${first_name} ${last_name}`],
    ['Email', email],
    ['Country', country],
    ['Interest', interest],
    travel_month && ['Travel Month', travel_month],
    phone && ['Phone / WhatsApp', phone],
    message && ['Message', message],
  ]
    .filter(Boolean)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600;white-space:nowrap">${k}</td><td style="padding:6px 12px">${v}</td></tr>`)
    .join('')

  try {
    await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `New enquiry — ${first_name} ${last_name} (${interest})`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <h2 style="margin-bottom:16px">New Enquiry — M Global Health</h2>
          <table style="border-collapse:collapse;width:100%;background:#f9f9f9;border-radius:8px">
            ${rows}
          </table>
          <p style="margin-top:20px;color:#666;font-size:13px">
            Submitted via minternationalhealthinc.com · Reply to this email to respond directly to the enquirer.
          </p>
        </div>
      `,
    })

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('Resend error:', err)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
