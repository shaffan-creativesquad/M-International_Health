-- Run once to create the blog table in Cloudflare D1
-- Command: wrangler d1 execute m-global-health-blog --file=schema.sql --remote

CREATE TABLE IF NOT EXISTS posts (
  id             TEXT    PRIMARY KEY,
  title          TEXT    NOT NULL,
  slug           TEXT    UNIQUE NOT NULL,
  excerpt        TEXT,
  content        TEXT,
  cover_image_url TEXT,
  seo_title      TEXT,
  meta_description TEXT,
  published      INTEGER NOT NULL DEFAULT 0,
  published_at   TEXT,
  created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_posts_published ON posts (published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_slug      ON posts (slug);
