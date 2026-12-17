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
    const { title, slug, excerpt, content, cover_image_url, seo_title, meta_description } = await request.json()
    if (!title?.trim() || !slug?.trim()) {
      return Response.json({ error: 'title and slug are required' }, { status: 400 })
    }

    const current = await env.DB.prepare('SELECT published_at FROM posts WHERE id = ?').bind(params.id).first()
    if (!current) return Response.json({ error: 'Not found' }, { status: 404 })

    const pubAt = current.published_at || new Date().toISOString()
    const now = new Date().toISOString()

    await env.DB.prepare(
      `UPDATE posts SET title=?, slug=?, excerpt=?, content=?, cover_image_url=?, seo_title=?, meta_description=?, published=1, published_at=?, updated_at=? WHERE id=?`
    ).bind(title.trim(), slug.trim(), excerpt || null, content || null, cover_image_url || null, seo_title || null, meta_description || null, pubAt, now, params.id).run()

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
