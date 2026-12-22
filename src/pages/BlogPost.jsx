import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import Seo from '../components/Seo'
import { Cta, Faq } from '../components/Blocks'
import { fetchPost } from '../lib/api'

function clImg(url, w = 900, h = 500) {
  if (!url) return null
  return url.replace('/upload/', `/upload/w_${w},h_${h},c_fill,q_auto,f_auto/`)
}

function fmtDate(s) {
  if (!s) return ''
  return new Date(s).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

// Extract author from <!-- author: Name --> comment and return clean content
function extractAuthor(raw) {
  if (!raw) return { author: null, content: raw }
  const m = raw.match(/^<!--\s*author:\s*(.+?)\s*-->\n*/i)
  return m ? { author: m[1], content: raw.slice(m[0].length) } : { author: null, content: raw }
}

// Splits markdown into plain sections and FAQ accordion sections.
// FAQ section: ## FAQ heading, each Q is ### heading, answer is following paragraphs.
function splitForFaq(content) {
  if (!content) return []
  const lines = content.split('\n')
  const parts = []
  let mdLines = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (/^##(?!#)\s+(faq|frequently asked questions)/i.test(line)) {
      if (mdLines.length) {
        parts.push({ type: 'md', text: mdLines.join('\n') })
        mdLines = []
      }
      i++
      const items = []

      while (i < lines.length) {
        if (/^##(?!#)/.test(lines[i])) break

        if (/^###\s/.test(lines[i])) {
          const q = lines[i].replace(/^#+\s*/, '').trim()
          i++
          const aLines = []
          while (i < lines.length && !/^##/.test(lines[i])) {
            aLines.push(lines[i])
            i++
          }
          const a = aLines.join('\n').trim()
          if (q && a) items.push([q, a])
          continue
        }
        i++
      }

      if (items.length) parts.push({ type: 'faq', items })
      continue
    }

    mdLines.push(line)
    i++
  }

  if (mdLines.length) parts.push({ type: 'md', text: mdLines.join('\n') })
  return parts
}

function PostContent({ content }) {
  const parts = splitForFaq(content)
  return (
    <>
      {parts.map((part, i) =>
        part.type === 'faq'
          ? (
            <div key={i} className="post-faq">
              <h2>Frequently Asked Questions</h2>
              <Faq items={part.items} />
            </div>
          )
          : <ReactMarkdown key={i}>{part.text}</ReactMarkdown>
      )}
    </>
  )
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
        <div className="container">
          <div className="blog-post-wrap">

            {/* Meta row */}
            <div className="blog-post-meta">
              <Link to="/blog" className="blog-back-link">← Blog</Link>
              <span className="blog-post-date">{fmtDate(post.published_at)}</span>
            </div>

            {/* Title */}
            <h1 className="blog-post-title">{post.title}</h1>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="blog-post-excerpt">{post.excerpt}</p>
            )}

            {/* Cover image — contained, not a banner */}
            {post.cover_image_url && (
              <div className="blog-post-img-wrap">
                <img
                  src={clImg(post.cover_image_url)}
                  alt={post.title}
                  className="blog-post-img"
                />
              </div>
            )}

            {/* Body */}
            {(() => {
              const { author, content } = extractAuthor(post.content)
              return (
                <>
                  {author && <p className="blog-post-author">By {author}</p>}
                  <div className="prose">
                    <PostContent content={content} />
                  </div>
                </>
              )
            })()}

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
