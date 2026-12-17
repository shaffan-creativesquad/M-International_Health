import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { LogoMark } from '../../components/Icons'
import { adminFetchPost, adminCreatePost, adminUpdatePost, isAdmin } from '../../lib/api'

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function uploadToCloudinary(file) {
  const cloud  = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
  if (!cloud || !preset) {
    throw new Error('Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to your CF Pages env vars.')
  }
  const fd = new FormData()
  fd.append('file', file)
  fd.append('upload_preset', preset)
  const r = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: fd })
  if (!r.ok) throw new Error('Cloudinary upload failed')
  const d = await r.json()
  return d.secure_url
}

const EMPTY = { title: '', slug: '', excerpt: '', content: '', cover_image_url: '', seo_title: '', meta_description: '' }

export default function PostEditor() {
  const navigate = useNavigate()
  const { id }   = useParams()
  const isEdit   = !!id

  const [form,      setForm]      = useState(EMPTY)
  const [preview,   setPreview]   = useState(false)
  const [uploading, setUploading] = useState(false)
  const [saving,    setSaving]    = useState(false)
  const [err,       setErr]       = useState('')
  const [autoSlug,  setAutoSlug]  = useState(true)

  useEffect(() => {
    if (!isAdmin()) { navigate('/admin', { replace: true }); return }
    if (!isEdit) return
    adminFetchPost(id)
      .then(p => {
        setForm({
          title:            p.title            || '',
          slug:             p.slug             || '',
          excerpt:          p.excerpt          || '',
          content:          p.content          || '',
          cover_image_url:  p.cover_image_url  || '',
          seo_title:        p.seo_title        || '',
          meta_description: p.meta_description || '',
        })
        setAutoSlug(false)
      })
      .catch(() => navigate('/admin/dashboard', { replace: true }))
  }, [id, isEdit, navigate])

  const set = useCallback((k, v) => setForm(f => ({ ...f, [k]: v })), [])

  function onTitleChange(e) {
    const title = e.target.value
    setForm(f => ({ ...f, title, slug: autoSlug ? slugify(title) : f.slug }))
  }

  async function onImagePick(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setErr('')
    try {
      set('cover_image_url', await uploadToCloudinary(file))
    } catch (e) {
      setErr(e.message)
    } finally {
      setUploading(false)
    }
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.slug.trim()) { setErr('Title and slug are required.'); return }
    setSaving(true)
    setErr('')
    try {
      isEdit ? await adminUpdatePost(id, form) : await adminCreatePost(form)
      navigate('/admin/dashboard')
    } catch (e) {
      setErr(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="admin-shell">
      <header className="admin-bar">
        <Link to="/admin/dashboard" className="admin-bar-logo">
          <LogoMark />
          M Admin
        </Link>
        <div className="admin-bar-actions">
          <Link
            to="/admin/dashboard"
            className="btn ghost"
            style={{ borderColor: 'rgba(255,255,255,.35)', color: '#fff' }}
          >
            ← Back
          </Link>
        </div>
      </header>

      <main className="admin-body">
        <h1>{isEdit ? 'Edit Post' : 'New Post'}</h1>

        <form onSubmit={handleSave}>
          <div className="editor-layout">

            {/* ── Sidebar ───────────────────────────── */}
            <aside className="editor-sidebar">

              <div className="editor-panel">
                <h3>Post Details</h3>
                <div className="field">
                  <label>Title</label>
                  <input
                    value={form.title}
                    onChange={onTitleChange}
                    required
                    placeholder="Post title"
                  />
                </div>
                <div className="field">
                  <label>Slug (URL)</label>
                  <input
                    value={form.slug}
                    onChange={e => { setAutoSlug(false); set('slug', slugify(e.target.value)) }}
                    required
                    placeholder="post-url-slug"
                  />
                  {form.slug && (
                    <p className="editor-url-hint">
                      URL: <code>/blog/{form.slug}</code>
                    </p>
                  )}
                </div>
                <div className="field">
                  <label>Excerpt</label>
                  <textarea
                    value={form.excerpt}
                    onChange={e => set('excerpt', e.target.value)}
                    placeholder="Short description shown in the blog listing…"
                    rows={3}
                  />
                </div>
              </div>

              <div className="editor-panel">
                <h3>Cover Image</h3>
                {form.cover_image_url && (
                  <img src={form.cover_image_url} alt="Cover preview" className="editor-cover-thumb" />
                )}
                <label className="editor-upload-label">
                  <input type="file" accept="image/*" onChange={onImagePick} disabled={uploading} />
                  {uploading ? '⏳ Uploading…' : form.cover_image_url ? '↺ Change image' : '↑ Upload image'}
                </label>
                <p className="editor-hint">Uploaded to Cloudinary · 16:9 recommended</p>
                {form.cover_image_url && (
                  <div className="field" style={{ marginTop: 12 }}>
                    <label>Or paste URL</label>
                    <input
                      value={form.cover_image_url}
                      onChange={e => set('cover_image_url', e.target.value)}
                      placeholder="https://res.cloudinary.com/…"
                    />
                  </div>
                )}
              </div>

              <div className="editor-panel">
                <h3>SEO</h3>
                <div className="field">
                  <label>SEO Title</label>
                  <input
                    value={form.seo_title}
                    onChange={e => set('seo_title', e.target.value)}
                    placeholder={form.title || 'Custom title for search engines…'}
                    maxLength={60}
                  />
                  <p className="editor-hint">{form.seo_title.length}/60 characters</p>
                </div>
                <div className="field">
                  <label>Meta Description</label>
                  <textarea
                    value={form.meta_description}
                    onChange={e => set('meta_description', e.target.value)}
                    placeholder="Short description for search engines…"
                    rows={3}
                    maxLength={160}
                  />
                  <p className="editor-hint">{form.meta_description.length}/160 characters</p>
                </div>
              </div>

            </aside>

            {/* ── Content editor ────────────────────── */}
            <div className="editor-main">
              <div className="editor-toolbar">
                <span>Content (Markdown)</span>
                <div className="editor-tab-row">
                  <button
                    type="button"
                    className={`editor-tab${!preview ? ' on' : ''}`}
                    onClick={() => setPreview(false)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className={`editor-tab${preview ? ' on' : ''}`}
                    onClick={() => setPreview(true)}
                  >
                    Preview
                  </button>
                </div>
              </div>

              {!preview ? (
                <textarea
                  className="editor-textarea"
                  value={form.content}
                  onChange={e => set('content', e.target.value)}
                  placeholder={'# Your post title\n\nStart writing in Markdown…\n\n## Section heading\n\nParagraph text here.'}
                  spellCheck="true"
                />
              ) : (
                <div className="editor-preview-wrap prose">
                  <ReactMarkdown>{form.content || '*Nothing to preview yet.*'}</ReactMarkdown>
                </div>
              )}

              <div className="editor-actions">
                <button className="btn" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : isEdit ? 'Update Post' : 'Create Post'}
                </button>
                {err && <span className="editor-err">{err}</span>}
              </div>
            </div>

          </div>
        </form>
      </main>
    </div>
  )
}
