import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { fetchPosts } from '../lib/api'

function clImg(url, w = 800, h = 450) {
  if (!url) return null
  return url.replace('/upload/', `/upload/w_${w},h_${h},c_fill,q_auto,f_auto/`)
}

function fmtDate(s) {
  if (!s) return ''
  return new Date(s).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const [featured, ...rest] = posts

  return (
    <>
      <Seo
        title="Blog | M Global Health, Inc."
        description="Insights, guides and updates from the M Global Health team on healthcare in China, medical travel and concierge services."
        path="/blog"
      />

      <header className="blog-header">
        <div className="container">
          <span className="eyebrow">Blog</span>
          <h1>Insights &amp; <em>updates</em></h1>
          <p className="blog-header-lead">
            Healthcare in China, medical travel and concierge living — from the M team.
          </p>
        </div>
      </header>

      <section className="section bg-sand">
        <div className="container">
          {loading && <p style={{ color: 'var(--body)' }}>Loading posts…</p>}

          {!loading && posts.length === 0 && (
            <p className="blog-empty">No posts published yet — check back soon.</p>
          )}

          {/* Featured first post */}
          {featured && (
            <article className="blog-featured">
              <Link to={`/blog/${featured.slug}`} className="blog-featured-img-wrap">
                {featured.cover_image_url ? (
                  <img
                    src={clImg(featured.cover_image_url, 900, 500)}
                    alt={featured.title}
                    className="blog-featured-img"
                    loading="lazy"
                  />
                ) : (
                  <div className="blog-card-no-img"><span>M</span></div>
                )}
              </Link>
              <div className="blog-featured-body">
                <span className="eyebrow">{fmtDate(featured.published_at)}</span>
                <h2 className="blog-featured-title">
                  <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>
                {featured.excerpt && <p className="blog-featured-excerpt">{featured.excerpt}</p>}
                <Link to={`/blog/${featured.slug}`} className="btn" style={{ marginTop: 'auto' }}>
                  Read article
                </Link>
              </div>
            </article>
          )}

          {/* Rest of posts */}
          {rest.length > 0 && (
            <div className="blog-grid" style={{ marginTop: 40 }}>
              {rest.map(post => (
                <article key={post.id} className="blog-card">
                  <Link to={`/blog/${post.slug}`} className="blog-card-img-wrap">
                    {post.cover_image_url ? (
                      <img
                        src={clImg(post.cover_image_url)}
                        alt={post.title}
                        className="blog-card-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="blog-card-no-img"><span>M</span></div>
                    )}
                  </Link>
                  <div className="blog-card-body">
                    <span className="eyebrow">{fmtDate(post.published_at)}</span>
                    <h2 className="blog-card-title">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}
                    <Link to={`/blog/${post.slug}`} className="link-arrow" style={{ marginTop: 'auto', paddingTop: 8 }}>
                      Read more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
