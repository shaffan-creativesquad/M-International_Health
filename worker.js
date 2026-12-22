import { Resend } from 'resend'

// ─── Auth helpers ────────────────────────────────────────────────────────────

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000

async function createToken(secret) {
  const ts = String(Date.now())
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  const buf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(ts))
  const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
  return `${ts}.${hex}`
}

async function verifyToken(request, secret) {
  const auth = request.headers.get('Authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return false
  const dot = token.indexOf('.')
  if (dot === -1) return false
  const ts = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  if (Date.now() - Number(ts) > TOKEN_TTL_MS) return false
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
  )
  const sigBytes = Uint8Array.from((sig.match(/.{2}/g) || []).map(h => parseInt(h, 16)))
  return crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(ts))
}

// ─── API Handlers ─────────────────────────────────────────────────────────────

async function handleSendEmail(request, env) {
  if (!env.RESEND_API_KEY) {
    return Response.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 })
  }
  let body
  try { body = await request.json() } catch {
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
  ].filter(Boolean)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600;white-space:nowrap">${k}</td><td style="padding:6px 12px">${v}</td></tr>`)
    .join('')

  const resend = new Resend(env.RESEND_API_KEY)
  try {
    await resend.emails.send({
      from: 'M Global Health <onboarding@resend.dev>',
      to: env.ENQUIRY_TO_EMAIL,
      replyTo: email,
      subject: `New enquiry — ${first_name} ${last_name} (${interest})`,
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto">
        <h2 style="margin-bottom:16px">New Enquiry — M Global Health</h2>
        <table style="border-collapse:collapse;width:100%;background:#f9f9f9;border-radius:8px">${rows}</table>
        <p style="margin-top:20px;color:#666;font-size:13px">Submitted via M Global Health website · Reply to this email to respond directly to the enquirer.</p>
      </div>`,
    })
    return Response.json({ success: true })
  } catch (err) {
    console.error('Resend error:', err)
    return Response.json({ error: 'Failed to send email' }, { status: 500 })
  }
}

async function handleGetPosts(env) {
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, title, slug, excerpt, cover_image_url, published_at FROM posts WHERE published = 1 ORDER BY published_at DESC`
    ).all()
    return Response.json(results)
  } catch (err) {
    return Response.json({ error: 'Failed to fetch posts' }, { status: 500 })
  }
}

async function handleGetPost(env, slug) {
  try {
    const post = await env.DB.prepare(
      `SELECT * FROM posts WHERE slug = ? AND published = 1`
    ).bind(slug).first()
    if (!post) return Response.json({ error: 'Not found' }, { status: 404 })
    return Response.json(post)
  } catch (err) {
    return Response.json({ error: 'Failed to fetch post' }, { status: 500 })
  }
}

async function handleAdminLogin(request, env) {
  try {
    const body = await request.json()
    if (!body.password || body.password !== env.ADMIN_PASSWORD) {
      return Response.json({ error: 'Invalid password' }, { status: 401 })
    }
    const token = await createToken(env.ADMIN_SECRET)
    return Response.json({ token })
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 })
  }
}

async function handleAdminGetPosts(request, env) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, title, slug, published, published_at, created_at FROM posts ORDER BY created_at DESC`
    ).all()
    return Response.json(results)
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

async function handleAdminCreatePost(request, env) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { title, slug, excerpt, content, cover_image_url, seo_title, meta_description } = await request.json()
    if (!title?.trim() || !slug?.trim()) {
      return Response.json({ error: 'title and slug are required' }, { status: 400 })
    }
    const id = crypto.randomUUID()
    const now = new Date().toISOString()
    await env.DB.prepare(
      `INSERT INTO posts (id, title, slug, excerpt, content, cover_image_url, seo_title, meta_description, published, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`
    ).bind(id, title.trim(), slug.trim(), excerpt || null, content || null, cover_image_url || null, seo_title || null, meta_description || null, now, now, now).run()
    const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first()
    return Response.json(post, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

async function handleAdminGetPost(request, env, id) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first()
  if (!post) return Response.json({ error: 'Not found' }, { status: 404 })
  return Response.json(post)
}

async function handleAdminUpdatePost(request, env, id) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { title, slug, excerpt, content, cover_image_url, seo_title, meta_description } = await request.json()
    if (!title?.trim() || !slug?.trim()) {
      return Response.json({ error: 'title and slug are required' }, { status: 400 })
    }
    const current = await env.DB.prepare('SELECT published_at FROM posts WHERE id = ?').bind(id).first()
    if (!current) return Response.json({ error: 'Not found' }, { status: 404 })
    const pubAt = current.published_at || new Date().toISOString()
    const now = new Date().toISOString()
    await env.DB.prepare(
      `UPDATE posts SET title=?, slug=?, excerpt=?, content=?, cover_image_url=?, seo_title=?, meta_description=?, published=1, published_at=?, updated_at=? WHERE id=?`
    ).bind(title.trim(), slug.trim(), excerpt || null, content || null, cover_image_url || null, seo_title || null, meta_description || null, pubAt, now, id).run()
    const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first()
    return Response.json(post)
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

async function handleAdminDeletePost(request, env, id) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const existing = await env.DB.prepare('SELECT id FROM posts WHERE id = ?').bind(id).first()
  if (!existing) return Response.json({ error: 'Not found' }, { status: 404 })
  await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(id).run()
  return Response.json({ success: true })
}

// ─── Main Router ──────────────────────────────────────────────────────────────

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const path = url.pathname
    const method = request.method

    if (path === '/api/send-email' && method === 'POST') return handleSendEmail(request, env)
    if (path === '/api/posts' && method === 'GET') return handleGetPosts(env)
    if (path === '/api/admin/login' && method === 'POST') return handleAdminLogin(request, env)
    if (path === '/api/admin/posts' && method === 'GET') return handleAdminGetPosts(request, env)
    if (path === '/api/admin/posts' && method === 'POST') return handleAdminCreatePost(request, env)

    const postSlug = path.match(/^\/api\/posts\/([^/]+)$/)
    if (postSlug && method === 'GET') return handleGetPost(env, postSlug[1])

    const adminPost = path.match(/^\/api\/admin\/posts\/([^/]+)$/)
    if (adminPost) {
      const id = adminPost[1]
      if (method === 'GET') return handleAdminGetPost(request, env, id)
      if (method === 'PUT') return handleAdminUpdatePost(request, env, id)
      if (method === 'DELETE') return handleAdminDeletePost(request, env, id)
    }

    return env.ASSETS.fetch(request)
  },
}
