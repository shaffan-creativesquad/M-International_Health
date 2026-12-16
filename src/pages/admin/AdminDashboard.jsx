import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogoMark } from '../../components/Icons'
import { adminFetchPosts, adminDeletePost, adminLogout, isAdmin } from '../../lib/api'

function fmtDate(s) {
  if (!s) return '—'
  return new Date(s).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAdmin()) { navigate('/admin', { replace: true }); return }
    adminFetchPosts()
      .then(setPosts)
      .catch(() => navigate('/admin', { replace: true }))
      .finally(() => setLoading(false))
  }, [navigate])

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
    try {
      await adminDeletePost(id)
      setPosts(ps => ps.filter(p => p.id !== id))
    } catch (e) {
      alert(e.message)
    }
  }

  function logout() {
    adminLogout()
    navigate('/admin')
  }

  return (
    <div className="admin-shell">
      <header className="admin-bar">
        <span className="admin-bar-logo">
          <LogoMark />
          M Admin
        </span>
        <div className="admin-bar-actions">
          <Link to="/admin/posts/new" className="btn">+ New Post</Link>
          <button className="admin-logout-btn" onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="admin-body">
        <h1>All Posts</h1>

        {loading ? (
          <p style={{ color: 'var(--body)' }}>Loading…</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.length === 0 && (
                  <tr className="admin-empty-row">
                    <td colSpan={4}>No posts yet. Create your first one!</td>
                  </tr>
                )}
                {posts.map(post => (
                  <tr key={post.id}>
                    <td className="admin-col-title">{post.title}</td>
                    <td>
                      <span className={`admin-badge ${post.published ? 'pub' : 'draft'}`}>
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>{fmtDate(post.published_at || post.created_at)}</td>
                    <td>
                      <div className="admin-col-actions">
                        <Link to={`/admin/posts/${post.id}/edit`} className="admin-btn-link">
                          Edit
                        </Link>
                        {!!post.published && (
                          <a
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="admin-btn-link"
                          >
                            View ↗
                          </a>
                        )}
                        <button
                          className="admin-btn-link del"
                          onClick={() => handleDelete(post.id, post.title)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
