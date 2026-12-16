import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogoMark } from '../../components/Icons'
import { adminLogin, isAdmin } from '../../lib/api'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAdmin()) navigate('/admin/dashboard', { replace: true })
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      await adminLogin(password)
      navigate('/admin/dashboard')
    } catch {
      setErr('Incorrect password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-box">
        <LogoMark />
        <h1>Admin Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="pwd">Password</label>
            <input
              id="pwd"
              type="password"
              required
              autoFocus
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          {err && <p className="admin-err">{err}</p>}
          <button className="btn" type="submit" disabled={loading} style={{ width: '100%', marginTop: 18 }}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
