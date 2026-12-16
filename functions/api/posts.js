// GET /api/posts — public list of published posts
export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, title, slug, excerpt, cover_image_url, published_at
       FROM posts WHERE published = 1
       ORDER BY published_at DESC`
    ).all()
    return Response.json(results)
  } catch (err) {
    return Response.json({ error: 'Failed to fetch posts' }, { status: 500 })
  }
}
