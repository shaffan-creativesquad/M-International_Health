const getToken = () => localStorage.getItem('admin_token') || ''

// ── Public ─────────────────────────────────────────────────────────────────

export const fetchPosts = () =>
  fetch('/api/posts').then(r => r.json())

export const fetchPost = slug =>
  fetch(`/api/posts/${slug}`).then(r => {
    if (!r.ok) throw new Error('Not found')
    return r.json()
  })

// ── Admin auth ──────────────────────────────────────────────────────────────

export async function adminLogin(password) {
  const r = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
  if (!r.ok) throw new Error('Invalid password')
  const { token } = await r.json()
  localStorage.setItem('admin_token', token)
}

export function adminLogout() {
  localStorage.removeItem('admin_token')
}

export const isAdmin = () => !!localStorage.getItem('admin_token')

// ── Admin data ──────────────────────────────────────────────────────────────

async function authedFetch(url, opts = {}) {
  const r = await fetch(url, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
      ...opts.headers,
    },
  })
  if (r.status === 401) {
    adminLogout()
    window.location.href = '/admin'
    throw new Error('Unauthorized')
  }
  if (!r.ok) {
    const e = await r.json().catch(() => ({}))
    throw new Error(e.error || 'Request failed')
  }
  return r.json()
}

export const adminFetchPosts  = ()       => authedFetch('/api/admin/posts')
export const adminFetchPost   = id       => authedFetch(`/api/admin/posts/${id}`)
export const adminCreatePost  = data     => authedFetch('/api/admin/posts', { method: 'POST', body: JSON.stringify(data) })
export const adminUpdatePost  = (id, d)  => authedFetch(`/api/admin/posts/${id}`, { method: 'PUT',  body: JSON.stringify(d) })
export const adminDeletePost  = id       => authedFetch(`/api/admin/posts/${id}`, { method: 'DELETE' })
