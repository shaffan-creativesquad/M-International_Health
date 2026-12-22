import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { LogoMark } from '../../components/Icons'
import { adminFetchPost, adminCreatePost, adminUpdatePost, isAdmin } from '../../lib/api'

// ── Helpers ──────────────────────────────────────────────────────────────────

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

async function uploadToCloudinary(file) {
  const cloud  = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
  if (!cloud || !preset) throw new Error('Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to your CF Pages env vars.')
  const fd = new FormData()
  fd.append('file', file)
  fd.append('upload_preset', preset)
  const r = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: fd })
  if (!r.ok) throw new Error('Cloudinary upload failed')
  return (await r.json()).secure_url
}

// Compile editor blocks + author → markdown string saved to DB
function blocksToMarkdown(blocks, author) {
  const parts = []
  if (author?.trim()) parts.push(`<!-- author: ${author.trim()} -->`)

  let inFaq = false
  for (const b of blocks) {
    if (b.type === 'section') {
      inFaq = false
      const heading = b.heading?.trim()
      const content = b.content?.trim()
      if (!heading && !content) continue
      const chunk = []
      if (heading) chunk.push(`## ${heading}`)
      if (content) chunk.push(content)
      parts.push(chunk.join('\n\n'))
    } else if (b.type === 'faq') {
      const q = b.question?.trim()
      const a = b.answer?.trim()
      if (!q) continue
      if (!inFaq) { parts.push('## FAQ'); inFaq = true }
      parts.push(`### ${q}\n\n${a || ''}`)
    }
  }
  return parts.join('\n\n')
}

// Parse saved markdown → editor blocks + author
function markdownToBlocks(markdown) {
  if (!markdown) return { author: '', blocks: [] }

  let text = markdown
  let author = ''

  const authorMatch = text.match(/^<!--\s*author:\s*(.+?)\s*-->\n*/i)
  if (authorMatch) { author = authorMatch[1]; text = text.slice(authorMatch[0].length) }

  const blocks = []
  const lines = text.split('\n')
  let i = 0
  let inFaq = false

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }

    if (/^##(?!#)\s+(faq|frequently asked questions)/i.test(line)) {
      inFaq = true; i++; continue
    }

    if (inFaq && /^###\s/.test(line)) {
      const question = line.replace(/^#+\s*/, '').trim()
      i++
      const aLines = []
      while (i < lines.length && !/^##/.test(lines[i])) { aLines.push(lines[i]); i++ }
      blocks.push({ type: 'faq', question, answer: aLines.join('\n').trim() })
      continue
    }

    if (/^##(?!#)\s/.test(line)) {
      inFaq = false
      const heading = line.replace(/^#+\s*/, '').trim()
      i++
      const contentLines = []
      while (i < lines.length && !/^##(?!#)/.test(lines[i])) { contentLines.push(lines[i]); i++ }
      blocks.push({ type: 'section', heading, content: contentLines.join('\n').trimEnd() })
      continue
    }

    inFaq = false
    const contentLines = []
    while (i < lines.length && !/^##/.test(lines[i])) { contentLines.push(lines[i]); i++ }
    const content = contentLines.join('\n').trimEnd()
    if (content.trim()) blocks.push({ type: 'section', heading: '', content })
  }

  return { author, blocks }
}

// Detect links in pasted/typed content:
// - markdown links [text](url) — internal (/path) and external (https://)
// - bare relative paths /page-slug after whitespace or line start
// - bare https:// URLs
function detectLinks(text) {
  const internal = new Set()
  const external = new Set()

  // Markdown-style links: [text](url)
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    const url = m[2].trim()
    if (url.startsWith('/')) internal.add(url)
    else if (/^https?:\/\//i.test(url)) external.add(url)
  }

  // Bare relative paths — after space, newline, punctuation or line start
  for (const m of text.matchAll(/(?:^|[\s"'(,;:>])(\/[a-z][a-z0-9\-/_#?]*)/gim)) {
    internal.add(m[1])
  }

  // Bare https:// URLs
  for (const m of text.matchAll(/(?:^|[\s"'(,;])(https?:\/\/[^\s)"'>,]+)/gim)) {
    external.add(m[1])
  }

  return { internal: [...internal], external: [...external] }
}

// ── Toolbar helpers ───────────────────────────────────────────────────────────

function wrapSelection(el, before, after = '') {
  const { selectionStart: s, selectionEnd: e, value } = el
  const newVal = value.slice(0, s) + before + value.slice(s, e) + after + value.slice(e)
  return { newVal, selStart: s + before.length, selEnd: e + before.length }
}

function prefixCurrentLine(el, prefix) {
  const { selectionStart: s, value } = el
  const lineStart = value.lastIndexOf('\n', s - 1) + 1
  const hasPrefix = value.slice(lineStart).startsWith(prefix)
  if (hasPrefix) {
    const newVal = value.slice(0, lineStart) + value.slice(lineStart + prefix.length)
    return { newVal, cur: Math.max(lineStart, s - prefix.length) }
  }
  return { newVal: value.slice(0, lineStart) + prefix + value.slice(lineStart), cur: s + prefix.length }
}

// ── Section block ─────────────────────────────────────────────────────────────

function SectionBlock({ block, onChange, onDelete }) {
  const taRef = useRef(null)
  const { internal, external } = detectLinks(block.content || '')

  function applyWrap(before, after = '') {
    const el = taRef.current; if (!el) return
    const { newVal, selStart, selEnd } = wrapSelection(el, before, after)
    onChange({ ...block, content: newVal })
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(selStart, selEnd) })
  }

  function applyPrefix(prefix) {
    const el = taRef.current; if (!el) return
    const { newVal, cur } = prefixCurrentLine(el, prefix)
    onChange({ ...block, content: newVal })
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(cur, cur) })
  }

  function insertLink() {
    const el = taRef.current; if (!el) return
    const { selectionStart: s, selectionEnd: e, value } = el
    const url = window.prompt('URL (e.g. /blog/post-slug or https://…):')
    if (!url) return
    const selected = value.slice(s, e) || 'link text'
    const insert = `[${selected}](${url})`
    const newVal = value.slice(0, s) + insert + value.slice(e)
    onChange({ ...block, content: newVal })
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s, s + insert.length) })
  }

  return (
    <div className="block-item">
      <div className="block-header">
        <span className="block-label">Section</span>
        <button type="button" className="block-delete" onClick={onDelete}>✕</button>
      </div>

      <input
        className="block-heading-input"
        value={block.heading}
        onChange={e => onChange({ ...block, heading: e.target.value })}
        placeholder="Section heading (optional)"
      />

      <div className="block-toolbar">
        <button type="button" className="toolbar-btn" style={{ fontWeight: 900 }} onClick={() => applyWrap('**', '**')} title="Bold">B</button>
        <button type="button" className="toolbar-btn" onClick={() => applyPrefix('- ')} title="List item (hyphen)">— List</button>
        <button type="button" className="toolbar-btn toolbar-btn-mono" onClick={() => applyPrefix('## ')} title="Subheading">## Sub</button>
        <button type="button" className="toolbar-btn" onClick={insertLink} title="Insert link">⌁ Link</button>
      </div>

      <textarea
        ref={taRef}
        className="block-textarea"
        value={block.content}
        onChange={e => onChange({ ...block, content: e.target.value })}
        placeholder={'Write paragraph content here…\n\n## Subheading\n\n- List item one\n- List item two\n\n[Link text](/page-slug)'}
        rows={9}
      />

      {(internal.length > 0 || external.length > 0) && (
        <div className="block-links">
          {internal.length > 0 && (
            <>
              <span>Internal:</span>
              {internal.map(l => <code key={l}>{l}</code>)}
            </>
          )}
          {external.length > 0 && (
            <>
              <span style={{ marginLeft: internal.length ? 8 : 0 }}>External:</span>
              {external.map(l => <code key={l} style={{ background: '#e8f5e9', color: '#2e7d32' }}>{l}</code>)}
            </>
          )}
        </div>
      )}
    </div>
  )
}

// ── FAQ block ─────────────────────────────────────────────────────────────────

function FaqBlock({ block, onChange, onDelete }) {
  return (
    <div className="block-item block-item-faq">
      <div className="block-header">
        <span className="block-label">FAQ</span>
        <button type="button" className="block-delete" onClick={onDelete}>✕</button>
      </div>
      <input
        className="block-heading-input"
        value={block.question}
        onChange={e => onChange({ ...block, question: e.target.value })}
        placeholder="Question"
      />
      <textarea
        className="block-textarea block-textarea-sm"
        value={block.answer}
        onChange={e => onChange({ ...block, answer: e.target.value })}
        placeholder="Answer…"
        rows={4}
      />
    </div>
  )
}

// ── Main editor ───────────────────────────────────────────────────────────────

const EMPTY_META = { title: '', slug: '', excerpt: '', cover_image_url: '', author: '', seo_title: '', meta_description: '' }

export default function PostEditor() {
  const navigate  = useNavigate()
  const { id }    = useParams()
  const isEdit    = !!id

  const [meta,      setMeta]      = useState(EMPTY_META)
  const [blocks,    setBlocks]    = useState([])
  const [uploading, setUploading] = useState(false)
  const [saving,    setSaving]    = useState(false)
  const [err,       setErr]       = useState('')
  const [autoSlug,  setAutoSlug]  = useState(true)

  useEffect(() => {
    if (!isAdmin()) { navigate('/admin', { replace: true }); return }
    if (!isEdit) return
    adminFetchPost(id)
      .then(p => {
        const { author, blocks: parsed } = markdownToBlocks(p.content)
        setMeta({
          title:            p.title            || '',
          slug:             p.slug             || '',
          excerpt:          p.excerpt          || '',
          cover_image_url:  p.cover_image_url  || '',
          author,
          seo_title:        p.seo_title        || '',
          meta_description: p.meta_description || '',
        })
        setBlocks(parsed)
        setAutoSlug(false)
      })
      .catch(() => navigate('/admin/dashboard', { replace: true }))
  }, [id, isEdit, navigate])

  const setField = useCallback((k, v) => setMeta(m => ({ ...m, [k]: v })), [])

  function onTitleChange(e) {
    const title = e.target.value
    setMeta(m => ({ ...m, title, slug: autoSlug ? slugify(title) : m.slug }))
  }

  async function onImagePick(e) {
    const file = e.target.files?.[0]; if (!file) return
    setUploading(true); setErr('')
    try { setField('cover_image_url', await uploadToCloudinary(file)) }
    catch (e) { setErr(e.message) }
    finally { setUploading(false) }
  }

  function addBlock(type) {
    const b = type === 'section'
      ? { type: 'section', heading: '', content: '' }
      : { type: 'faq', question: '', answer: '' }
    setBlocks(bs => [...bs, b])
  }

  function updateBlock(i, updated) {
    setBlocks(bs => bs.map((b, j) => j === i ? updated : b))
  }

  function deleteBlock(i) {
    setBlocks(bs => bs.filter((_, j) => j !== i))
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!meta.title.trim() || !meta.slug.trim()) { setErr('Title and slug are required.'); return }
    setSaving(true); setErr('')
    try {
      const content = blocksToMarkdown(blocks, meta.author)
      const data = { title: meta.title, slug: meta.slug, excerpt: meta.excerpt, cover_image_url: meta.cover_image_url, seo_title: meta.seo_title, meta_description: meta.meta_description, content }
      isEdit ? await adminUpdatePost(id, data) : await adminCreatePost(data)
      navigate('/admin/dashboard')
    } catch (e) { setErr(e.message) }
    finally { setSaving(false) }
  }

  return (
    <div className="admin-shell">
      <header className="admin-bar">
        <Link to="/admin/dashboard" className="admin-bar-logo">
          <LogoMark />
          M Admin
        </Link>
        <div className="admin-bar-actions">
          <Link to="/admin/dashboard" className="btn ghost" style={{ borderColor: 'rgba(255,255,255,.35)', color: '#fff' }}>
            ← Back
          </Link>
        </div>
      </header>

      <main className="admin-body">
        <h1>{isEdit ? 'Edit Post' : 'Create Blog Post'}</h1>

        <form onSubmit={handleSave} className="post-editor">

          {/* ── Title / Slug / Excerpt ── */}
          <div className="pe-card">
            <div className="field">
              <label>Title *</label>
              <input value={meta.title} onChange={onTitleChange} required placeholder="Your blog post title" />
            </div>

            <div className="field">
              <label>Slug (URL)</label>
              <input
                value={meta.slug}
                onChange={e => { setAutoSlug(false); setField('slug', slugify(e.target.value)) }}
                required
                placeholder="your-post-slug"
              />
              {meta.slug && <p className="field-hint">URL: <code>/blog/{meta.slug}</code></p>}
            </div>

            <div className="field">
              <label>Excerpt <span className="field-sub">shown on the blog listing page</span></label>
              <textarea
                value={meta.excerpt}
                onChange={e => setField('excerpt', e.target.value)}
                placeholder="A short summary of this post…"
                rows={3}
              />
            </div>
          </div>

          {/* ── Cover image ── */}
          <div className="pe-card">
            <span className="pe-section-title">Cover Image</span>
            {meta.cover_image_url && (
              <img src={meta.cover_image_url} alt="Cover preview" className="pe-cover-thumb" />
            )}
            <label className="pe-upload-btn">
              <input type="file" accept="image/*" onChange={onImagePick} disabled={uploading} />
              {uploading ? '⏳ Uploading…' : meta.cover_image_url ? '↺ Change image' : '↑ Click to upload'}
            </label>
            {meta.cover_image_url && (
              <div className="field" style={{ marginTop: 14 }}>
                <label>Or paste URL</label>
                <input
                  value={meta.cover_image_url}
                  onChange={e => setField('cover_image_url', e.target.value)}
                  placeholder="https://res.cloudinary.com/…"
                />
              </div>
            )}
            <p className="field-hint" style={{ marginTop: 10 }}>Uploaded to Cloudinary · 16:9 recommended</p>
          </div>

          {/* ── Content blocks ── */}
          <div className="pe-card">
            <span className="pe-section-title">Content</span>

            <div className="block-list">
              {blocks.length === 0 && (
                <p className="block-empty">No blocks yet — add a Section or FAQ below.</p>
              )}
              {blocks.map((block, i) =>
                block.type === 'section'
                  ? <SectionBlock key={i} block={block} onChange={u => updateBlock(i, u)} onDelete={() => deleteBlock(i)} />
                  : <FaqBlock     key={i} block={block} onChange={u => updateBlock(i, u)} onDelete={() => deleteBlock(i)} />
              )}
            </div>

            <div className="block-add-row">
              <button type="button" className="block-add-btn" onClick={() => addBlock('section')}>+ Add Section</button>
              <button type="button" className="block-add-btn" onClick={() => addBlock('faq')}>+ Add FAQ</button>
            </div>
          </div>

          {/* ── Author ── */}
          <div className="pe-card">
            <div className="field">
              <label>Author</label>
              <input
                value={meta.author}
                onChange={e => setField('author', e.target.value)}
                placeholder="M Global Health"
              />
            </div>
          </div>

          {/* ── SEO ── */}
          <div className="pe-card">
            <span className="pe-section-title">SEO</span>
            <div className="field">
              <label>Meta Title <span className="field-counter">{meta.seo_title.length}/70</span></label>
              <input
                value={meta.seo_title}
                onChange={e => setField('seo_title', e.target.value)}
                placeholder={meta.title || 'Post title'}
                maxLength={70}
              />
              <p className="field-hint">Shown in browser tab and Google results. Leave blank to use post title.</p>
            </div>
            <div className="field">
              <label>Meta Description <span className="field-counter">{meta.meta_description.length}/160</span></label>
              <textarea
                value={meta.meta_description}
                onChange={e => setField('meta_description', e.target.value)}
                placeholder="A brief description for search engines…"
                rows={3}
                maxLength={160}
              />
              <p className="field-hint">Shown below the title in Google results. Aim for 120–160 characters.</p>
            </div>
          </div>

          {/* ── Publish ── */}
          <div className="pe-publish-row">
            {err && <span className="editor-err">{err}</span>}
            <button className="btn" type="submit" disabled={saving} style={{ minWidth: 140 }}>
              {saving ? 'Saving…' : isEdit ? 'Update Post' : 'Publish'}
            </button>
          </div>

        </form>
      </main>
    </div>
  )
}
