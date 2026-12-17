import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import Seo from '../components/Seo'
import { Cta } from '../components/Blocks'
import { fetchPost } from '../lib/api'

function clImg(url, w = 1200, h = 630) {
  if (!url) return null
  return url.replace('/upload/', `/upload/w_${w},h_${h},c_fill,q_auto,f_auto/`)
}

function fmtDate(s) {
  if (!s) return ''
  return new Date(s).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    setLoading(true)
    setNotFound(false)
    fetchPost(slug)
      .then(setPost)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="container section">
        <p style={{ color: 'var(--body)' }}>Loading…</p>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="container section center">
        <h1>Post not found</h1>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link to="/blog" className="btn">← Back to Blog</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Seo
        title={`${post.seo_title || post.title} | M Global Health`}
        description={post.meta_description || post.excerpt || ''}
        path={`/blog/${post.slug}`}
      />

      <article>
        {post.cover_image_url && (
          <div className="blog-post-hero">
            <img src={clImg(post.cover_image_url)} alt={post.title} className="blog-post-cover" />
          </div>
        )}

        <div className="container">
          <div className="blog-post-wrap">
            <div className="blog-post-meta">
              <Link to="/blog" className="crumbs" style={{ textDecoration: 'none' }}>
                ← Blog
              </Link>
              <span className="eyebrow" style={{ margin: 0 }}>{fmtDate(post.published_at)}</span>
            </div>

            <h1 className="blog-post-title">{post.title}</h1>

            {post.excerpt && (
              <p className="blog-post-excerpt">{post.excerpt}</p>
            )}

            <div className="prose">
              <ReactMarkdown>{post.content || ''}</ReactMarkdown>
            </div>
          </div>
        </div>
      </article>

      <Cta
        title="Ready to plan your time in China?"
        text="Business, lifestyle or health: book a free consultation and the M team will take it from there."
      />
    </>
  )
}
