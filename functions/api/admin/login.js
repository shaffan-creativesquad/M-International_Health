// POST /api/admin/login
import { createToken } from '../_auth.js'

export async function onRequestPost({ request, env }) {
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
