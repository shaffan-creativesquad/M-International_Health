import { Resend } from 'resend'

const TO = '272963181@qq.com'

export async function onRequestPost(context) {
  const { env, request } = context

  if (!env.RESEND_API_KEY) {
    return Response.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 })
  }

  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { first_name, last_name, email, country, interest, travel_month, phone, message } = body

  if (!first_name || !last_name || !email || !country || !interest) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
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

  const resend = new Resend(env.RESEND_API_KEY)

  try {
    await resend.emails.send({
      from: 'M Global Health <onboarding@resend.dev>',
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
            Submitted via M Global Health website · Reply to this email to respond directly to the enquirer.
          </p>
        </div>
      `,
    })

    return Response.json({ success: true })
  } catch (err) {
    console.error('Resend error:', err)
    return Response.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
