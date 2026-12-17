// GET /api/admin/posts  — list all posts (admin)
// POST /api/admin/posts — create a post (admin)
import { verifyToken } from '../_auth.js'

export async function onRequestGet({ request, env }) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, title, slug, published, published_at, created_at
       FROM posts ORDER BY created_at DESC`
    ).all()
    return Response.json(results)
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

export async function onRequestPost({ request, env }) {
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
      `INSERT INTO posts (id, title, slug, excerpt, content, cover_image_url, seo_title, meta_description, published, published_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)`
    ).bind(id, title.trim(), slug.trim(), excerpt || null, content || null, cover_image_url || null, seo_title || null, meta_description || null, now, now, now).run()

    const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first()
    return Response.json(post, { status: 201 })
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}
