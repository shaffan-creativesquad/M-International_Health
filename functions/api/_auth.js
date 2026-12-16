// Shared auth helpers for CF Pages Functions.
// Underscore prefix = not routed, but importable by other functions.

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 days

export async function createToken(secret) {
  const ts = String(Date.now())
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  const buf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(ts))
  const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
  return `${ts}.${hex}`
}

export async function verifyToken(request, secret) {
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
