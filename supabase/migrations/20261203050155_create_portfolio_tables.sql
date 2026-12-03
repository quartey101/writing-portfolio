/*
# Create portfolio tables

1. New Tables
- `entries`: the three portfolio entries. Columns: `id` (uuid pk), `slug` (unique text url key),
  `entry_number` (int, 1-3), `title`, `subtitle`, `genre` (e.g. "Personal Essay"),
  `summary` (short teaser shown on cards), `body` (the full essay text, paragraphs
  separated by blank lines), `cover_image_url` (photo), `read_minutes` (int),
  `position` (int sort order), `published_at`, `updated_at`.
- `guestbook`: visitor comments. Columns: `id` (uuid pk), `name` (text), `message` (text),
  `created_at` (timestamp). Single-tenant, no sign-in.

2. Security
- RLS enabled on both tables.
- Both tables are intentionally public (a portfolio blog): SELECT/INSERT granted to
  `anon` + `authenticated`. Guests may read entries and the guestbook, and may sign
  the guestbook. No update/delete for the public.
- The writer edits content directly in the Supabase dashboard (service role), so no
  public UPDATE/DELETE policies exist.
*/

CREATE TABLE IF NOT EXISTS entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  entry_number int NOT NULL,
  title text NOT NULL,
  subtitle text,
  genre text,
  summary text,
  body text NOT NULL,
  cover_image_url text,
  read_minutes int NOT NULL DEFAULT 4,
  position int NOT NULL DEFAULT 0,
  published_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS guestbook (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE guestbook ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON entries TO anon, authenticated;
GRANT SELECT, INSERT ON guestbook TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read entries" ON entries;
CREATE POLICY "Public can read entries" ON entries
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read guestbook" ON guestbook;
CREATE POLICY "Public can read guestbook" ON guestbook
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can sign guestbook" ON guestbook;
CREATE POLICY "Public can sign guestbook" ON guestbook
FOR INSERT TO anon, authenticated WITH CHECK (
  length(name) BETWEEN 1 AND 80 AND length(message) BETWEEN 1 AND 1000
);
