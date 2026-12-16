// GET    /api/admin/posts/:id  — get single post
// PUT    /api/admin/posts/:id  — update post
// DELETE /api/admin/posts/:id  — delete post
import { verifyToken } from '../../_auth.js'

export async function onRequestGet({ request, env, params }) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(params.id).first()
  if (!post) return Response.json({ error: 'Not found' }, { status: 404 })
  return Response.json(post)
}

export async function onRequestPut({ request, env, params }) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { title, slug, excerpt, content, cover_image_url, published } = await request.json()
    if (!title?.trim() || !slug?.trim()) {
      return Response.json({ error: 'title and slug are required' }, { status: 400 })
    }

    const current = await env.DB.prepare('SELECT published, published_at FROM posts WHERE id = ?').bind(params.id).first()
    if (!current) return Response.json({ error: 'Not found' }, { status: 404 })

    const pub = published ? 1 : 0
    // Set published_at only on first publish
    const pubAt = published && !current.published ? new Date().toISOString() : current.published_at
    const now = new Date().toISOString()

    await env.DB.prepare(
      `UPDATE posts SET title=?, slug=?, excerpt=?, content=?, cover_image_url=?, published=?, published_at=?, updated_at=? WHERE id=?`
    ).bind(title.trim(), slug.trim(), excerpt || null, content || null, cover_image_url || null, pub, pubAt, now, params.id).run()

    const post = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(params.id).first()
    return Response.json(post)
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 })
  }
}

export async function onRequestDelete({ request, env, params }) {
  if (!(await verifyToken(request, env.ADMIN_SECRET))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const existing = await env.DB.prepare('SELECT id FROM posts WHERE id = ?').bind(params.id).first()
  if (!existing) return Response.json({ error: 'Not found' }, { status: 404 })
  await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(params.id).run()
  return Response.json({ success: true })
}
