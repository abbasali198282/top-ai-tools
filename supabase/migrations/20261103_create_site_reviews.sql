-- Visitor reviews collected from the exit-review prompt and shown on /reviews.
-- Inserts go through app/api/reviews (service role) so the anon key cannot write directly.

create extension if not exists pgcrypto;

create table if not exists public.site_reviews (
  id uuid primary key default gen_random_uuid(),
  author_name text not null default 'Anonymous',
  goal text not null,
  ease smallint not null check (ease between 1 and 5),
  navigation text not null check (navigation in ('Yes', 'Partly', 'No')),
  speed text not null check (speed in ('Yes', 'Partly', 'No')),
  clarity smallint not null check (clarity between 1 and 5),
  device text not null check (device in ('Yes', 'Partly', 'No')),
  problems text,
  liked text,
  improve text,
  recommend smallint not null check (recommend between 0 and 10),
  page_path text,
  status text not null default 'published' check (status in ('published', 'hidden')),
  created_at timestamptz not null default now()
);

create index if not exists site_reviews_published_idx
  on public.site_reviews (created_at desc)
  where status = 'published';

alter table public.site_reviews enable row level security;

drop policy if exists "Published site reviews are readable" on public.site_reviews;
create policy "Published site reviews are readable"
  on public.site_reviews
  for select
  using (status = 'published');
