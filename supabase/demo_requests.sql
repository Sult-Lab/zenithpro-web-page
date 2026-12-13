-- Run once in the Supabase SQL editor.
-- The website's /api/demo-request route inserts with the service-role key,
-- which bypasses RLS. RLS is enabled with NO policies, so the anon key
-- (and everyone else) can neither read nor write this table.
create table if not exists public.demo_requests (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null,
  business_name text not null,
  business_type text not null,
  phone         text not null,
  email         text not null,
  notes         text,
  status        text not null default 'NEW'  -- NEW | CONTACTED | DONE
);

alter table public.demo_requests enable row level security;
