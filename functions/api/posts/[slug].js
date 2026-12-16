// GET /api/posts/:slug — public single published post
export async function onRequestGet({ env, params }) {
  try {
    const post = await env.DB.prepare(
      `SELECT * FROM posts WHERE slug = ? AND published = 1`
    ).bind(params.slug).first()

    if (!post) return Response.json({ error: 'Not found' }, { status: 404 })
    return Response.json(post)
  } catch (err) {
    return Response.json({ error: 'Failed to fetch post' }, { status: 500 })
  }
}
