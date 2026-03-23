-- Run this entire file in your Supabase SQL Editor
-- Go to: supabase.com → your project → SQL Editor → New query → paste → Run

create table if not exists public.portfolios (
  id          text primary key,
  slug        text unique not null,
  title       text,
  data        jsonb not null,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Allow anyone to read portfolios by slug (public shareable links)
alter table public.portfolios enable row level security;

create policy "Public read"
  on public.portfolios for select
  using (true);

create policy "Public insert"
  on public.portfolios for insert
  with check (true);

create policy "Public update"
  on public.portfolios for update
  using (true);

create policy "Public delete"
  on public.portfolios for delete
  using (true);

-- Index for fast slug lookups
create index if not exists portfolios_slug_idx on public.portfolios (slug);
