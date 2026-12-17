-- Migration: add seo_title and meta_description columns
-- Run: wrangler d1 execute m-global-health-blog --file=migration_seo.sql --remote

ALTER TABLE posts ADD COLUMN seo_title TEXT;
ALTER TABLE posts ADD COLUMN meta_description TEXT;
