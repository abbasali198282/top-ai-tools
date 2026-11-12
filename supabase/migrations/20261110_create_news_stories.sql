-- Archive of wire stories so /news/[id] URLs stay valid after a story rotates
-- out of its source RSS feed. Without this table, expired story URLs either
-- 404 or redirect, which Google reports as indexing errors.
-- Rows are written server-side with the service role key; anon can only read.

create table if not exists public.news_stories (
  id text primary key,
  title text not null,
  target_domain text not null,
  category text not null,
  source_name text not null,
  source_url text not null,
  image text,
  published_at timestamptz not null,
  story jsonb not null,
  archived_at timestamptz not null default now()
);

create index if not exists news_stories_published_idx
  on public.news_stories (published_at desc);

alter table public.news_stories enable row level security;

drop policy if exists "Archived news stories are readable" on public.news_stories;
create policy "Archived news stories are readable"
  on public.news_stories
  for select
  using (true);
